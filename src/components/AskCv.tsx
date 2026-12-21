import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { MessageCircle, Send, Square, X } from 'lucide-react';
import { useCopy } from '../i18n';

/*
 * "Ask my CV": a small chat that answers from this site's own content. Answers are written
 * by Claude through a Cloudflare Worker (worker/), which holds the API key; this widget
 * only knows the worker's URL. With no URL configured the widget doesn't render at all.
 */

declare global {
  interface Window {
    /** Test hook: lets e2e tests point the widget at a mocked endpoint */
    __askCvUrl?: string;
  }
}

type Turn = { role: 'user' | 'assistant'; content: string; error?: boolean };

const endpoint = () => import.meta.env.VITE_ASK_CV_URL || (typeof window !== 'undefined' ? window.__askCvUrl : undefined);

/** the worker keeps at most 12 turns; send the latest complete ones */
const HISTORY = 12;
const MAX_CHARS = 500;


async function* readAnswer(response: Response): AsyncGenerator<string> {
  const reader = response.body!.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  for (;;) {
    const { done, value } = await reader.read();
    buffer += decoder.decode(value, { stream: !done });
    const lines = buffer.split('\n');
    buffer = done ? '' : lines.pop()!;
    for (const line of lines) {
      if (!line.trim()) continue;
      const event = JSON.parse(line) as { text?: string; error?: string; done?: boolean };
      if (event.error) throw new Error(event.error);
      if (event.text) yield event.text;
    }
    if (done) return;
  }
}

const AskCv = () => {
  const t = useCopy().askCv;
  const [url] = useState(endpoint);
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const abort = useRef<AbortController | null>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLOListElement>(null);
  const titleId = useId();
  const noteId = useId();

  const close = useCallback(() => {
    setOpen(false);
    launcher.current?.focus();
  }, []);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [turns]);

  useEffect(() => () => abort.current?.abort(), []);

  const ask = async (question: string) => {
    const text = question.trim().slice(0, MAX_CHARS);
    if (!text || busy || !url) return;
    const history = turns.filter((turn) => !turn.error);
    const sent = [...history, { role: 'user' as const, content: text }].slice(-HISTORY);
    if (sent[0].role !== 'user') sent.shift();

    setTurns([...turns, { role: 'user', content: text }, { role: 'assistant', content: '' }]);
    setDraft('');
    setBusy(true);
    setStatus(t.thinking);
    const controller = new AbortController();
    abort.current = controller;

    const update = (patch: (last: Turn) => Turn) =>
      setTurns((all) => [...all.slice(0, -1), patch(all[all.length - 1])]);

    let answer = '';
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: sent.map(({ role, content }) => ({ role, content })) }),
        signal: controller.signal,
      });
      if (!response.ok || !response.body) {
        const body = await response.json().catch(() => null) as { error?: string } | null;
        throw new Error(response.status === 429 && body?.error ? body.error : t.unavailable);
      }
      for await (const piece of readAnswer(response)) {
        answer += piece;
        update((last) => ({ ...last, content: answer }));
      }
      setStatus(answer);
    } catch (error) {
      if (controller.signal.aborted) {
        update((last) => ({ ...last, content: answer || t.stopped, error: !answer }));
        setStatus(t.stopped);
      } else {
        const message = error instanceof Error && error.message ? error.message : t.unavailable;
        update((last) => (answer ? { ...last, content: `${answer}\n\n${message}` } : { ...last, content: message, error: true }));
        setStatus(message);
      }
    } finally {
      setBusy(false);
      abort.current = null;
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    void ask(draft);
  };

  if (!url) return null;

  return (
    <>
      <button
        ref={launcher}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls="ask-cv-panel"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2 rounded-full bg-orange-500 hover:bg-orange-400 px-4 py-3 text-sm font-semibold text-ink shadow-lg shadow-orange-950/30 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
      >
        {open ? <X className="w-4 h-4" aria-hidden="true" /> : <MessageCircle className="w-4 h-4" aria-hidden="true" />}
        {t.launcher}
      </button>

      {open && (
        <section
          id="ask-cv-panel"
          role="dialog"
          aria-labelledby={titleId}
          aria-describedby={noteId}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.stopPropagation();
              close();
            }
          }}
          className="fixed z-40 inset-x-2 bottom-20 sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-[22rem] max-h-[min(30rem,calc(100dvh-13rem))] flex flex-col rounded-2xl border shadow-2xl bg-white text-gray-900 border-gray-200 dark:bg-gray-900 dark:text-gray-100 dark:border-gray-700"
        >
          <div className="flex items-start justify-between gap-3 px-4 pt-4 pb-3 border-b border-gray-200 dark:border-gray-700">
            <div>
              <h2 id={titleId} className="text-base font-bold">{t.title}</h2>
              <p id={noteId} className="text-xs mt-1 text-gray-600 dark:text-gray-400">{t.note}</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label={t.close}
              className="shrink-0 rounded-lg p-1.5 text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <ol ref={log} data-lenis-prevent aria-label={t.conversation} className="flex-1 overflow-y-auto px-4 py-3 space-y-3 min-h-[8rem]">
            {turns.length === 0 && (
              <li className="list-none">
                <p className="text-sm mb-2 text-gray-600 dark:text-gray-400">{t.tryAsking}</p>
                <ul className="flex flex-wrap gap-2">
                  {t.suggestions.map((s) => (
                    <li key={s}>
                      <button
                        type="button"
                        onClick={() => void ask(s)}
                        className="rounded-full border px-3 py-1 text-xs text-left border-gray-300 text-gray-700 hover:border-orange-500 hover:text-orange-800 dark:border-gray-600 dark:text-gray-300 dark:hover:text-orange-300"
                      >
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
              </li>
            )}
            {turns.map((turn, i) => (
              <li
                key={i}
                data-role={turn.role}
                className={`list-none max-w-[85%] rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap break-words ${
                  turn.role === 'user'
                    ? 'ml-auto bg-orange-500 text-ink rounded-br-sm'
                    : turn.error
                      ? 'bg-orange-50 text-orange-900 border border-orange-200 dark:bg-orange-950 dark:text-orange-100 dark:border-orange-800 rounded-bl-sm'
                      : 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100 rounded-bl-sm'
                }`}
              >
                <span className="sr-only">{turn.role === 'user' ? t.you : t.assistant}: </span>
                {turn.content || <span className="text-gray-600 dark:text-gray-400">{t.thinking}</span>}
              </li>
            ))}
          </ol>

          {/* announces the finished answer once, instead of every streamed fragment */}
          <p role="status" className="sr-only">{busy ? t.thinking : status}</p>

          <form onSubmit={submit} className="flex items-end gap-2 px-3 py-3 border-t border-gray-200 dark:border-gray-700">
            <label htmlFor="ask-cv-input" className="sr-only">{t.inputLabel}</label>
            <textarea
              id="ask-cv-input"
              ref={input}
              rows={1}
              maxLength={MAX_CHARS}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void ask(draft);
                }
              }}
              placeholder={t.placeholder}
              className="flex-1 resize-none rounded-xl border px-3 py-2 text-sm bg-white border-gray-300 text-gray-900 placeholder:text-gray-500 dark:bg-gray-950 dark:border-gray-600 dark:text-gray-100 dark:placeholder:text-gray-400 focus-visible:outline-2 focus-visible:outline-orange-500"
            />
            {busy ? (
              <button
                type="button"
                onClick={() => abort.current?.abort()}
                className="rounded-xl p-2.5 bg-gray-700 hover:bg-gray-800 text-white"
              >
                <Square className="w-4 h-4" aria-hidden="true" />
                <span className="sr-only">{t.stop}</span>
              </button>
            ) : (
              <button
                type="submit"
                disabled={!draft.trim()}
                className="rounded-xl p-2.5 bg-orange-500 hover:bg-orange-400 text-ink disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span className="sr-only">{t.send}</span>
              </button>
            )}
          </form>
        </section>
      )}
    </>
  );
};

export default AskCv;
