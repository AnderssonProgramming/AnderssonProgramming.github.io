import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, FileText, FileType2 } from 'lucide-react';
import { CV_PATH, ATS_CV_PATH } from '../content/copy';
import { useCopy } from '../i18n';

/**
 * The site's single way to the CV: a navbar button opening a two-item menu (designed and
 * ATS-friendly versions). Menu-button pattern: arrow keys move, Escape closes and returns focus.
 */
const CvMenu = () => {
  const t = useCopy();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const items = () => Array.from(menu.current?.querySelectorAll<HTMLAnchorElement>('[role="menuitem"]') ?? []);

  useEffect(() => {
    if (!open) return;
    items()[0]?.focus();
    const onDown = (e: PointerEvent) => {
      if (!menu.current?.contains(e.target as Node) && !button.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  const onMenuKey = (e: React.KeyboardEvent) => {
    const list = items();
    const i = list.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      button.current?.focus();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next = (i + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length;
      list[next]?.focus();
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  const options = [
    { href: CV_PATH, label: t.cv.professional, note: t.cv.professionalNote, Icon: FileText },
    { href: ATS_CV_PATH, label: t.cv.ats, note: t.cv.atsNote, Icon: FileType2 },
  ];

  return (
    <div className="relative">
      <button
        ref={button}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={t.cv.menu}
        data-testid="cv-menu-button"
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500 px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-orange-400"
      >
        {t.cv.button}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <div
        ref={menu}
        id={menuId}
        role="menu"
        aria-label={t.cv.menu}
        hidden={!open}
        onKeyDown={onMenuKey}
        className="absolute right-0 top-full mt-2 w-72 max-w-[calc(100vw-2rem)] origin-top-right rounded-2xl border border-gray-200 bg-white p-2 shadow-2xl shadow-black/10 dark:border-gray-800 dark:bg-gray-900 dark:shadow-black/40 menu-pop"
      >
        {options.map(({ href, label, note, Icon }) => (
          <a
            key={href}
            role="menuitem"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex gap-3 rounded-xl p-3 outline-none transition-colors hover:bg-orange-50 focus-visible:bg-orange-50 dark:hover:bg-gray-800 dark:focus-visible:bg-gray-800"
          >
            <Icon className="mt-0.5 h-5 w-5 flex-none text-orange-700 dark:text-orange-400" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold text-gray-900 dark:text-gray-100">{label}</span>
              <span className="block text-xs text-gray-600 dark:text-gray-400">{note}</span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default CvMenu;
