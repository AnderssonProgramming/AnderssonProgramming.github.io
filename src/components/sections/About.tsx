import { useLayoutEffect, useRef } from 'react';
import { Award, BookOpen, ClipboardCheck, Code2, Cpu, Database, FlaskConical, Shield } from 'lucide-react';
import { useCopy } from '../../i18n';
import { useGitHubStats } from '../../hooks/useGitHubStats';
import { gsap, prefersReducedMotion, whenNear } from '../../lib/motion';
import SectionHeading from '../motion/SectionHeading';
import Reveal from '../motion/Reveal';
import Counter from '../motion/Counter';

const SKILL_ICONS = [ClipboardCheck, Code2, Cpu, Database, Shield];

/** Sets --mx/--my on a card so the CSS spotlight (.spotlight) follows the pointer. */
const onSpotlight = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

const card = 'spotlight rounded-2xl border border-gray-200 bg-white shadow-sm transition-colors hover:border-orange-400 dark:border-gray-800 dark:bg-gray-900/50 dark:shadow-none dark:hover:border-orange-500/50';

const About = () => {
  const t = useCopy();
  const github = useGitHubStats();
  const photo = useRef<HTMLDivElement>(null);

  // the portrait drifts slower than the page: a parallax tied to the scroll position
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !photo.current) return;
    const ctx = gsap.context(() => {}, photo);
    const stop = whenNear(photo.current, () =>
      ctx.add(() => {
      gsap.fromTo(
        '[data-parallax]',
        { yPercent: -8, scale: 1.12 },
        { yPercent: 8, scale: 1.12, ease: 'none', scrollTrigger: { trigger: photo.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      );
      }),
    );
    return () => {
      stop();
      ctx.revert();
    };
  }, []);

  const stats = [
    { value: github.publicRepos, prefix: '', label: t.about.stats.repos, live: true },
    { value: github.followers, prefix: '', label: t.about.stats.followers, live: true },
    { ...t.about.stats.nasa, live: false },
    { ...t.about.stats.roles, live: false },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading id="about-title" eyebrow={t.about.eyebrow} prefix={t.about.titlePrefix} suffix={t.about.titleSuffix} />

          <div className="mb-16 grid grid-cols-1 items-center gap-10 sm:gap-14 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <figure className="relative mx-auto w-full max-w-xs md:max-w-none">
              <div aria-hidden="true" className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-orange-500/40 via-yellow-400/10 to-blue-500/20 blur-2xl" />
              <div ref={photo} className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-1.5 shadow-lg dark:border-gray-800 dark:bg-gray-900/60 dark:shadow-none">
                <div className="overflow-hidden rounded-[1.25rem]">
                  <img
                    data-parallax
                    src="/profile-portrait.jpg"
                    alt={t.about.photoAlt}
                    width={720}
                    height={960}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] w-full object-cover will-change-transform"
                  />
                </div>
              </div>
              <figcaption className="relative mt-3 text-center font-mono text-[11px] uppercase tracking-wider text-gray-600 dark:text-gray-400">
                {t.about.photoCaption}
              </figcaption>
            </figure>

            <Reveal className="text-center md:text-left">
              <p className="mb-5 text-xl font-semibold leading-snug text-gray-900 dark:text-gray-100 sm:text-2xl">{t.about.intro}</p>
              <p className="mb-4 text-base leading-relaxed text-gray-600 dark:text-gray-400 sm:text-lg">{t.about.bio}</p>
              <p className="mb-6 text-base leading-relaxed text-gray-600 dark:text-gray-400 sm:text-lg">{t.about.bio2}</p>
              <div className="flex flex-wrap justify-center gap-2 md:justify-start">
                <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm dark:border-gray-700 dark:bg-gray-800/50 dark:shadow-none">
                  <img src="/accenture-logo.jpg" alt="" width={20} height={20} className="h-5 w-5 object-contain" />
                  <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 sm:text-sm">{t.about.chips.accenture}</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-semibold text-orange-800 dark:border-orange-500/20 dark:bg-orange-500/10 dark:text-orange-300 sm:text-sm">
                  <FlaskConical className="h-4 w-4" aria-hidden="true" />
                  {t.about.chips.research}
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal as="dl" className="mb-16 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} onPointerMove={onSpotlight} className={`${card} flex flex-col-reverse p-5 text-center sm:p-6`}>
                <dt className="text-xs font-medium text-gray-600 dark:text-gray-400 sm:text-sm">
                  {stat.label}
                  {stat.live && <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-green-700 dark:text-green-400">● {t.about.stats.live}</span>}
                </dt>
                <dd className="mb-2 font-display text-4xl text-orange-700 dark:text-orange-400 sm:text-5xl">
                  <Counter value={stat.value} prefix={stat.prefix} />
                </dd>
              </div>
            ))}
          </Reveal>

          <h3 className="mb-6 text-center font-mono text-xs uppercase tracking-[0.25em] text-gray-600 dark:text-gray-400">{t.skills.title}</h3>
          <Reveal as="ul" className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-5">
            {t.skills.items.map((skill, i) => {
              const Icon = SKILL_ICONS[i];
              return (
                <li key={skill.name} onPointerMove={onSpotlight} className={`${card} group p-5 sm:p-6`}>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-700 transition-transform group-hover:-rotate-6 group-hover:scale-110 dark:bg-orange-500/10 dark:text-orange-400">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h4 className="mb-1.5 text-base font-semibold text-gray-900 dark:text-gray-100 sm:text-lg">{skill.name}</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400 sm:text-sm">{skill.description}</p>
                </li>
              );
            })}
          </Reveal>

          <h3 className="mb-6 text-center text-xl font-bold text-gray-900 dark:text-gray-100 sm:text-2xl">{t.about.honors.title}</h3>
          <Reveal as="ul" className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            {t.about.honors.items.map((honor) => (
              <li key={honor.title} onPointerMove={onSpotlight} className={`${card} flex gap-4 p-5`}>
                <span className="text-3xl leading-none" aria-hidden="true">
                  {honor.icon}
                </span>
                <div>
                  <p className="mb-1 text-sm font-semibold text-gray-900 dark:text-gray-100 sm:text-base">{honor.title}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 sm:text-sm">{honor.detail}</p>
                </div>
              </li>
            ))}
          </Reveal>

          <Reveal className="grid grid-cols-1 gap-6 md:grid-cols-2 sm:gap-8">
            {[
              { Icon: BookOpen, title: t.about.education.title, line: t.about.education.school, detail: t.about.education.period },
              { Icon: Award, title: t.about.languages.title, line: t.about.languages.level, detail: t.about.languages.detail },
            ].map(({ Icon, title, line, detail }) => (
              <div key={title} onPointerMove={onSpotlight} className={`${card} p-6 sm:p-8`}>
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400">
                  <Icon className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-gray-100">{title}</h3>
                <p className="mb-1 text-sm text-gray-600 dark:text-gray-400">{line}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">{detail}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
