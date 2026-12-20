import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, MessageCircle } from 'lucide-react';
import profile from '../../content/profile.json';
import { useCopy } from '../../i18n';
import { gsap, SplitText, prefersReducedMotion } from '../../lib/motion';
import { useSectionNav } from '../../hooks/useSectionNav';
import SplatHero from '../SplatHero';
import HeroScene from '../HeroScene';
import Magnetic from '../motion/Magnetic';

/** Cycles through the headline roles; the full list is always available to screen readers. */
function RotatingRole({ roles, label }: { roles: string[]; label: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion() || roles.length < 2) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % roles.length), 2600);
    return () => window.clearInterval(id);
  }, [roles.length]);
  return (
    <p className="mt-5 sm:mt-6 text-lg sm:text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300">
      <span className="sr-only">
        {label}: {roles.join(', ')}
      </span>
      <span aria-hidden="true" className="relative inline-grid h-[1.35em] overflow-hidden align-bottom" data-hero-item>
        {roles.map((role, n) => (
          <span
            key={role}
            className="col-start-1 row-start-1 whitespace-nowrap transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: `translateY(${(n - i) * 110}%)`, opacity: n === i ? 1 : 0 }}
          >
            {role}
          </span>
        ))}
      </span>
    </p>
  );
}

const Hero = () => {
  const t = useCopy();
  const goToSection = useSectionNav();
  const root = useRef<HTMLElement>(null);
  const name = useRef<HTMLHeadingElement>(null);

  // Intro choreography: badges → name (per character) → roles → pitch → buttons
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current || !name.current) return;
    const ctx = gsap.context(() => {
      const split = SplitText.create(name.current!, { type: 'words,chars', mask: 'words', wordsClass: 'split-word', aria: 'auto' });
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from('[data-hero-badge]', { y: 24, opacity: 0, duration: 0.8, stagger: 0.08 })
        .from(split.chars, { yPercent: 120, rotate: 6, duration: 1.1, stagger: 0.022 }, 0.05)
        // never from opacity 0: the pitch is the page's largest text (LCP), and a fully
        // transparent element doesn't count as painted
        .from('[data-hero-item]', { y: 30, opacity: 0.25, duration: 0.9, stagger: 0.08 }, 0.3)
        .from('[data-hero-cue]', { opacity: 0, duration: 0.6 }, '<0.4');
      return () => split.revert();
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-name"
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden px-4 sm:px-6"
    >
      <HeroScene label={t.hero.sceneLabel} />
      {/* vignette keeps the text readable over the field in both themes */}
      <div aria-hidden="true" className="hero-vignette absolute inset-0 -z-0" />
      <SplatHero />

      <div className="container relative z-10 mx-auto pt-28 pb-24 sm:pt-32">
        <div className="mx-auto max-w-5xl text-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span data-hero-badge className="inline-flex items-center gap-2 rounded-full border border-green-600/30 bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-800 dark:text-green-300 sm:text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600 dark:bg-green-400" />
              </span>
              {t.hero.available} · {profile.person.location}
            </span>
            <span data-hero-badge className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1.5 text-xs font-semibold text-orange-800 dark:text-orange-300 sm:text-sm">
              <img src="/eci-centauri-logo.png" alt="" width={20} height={20} className="h-4 w-4 object-contain sm:h-5 sm:w-5" />
              {t.hero.badge}
            </span>
            <span data-hero-badge className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white/70 px-3 py-1.5 text-xs font-semibold text-gray-800 backdrop-blur dark:border-gray-700 dark:bg-gray-900/60 dark:text-gray-200 sm:text-sm">
              <img src="/accenture-logo.jpg" alt="" width={20} height={20} className="h-4 w-4 rounded-sm object-contain sm:h-5 sm:w-5" />
              Accenture
            </span>
          </div>

          <h1
            ref={name}
            id="hero-name"
            className="mt-8 font-display text-[clamp(2.6rem,10vw,7.5rem)] font-normal uppercase leading-[1.06] tracking-tight"
          >
            <span className="block text-gray-900 dark:text-gray-100">Andersson David</span>{' '}
            <span className="block text-orange-700 dark:text-orange-400">Sánchez Méndez</span>
          </h1>

          <RotatingRole roles={t.hero.roles} label={t.hero.rolesLabel} />

          <p data-hero-item className="mx-auto mt-5 max-w-2xl text-base text-gray-600 dark:text-gray-400 sm:text-lg">
            {t.hero.pitch}
          </p>

          <div data-hero-item className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Magnetic>
              <button
                type="button"
                onClick={() => goToSection('projects')}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-7 py-3.5 text-base font-semibold text-ink shadow-[0_10px_40px_-10px] shadow-orange-500/60 transition-colors hover:bg-orange-400 sm:w-auto"
              >
                {t.hero.primary}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={() => goToSection('contact')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white/70 px-7 py-3.5 text-base font-semibold text-gray-800 backdrop-blur transition-colors hover:border-orange-500 hover:text-orange-700 dark:border-gray-700 dark:bg-gray-900/50 dark:text-gray-100 dark:hover:text-orange-400 sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {t.hero.secondary}
              </button>
            </Magnetic>
          </div>
        </div>
      </div>

      <button
        type="button"
        data-hero-cue
        onClick={() => goToSection('about')}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-gray-600 dark:text-gray-400 sm:flex"
      >
        {t.hero.scroll}
        <ArrowDown className="h-4 w-4 animate-bounce motion-reduce:animate-none" aria-hidden="true" />
      </button>
    </section>
  );
};

export default Hero;
