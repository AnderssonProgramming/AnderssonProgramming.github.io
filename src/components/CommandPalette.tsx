import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CornerDownLeft, Languages, Moon, Search, FileCode2 } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useCaseStudies, useCopy, useLang } from '../i18n';
import { caseStudyPath, splitTitle } from '../data/caseStudies';
import { useSectionNav } from '../hooks/useSectionNav';

export const OPEN_PALETTE_EVENT = 'open-command-palette';
export const openCommandPalette = () => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));

interface Command {
  id: string;
  group: string;
  label: string;
  icon: 'section' | 'case' | 'theme' | 'lang';
  run: () => void;
}

/** "Certificación" and "certificacion" match each other. */
const normalize = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

const ICONS = { section: ArrowRight, case: FileCode2, theme: Moon, lang: Languages };

/**
 * ⌘K / Ctrl+K command menu: jump to any section or case study, switch theme or language.
 * A native <dialog> gives focus trapping, Escape and an inert page for free; the list follows
 * the ARIA combobox pattern (aria-activedescendant), so focus never leaves the input.
 */
const CommandPalette = () => {
  const t = useCopy();
  const { lang, setLang } = useLang();
  const { toggleTheme } = useTheme();
  const studies = useCaseStudies();
  const navigate = useNavigate();
  const goToSection = useSectionNav();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const listId = useId();

  const close = useCallback(() => dialog.current?.close(), []);

  const commands = useMemo<Command[]>(() => {
    const sections = ['about', 'experience', 'projects', 'coursework', 'certifications', 'contact'] as const;
    return [
      ...sections.map((s) => ({ id: `s-${s}`, group: t.palette.navigate, label: t.nav[s], icon: 'section' as const, run: () => goToSection(s) })),
      ...studies.map((cs) => ({
        id: `c-${cs.id}`,
        group: t.palette.caseStudies,
        label: splitTitle(cs.project.title).name + (splitTitle(cs.project.title).subtitle ? ` · ${splitTitle(cs.project.title).subtitle}` : ''),
        icon: 'case' as const,
        run: () => navigate(caseStudyPath(cs.id), { viewTransition: true }),
      })),
      { id: 'a-theme', group: t.palette.actions, label: t.palette.toggleTheme, icon: 'theme' as const, run: toggleTheme },
      { id: 'a-lang', group: t.palette.actions, label: t.palette.switchLanguage, icon: 'lang' as const, run: () => setLang(lang === 'en' ? 'es' : 'en') },
    ];
  }, [t, studies, goToSection, navigate, toggleTheme, setLang, lang]);

  const results = useMemo(() => {
    const q = normalize(query.trim());
    return q ? commands.filter((c) => normalize(`${c.label} ${c.group}`).includes(q)) : commands;
  }, [commands, query]);

  useEffect(() => {
    const open = () => {
      const d = dialog.current;
      if (!d || d.open) return;
      setQuery('');
      setActive(0);
      d.showModal();
      input.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (dialog.current?.open) close();
        else open();
      }
    };
    window.addEventListener(OPEN_PALETTE_EVENT, open);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener(OPEN_PALETTE_EVENT, open);
      window.removeEventListener('keydown', onKey);
    };
  }, [close]);

  const run = (cmd: Command | undefined) => {
    if (!cmd) return;
    close();
    cmd.run();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!results.length) return;
      setActive((i) => (i + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(results[active]);
    }
  };

  const optionId = (i: number) => `${listId}-opt-${i}`;
  let lastGroup = '';

  return (
    <dialog
      ref={dialog}
      aria-label={t.palette.title}
      onClick={(e) => e.target === dialog.current && close()}
      className="command-palette m-auto mt-[12vh] w-[min(40rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-gray-200 bg-white p-0 text-gray-900 shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100"
    >
      <div className="flex items-center gap-3 border-b border-gray-200 px-4 dark:border-gray-800">
        <Search className="h-5 w-5 flex-none text-gray-500" aria-hidden="true" />
        <input
          ref={input}
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={results.length ? optionId(active) : undefined}
          aria-label={t.palette.placeholder}
          placeholder={t.palette.placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          className="h-14 w-full bg-transparent text-base outline-none placeholder:text-gray-500"
        />
        <kbd className="hidden sm:inline rounded border border-gray-300 px-1.5 py-0.5 font-mono text-[10px] text-gray-500 dark:border-gray-700">Esc</kbd>
      </div>
      <ul id={listId} data-lenis-prevent role="listbox" aria-label={t.palette.title} className="max-h-[50vh] overflow-y-auto p-2">
        {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-gray-600 dark:text-gray-400">{t.palette.empty}</li>}
        {results.map((cmd, i) => {
          const Icon = ICONS[cmd.icon];
          const header = cmd.group !== lastGroup ? cmd.group : null;
          lastGroup = cmd.group;
          return (
            <li key={cmd.id} role="presentation">
              {header && (
                <p aria-hidden="true" className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-gray-500">
                  {header}
                </p>
              )}
              <div
                id={optionId(i)}
                role="option"
                aria-selected={i === active}
                onPointerMove={() => setActive(i)}
                onClick={() => run(cmd)}
                className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${
                  i === active ? 'bg-orange-500 text-ink' : 'text-gray-800 dark:text-gray-200'
                }`}
              >
                <Icon className="h-4 w-4 flex-none" aria-hidden="true" />
                <span className="flex-1 truncate">{cmd.label}</span>
                {i === active && <CornerDownLeft className="h-4 w-4 flex-none" aria-hidden="true" />}
              </div>
            </li>
          );
        })}
      </ul>
    </dialog>
  );
};

export default CommandPalette;
