/*
 * Ask-my-CV: a Cloudflare Worker between the portfolio's chat widget and the Claude API.
 * GitHub Pages can't keep a secret, so the API key lives here (a Worker secret) and the
 * browser only ever talks to this endpoint.
 *
 * POST /  body { messages: [{ role, content }, ...] }
 * → 200 application/x-ndjson, one JSON object per line:
 *     {"text":"..."}            a piece of the answer
 *     {"done":true,"stop":"…"}  the answer is complete (stop = the API's stop_reason)
 *     {"error":"…"}             something failed after streaming began
 * → 4xx/5xx application/json {"error":"…"} when the request is refused up front.
 */
import Anthropic from '@anthropic-ai/sdk';
import profile from '../../src/content/profile.json';
import caseStudies from '../../src/content/case-studies.json';
import { certifications } from '../../src/data/certifications.ts';
import { buildSystemPrompt, corsHeaders, parseChat, parseOrigins, RateLimiter } from './core';

export interface Env {
  /** Worker secret: `npx wrangler secret put ANTHROPIC_API_KEY` */
  ANTHROPIC_API_KEY: string;
  /** Comma-separated origins allowed to call this worker (wrangler.toml [vars]) */
  ALLOWED_ORIGINS: string;
}

const MODEL = 'claude-opus-5-5';
// Built once per isolate; identical on every request so the prompt cache keeps hitting.
const SYSTEM = buildSystemPrompt(profile, caseStudies, certifications);

const perMinute = new RateLimiter(8, 60_000);
const perDay = new RateLimiter(80, 86_400_000);

const json = (status: number, body: unknown, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });

export default {
  async fetch(request: Request, env: Env, ctx: { waitUntil(promise: Promise<unknown>): void }): Promise<Response> {
    const cors = corsHeaders(request.headers.get('Origin'), parseOrigins(env.ALLOWED_ORIGINS));
    if (!cors) return json(403, { error: 'origin not allowed' });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'POST') return json(405, { error: 'use POST' }, { ...cors, Allow: 'POST, OPTIONS' });

    const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
    const wait = Math.max(perMinute.take(ip), perDay.take(ip));
    if (wait > 0) {
      return json(429, { error: 'Too many questions for now. Please try again shortly.' }, {
        ...cors,
        'Retry-After': String(wait),
      });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return json(400, { error: 'body must be JSON' }, cors);
    }
    const parsed = parseChat(body);
    if (!parsed.ok) return json(400, { error: parsed.error }, cors);

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
    const stream = client.beta.messages.stream({
      model: MODEL,
      // thinking is always on for this model and counts toward max_tokens; answers are a
      // few sentences, so this leaves ample room while capping the cost of one reply
      max_tokens: 4096,
      output_config: { effort: 'low' },
      // if a safety classifier declines, the API retries on a fallback model in the same call
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }],
      messages: parsed.messages,
    });

    const { readable, writable } = new TransformStream<Uint8Array, Uint8Array>();
    const writer = writable.getWriter();
    const encoder = new TextEncoder();
    const send = (obj: unknown) => writer.write(encoder.encode(JSON.stringify(obj) + '\n'));

    const pump = async () => {
      try {
        for await (const event of stream) {
          if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
            await send({ text: event.delta.text });
          }
        }
        const message = await stream.finalMessage();
        if (message.stop_reason === 'refusal') {
          await send({ error: "I can't help with that one. Ask me about the projects, experience or skills instead." });
        } else {
          await send({ done: true, stop: message.stop_reason });
        }
        const u = message.usage;
        console.log(`ask-cv ok in=${u.input_tokens} cache_read=${u.cache_read_input_tokens ?? 0} cache_write=${u.cache_creation_input_tokens ?? 0} out=${u.output_tokens}`);
      } catch (error) {
        let note = 'The assistant is unavailable right now. Please try again later.';
        if (error instanceof Anthropic.RateLimitError) note = 'The assistant is busy right now. Please try again in a minute.';
        else if (error instanceof Anthropic.APIError) console.error(`ask-cv api error ${error.status}: ${error.message}`);
        else console.error('ask-cv error', error);
        await send({ error: note }).catch(() => undefined);
      } finally {
        await writer.close().catch(() => undefined);
      }
    };
    // stream the answer as it arrives; waitUntil keeps the worker alive until it ends
    ctx.waitUntil(pump());

    return new Response(readable, {
      headers: {
        ...cors,
        'Content-Type': 'application/x-ndjson; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  },
};
