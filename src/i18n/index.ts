import { useMemo } from 'react';
import { en, type Copy } from '../content/copy';
import { esCopy } from '../content/copy.es';
import { experience } from '../data/experience';
import { projects } from '../data/projects';
import { caseStudies, type CaseStudy } from '../data/caseStudies';
import { useLang, type Lang } from './LanguageContext';
import { localize } from './localize';

export { LanguageProvider, useLang, LANGS, type Lang } from './LanguageContext';

const copies: Record<Lang, Copy> = { en, es: esCopy };

export const copyFor = (lang: Lang): Copy => copies[lang];

/** The site copy in the visitor's language. */
export function useCopy(): Copy {
  return copies[useLang().lang];
}

/** '2026-07' → 'Jul 2026' / 'Jul 2026' with the language's month names. */
export function formatMonth(iso: string, lang: Lang) {
  const [year, month] = iso.split('-');
  return `${copies[lang].experience.months[Number(month) - 1]} ${year}`;
}

export function useExperience() {
  const { lang } = useLang();
  return useMemo(() => experience.map((e) => localize('experience', e, lang)), [lang]);
}

export function useProjects() {
  const { lang } = useLang();
  return useMemo(() => projects.map((p) => localize('projects', p, lang)), [lang]);
}

export function useCaseStudies(): CaseStudy[] {
  const { lang } = useLang();
  return useMemo(
    () =>
      caseStudies.map((cs) => {
        const { project, ...rest } = cs;
        return { ...localize('caseStudies', rest, lang), project: localize('projects', project, lang) };
      }),
    [lang],
  );
}
