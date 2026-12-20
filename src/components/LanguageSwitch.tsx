import { LANGS, useCopy, useLang } from '../i18n';

/** EN | ES segmented switch. The choice is saved and shared with the athlete site. */
const LanguageSwitch = ({ className = '' }: { className?: string }) => {
  const { lang, setLang } = useLang();
  const t = useCopy();
  return (
    <div
      role="group"
      aria-label={t.language.label}
      className={`inline-flex rounded-lg border border-gray-300 bg-white/80 p-0.5 dark:border-gray-700 dark:bg-gray-900/60 ${className}`}
    >
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`rounded-md px-2 py-1 font-mono text-xs font-semibold uppercase transition-colors ${
            lang === code
              ? 'bg-orange-500 text-ink'
              : 'text-gray-700 hover:text-orange-700 dark:text-gray-300 dark:hover:text-orange-400'
          }`}
        >
          <span aria-hidden="true">{code}</span>
          <span className="sr-only">{t.language.names[code]}</span>
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitch;
