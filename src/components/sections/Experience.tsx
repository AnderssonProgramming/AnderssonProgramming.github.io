import { useLayoutEffect, useRef } from 'react';
import { formatMonth, useCopy, useExperience, useLang } from '../../i18n';
import { gsap, prefersReducedMotion, whenNear } from '../../lib/motion';
import SectionHeading from '../motion/SectionHeading';

const Experience = () => {
  const t = useCopy();
  const { lang } = useLang();
  const items = useExperience();
  const root = useRef<HTMLDivElement>(null);

  // The line fills as you read down the timeline; each marker lights up once passed and its
  // card slides in from its own side.
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {}, root);
    const stop = whenNear(root.current, () =>
      ctx.add(() => {
      gsap.fromTo(
        '[data-line-fill]',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-timeline]', start: 'top 70%', end: 'bottom 60%', scrub: 0.6 } },
      );
      gsap.utils.toArray<HTMLElement>('[data-entry]').forEach((entry) => {
        const fromLeft = entry.dataset.side === 'left';
        gsap.from(entry.querySelector('[data-card]'), {
          x: window.innerWidth < 640 ? 40 : fromLeft ? -80 : 80,
          opacity: 0,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: entry, start: 'top 82%', once: true },
        });
        gsap.from(entry.querySelector('[data-marker]'), {
          scale: 0,
          duration: 0.7,
          ease: 'back.out(2.5)',
          scrollTrigger: { trigger: entry, start: 'top 75%', once: true, toggleClass: { targets: entry, className: 'is-passed' } },
        });
      });
      }),
    );
    return () => {
      stop();
      ctx.revert();
    };
  }, [lang]);

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-20 sm:py-28">
      <div ref={root} className="container mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <SectionHeading id="experience-title" eyebrow={t.experience.eyebrow} prefix={t.experience.titlePrefix} suffix={t.experience.titleSuffix} />

          <div data-timeline className="relative">
            <div aria-hidden="true" className="absolute bottom-0 left-5 top-0 w-[3px] rounded-full bg-gray-200 dark:bg-gray-800 sm:left-1/2 sm:-translate-x-1/2">
              <div data-line-fill className="h-full w-full origin-top rounded-full bg-gradient-to-b from-orange-500 via-yellow-400 to-orange-500" />
            </div>

            <ol className="space-y-10 sm:space-y-14">
              {items.map((item, index) => {
                const isEven = index % 2 === 0;
                const dates = `${formatMonth(item.start, lang)} – ${item.end ? formatMonth(item.end, lang) : t.experience.present}`;
                return (
                  <li key={item.id} data-entry data-side={isEven ? 'right' : 'left'} className="timeline-entry relative grid grid-cols-1 items-center sm:grid-cols-2">
                    <div
                      data-marker
                      className="timeline-marker absolute left-0 top-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border-4 border-orange-500 bg-gray-50 dark:bg-gray-950 sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2"
                    >
                      <span className="text-lg" aria-hidden="true">
                        {item.icon}
                      </span>
                    </div>

                    <p className={`hidden font-mono text-sm font-medium text-gray-600 dark:text-gray-400 sm:block ${isEven ? 'sm:order-1 pr-14 text-right' : 'sm:order-2 pl-14 text-left'}`}>
                      {dates}
                    </p>

                    <div className={`pl-16 ${isEven ? 'sm:order-2 sm:pl-14' : 'sm:order-1 sm:pl-0 sm:pr-14'}`}>
                      <article data-card className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-colors hover:border-orange-400 dark:border-gray-800 dark:bg-gray-900/50 dark:shadow-none dark:hover:border-orange-500/50 sm:p-6">
                        {(item.current || item.milestone) && (
                          <div className="mb-3 flex flex-wrap gap-2">
                            {item.current && (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-green-100 px-2.5 py-1 text-[10px] font-semibold text-green-800 dark:border-green-500/20 dark:bg-green-500/10 dark:text-green-400 sm:text-xs">
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-600 dark:bg-green-400" />
                                {t.experience.current}
                              </span>
                            )}
                            {item.milestone && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-yellow-300 bg-yellow-100 px-2.5 py-1 text-[10px] font-semibold text-yellow-900 dark:border-yellow-500/20 dark:bg-yellow-500/10 dark:text-yellow-300 sm:text-xs">
                                ⭐ {t.experience.milestone}
                              </span>
                            )}
                          </div>
                        )}
                        <h3 className="mb-1 text-lg font-bold text-gray-900 dark:text-gray-100 sm:text-xl">{item.title}</h3>
                        <p className="mb-2 text-sm font-medium text-orange-700 dark:text-orange-400">{item.org}</p>
                        <p className="mb-3 text-xs text-gray-600 dark:text-gray-400 sm:text-sm">{item.position}</p>
                        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">{item.description}</p>
                        <p className="mt-3 font-mono text-xs font-medium text-gray-600 dark:text-gray-400 sm:hidden">{dates}</p>
                      </article>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
