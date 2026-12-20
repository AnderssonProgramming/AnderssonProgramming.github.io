import { useLayoutEffect, useRef, type ElementType, type ReactNode } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion, whenNear } from '../../lib/motion';

interface Props {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** CSS selector for the items to stagger in; defaults to the direct children */
  items?: string;
  y?: number;
  stagger?: number;
  /** Re-run when this changes (e.g. a filter) */
  watch?: unknown;
}

/**
 * Staggers its items in as they scroll into view, in batches so a long grid animates row by
 * row rather than all at once. Content is visible by default: if scripts fail or motion is
 * reduced, nothing is ever hidden.
 */
const Reveal = ({ children, as: Tag = 'div', className, items = ':scope > *', y = 40, stagger = 0.08, watch }: Props) => {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {}, root);
    const stop = whenNear(root.current, () =>
      ctx.add(() => {
      const targets = gsap.utils.toArray<HTMLElement>(root.current!.querySelectorAll(items));
      if (!targets.length) return;
      gsap.set(targets, { opacity: 0, y });
      ScrollTrigger.batch(targets, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger, overwrite: true }),
      });
      }),
    );
    return () => {
      stop();
      ctx.revert();
    };
  }, [items, y, stagger, watch]);

  return (
    <Tag ref={root} className={className}>
      {children}
    </Tag>
  );
};

export default Reveal;
