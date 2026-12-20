import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion, whenNear } from '../../lib/motion';

/**
 * A number that counts up when it scrolls into view. The final value is in the markup from the
 * start (and in an sr-only twin), so screen readers and reduced-motion visitors never see a
 * half-counted number.
 */
const Counter = ({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) => {
  const el = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !el.current) return;
    const state = { n: 0 };
    const node = el.current;
    let tween: gsap.core.Tween | undefined;
    const stop = whenNear(node, () => {
      node.textContent = `${prefix}0${suffix}`;
      tween = gsap.to(state, {
        n: value,
        duration: 1.6,
        ease: 'power3.out',
        scrollTrigger: { trigger: node, start: 'top 90%', once: true },
        onUpdate: () => {
          node.textContent = `${prefix}${Math.round(state.n)}${suffix}`;
        },
      });
    });
    return () => {
      stop();
      tween?.scrollTrigger?.kill();
      tween?.kill();
      node.textContent = `${prefix}${value}${suffix}`;
    };
  }, [value, prefix, suffix]);

  return (
    <>
      <span ref={el} aria-hidden="true" className="tabular-nums">
        {`${prefix}${value}${suffix}`}
      </span>
      <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
    </>
  );
};

export default Counter;
