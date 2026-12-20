import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import profile from '../content/profile.json';
import { ATHLETE_SITE_PATH } from '../content/copy';
import { useCopy, useLang } from '../i18n';
import { gsap, SplitText, prefersReducedMotion, scrollToElement, whenNear } from '../lib/motion';
import Magnetic from './motion/Magnetic';

const REPO = 'https://github.com/AnderssonProgramming/AnderssonProgramming.github.io';

/** "14:32" in Bogotá, refreshed every 20 s. */
function useBogotaTime(lang: string) {
  const format = () =>
    new Intl.DateTimeFormat(lang === 'es' ? 'es-CO' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'America/Bogota',
    }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    setTime(format());
    const id = window.setInterval(() => setTime(format()), 20_000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- format only depends on lang
  }, [lang]);
  return time;
}

/**
 * The closing section and the footer in one, on every page: the only place the email, GitHub
 * and LinkedIn links live.
 */
const ContactFooter = () => {
  const t = useCopy();
  const { lang } = useLang();
  const time = useBogotaTime(lang);
  const [copied, setCopied] = useState(false);
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const email = profile.person.email;
  const sha = __BUILD_SHA__;

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current || !title.current) return;
    const ctx = gsap.context(() => {}, root);
    let split: SplitText | undefined;
    const stop = whenNear(root.current, () =>
      ctx.add(() => {
      split = SplitText.create(title.current!, { type: 'words', mask: 'words', wordsClass: 'split-word', aria: 'auto' });
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: 'top 75%', once: true }, defaults: { ease: 'expo.out' } })
        .from(split.words, { yPercent: 110, duration: 1, stagger: 0.06 })
        .from('[data-contact-item]', { y: 30, opacity: 0, duration: 0.9, stagger: 0.08 }, '<0.3');
      }),
    );
    return () => {
      stop();
      ctx.revert();
      split?.revert();
    };
  }, [lang]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const social = [
    { href: profile.links.github, label: 'GitHub', handle: profile.links.github.replace('https://github.com/', '@'), Icon: Github },
    { href: profile.links.linkedin, label: 'LinkedIn', handle: profile.links.linkedin.replace('https://www.linkedin.com/in/', 'in/'), Icon: Linkedin },
  ];

  return (
    <footer ref={root} id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-gray-200 dark:border-gray-800">
      <div aria-hidden="true" className="contact-glow absolute inset-0 -z-10" />
      <div className="container mx-auto px-4 pt-20 pb-10 sm:px-6 sm:pt-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-orange-700 dark:text-orange-400 sm:text-xs">{t.contact.eyebrow}</p>
        <h2 ref={title} id="contact-title" className="mt-4 max-w-5xl font-display text-[clamp(2.75rem,9vw,7rem)] font-normal uppercase leading-[0.95] text-gray-900 dark:text-gray-100">
          {t.contact.title}
        </h2>
        <p data-contact-item className="mt-6 max-w-2xl text-base text-gray-600 dark:text-gray-400 sm:text-lg">
          {t.contact.subtitle}
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
          {/* Email: primary action */}
          <div data-contact-item className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-widest text-gray-600 dark:text-gray-400">{t.contact.email}</p>
            <div className="mt-3 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={`mailto:${email}`}
                className="group inline-flex min-w-0 max-w-full items-center gap-3 text-lg font-bold text-gray-900 transition-colors hover:text-orange-700 dark:text-gray-100 dark:hover:text-orange-400 sm:text-2xl xl:text-3xl"
              >
                <Mail className="h-6 w-6 flex-none text-orange-700 dark:text-orange-400" aria-hidden="true" />
                <span className="truncate underline decoration-orange-500/40 decoration-2 underline-offset-8 group-hover:decoration-orange-500">{email}</span>
              </a>
              <Magnetic>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={t.contact.copyEmail}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-orange-400"
                >
                  {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                  {copied ? t.contact.copied : t.contact.copyEmail}
                </button>
              </Magnetic>
              <span role="status" className="sr-only">
                {copied ? t.contact.copiedAnnouncement : ''}
              </span>
            </div>
          </div>

          {/* Social: the site's only social links */}
          <div data-contact-item className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-widest text-gray-600 dark:text-gray-400">{t.contact.elsewhere}</p>
            <ul className="mt-3 divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-800 dark:border-gray-800">
              {social.map(({ href, label, handle, Icon }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 py-4 transition-colors">
                    <Icon className="h-5 w-5 text-gray-700 transition-colors group-hover:text-orange-700 dark:text-gray-300 dark:group-hover:text-orange-400" aria-hidden="true" />
                    <span className="font-semibold text-gray-900 dark:text-gray-100">{label}</span>
                    <span className="truncate text-sm text-gray-600 dark:text-gray-400">{handle}</span>
                    <ArrowUpRight className="ml-auto h-5 w-5 text-gray-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-700 dark:group-hover:text-orange-400" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a href={ATHLETE_SITE_PATH} className="group flex items-center gap-3 py-4 font-mono text-xs uppercase tracking-wider text-orange-700 dark:text-orange-400">
                  {t.contact.offTheClock}
                  <ArrowUpRight className="ml-auto h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-gray-200 pt-6 text-xs text-gray-600 dark:border-gray-800 dark:text-gray-400 sm:text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.person.fullName}. {t.contact.rights}
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wider">
            <span>{t.contact.craftedIn}</span>
            <span aria-hidden="true">·</span>
            <span>
              {t.contact.localTime} <time className="tabular-nums text-gray-900 dark:text-gray-100">{time}</time> COT
            </span>
            <span aria-hidden="true">·</span>
            <a href={sha === 'dev' ? REPO : `${REPO}/commit/${sha}`} target="_blank" rel="noopener noreferrer" className="hover:text-orange-700 dark:hover:text-orange-400">
              {t.contact.build} <span className="text-gray-900 dark:text-gray-100">{sha.slice(0, 7)}</span>
            </a>
          </p>
          <button
            type="button"
            onClick={() => scrollToElement(document.getElementById('main') ?? document.body)}
            className="inline-flex items-center gap-1.5 self-start font-mono text-[11px] uppercase tracking-wider hover:text-orange-700 dark:hover:text-orange-400 md:self-auto"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            {t.contact.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
};

export default ContactFooter;
