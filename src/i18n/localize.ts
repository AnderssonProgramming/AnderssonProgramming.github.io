import es from '../content/content.es.json';
import type { Lang } from './LanguageContext';

/**
 * Content facts live once, in English, in profile.json and case-studies.json (shared with the
 * athlete site and the Ask-my-CV worker). Spanish text is an overlay keyed by id with the same
 * shape: objects merge field by field and arrays merge item by item, so dates, links and tags
 * are never duplicated.
 */
export type Overlay = Record<string, unknown>;

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

export function deepMerge<T>(base: T, overlay: unknown): T {
  if (overlay === undefined || overlay === null) return base;
  if (Array.isArray(base) && Array.isArray(overlay)) {
    return base.map((item, i) => deepMerge(item, overlay[i])) as T;
  }
  if (isObject(base) && isObject(overlay)) {
    const out: Record<string, unknown> = { ...base };
    for (const [key, value] of Object.entries(overlay)) out[key] = deepMerge(out[key], value);
    return out as T;
  }
  return (typeof overlay === typeof base ? overlay : base) as T;
}

type Kind = 'experience' | 'projects' | 'caseStudies';
const overlays = es as unknown as Record<Kind, Record<string, Overlay>> & { headline: string[] };

export function localize<T extends { id: string }>(kind: Kind, item: T, lang: Lang): T {
  if (lang === 'en') return item;
  return deepMerge(item, overlays[kind][item.id]);
}

export const localizedHeadline = (headline: string[], lang: Lang) =>
  lang === 'en' ? headline : overlays.headline;

export { overlays as esOverlays };
