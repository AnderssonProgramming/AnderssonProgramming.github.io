import { useLayoutEffect, useRef } from 'react';
import { gsap, SplitText, prefersReducedMotion, whenNear } from '../../lib/motion';

interface Props {
  id?: string;
  eyebrow: string;
  prefix: string;
  suffix: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

/**
 * Section title with a masked, per-character reveal as it scrolls into view. SplitText keeps
 * the heading readable to assistive tech (aria: 'auto' labels the heading and hides the split
 * pieces), and re-splits when the language changes because the text is the effect's key.
 */
const SectionHeading = ({ id, eyebrow, prefix, suffix, subtitle, align = 'center' }: Props) => {
  const root = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current || !title.current) return;
    const ctx = gsap.context(() => {}, root);
    let split: SplitText | undefined;
    const stop = whenNear(root.current, () =>
      ctx.add(() => {
      split = SplitText.create(title.current!, { type: 'words,chars', mask: 'chars', charsClass: 'split-char', aria: 'auto' });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top 85%', once: true },
        defaults: { ease: 'expo.out' },
      });
      tl.from('[data-eyebrow]', { y: 16, opacity: 0, duration: 0.6 })
        .from(split.chars, { yPercent: 110, duration: 0.9, stagger: 0.018 }, '<0.05')
        .from('[data-rule]', { scaleX: 0, duration: 0.9, transformOrigin: align === 'center' ? '50% 50%' : '0% 50%' }, '<0.2')
        .from('[data-subtitle]', { y: 20, opacity: 0, duration: 0.8 }, '<0.1');
      }),
    );
    return () => {
      stop();
      ctx.revert();
      split?.revert();
    };
  }, [prefix, suffix, subtitle, align]);

  const centered = align === 'center';
  return (
    <div ref={root} className={`mb-10 sm:mb-16 ${centered ? 'text-center' : ''}`}>
      <p data-eyebrow className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.25em] text-orange-700 dark:text-orange-400">
        {eyebrow}
      </p>
      <h2 id={id} ref={title} className="mt-3 text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight">
        <span className="text-gray-500 dark:text-gray-400">{prefix}</span>{' '}
        <span className="text-gray-900 dark:text-gray-100">{suffix}</span>
      </h2>
      <span
        data-rule
        aria-hidden="true"
        className={`mt-5 block h-[3px] w-16 rounded-full bg-gradient-to-r from-orange-500 to-yellow-400 ${centered ? 'mx-auto' : ''}`}
      />
      {subtitle && (
        <p data-subtitle className={`mt-5 text-base sm:text-lg text-gray-600 dark:text-gray-400 ${centered ? 'max-w-2xl mx-auto px-2' : 'max-w-2xl'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
