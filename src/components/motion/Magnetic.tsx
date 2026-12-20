import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, isCoarsePointer, prefersReducedMotion } from '../../lib/motion';

/** Pulls its child toward the pointer while hovered, and springs back on leave (mouse only). */
const Magnetic = ({ children, strength = 0.35, className = '' }: { children: ReactNode; strength?: number; className?: string }) => {
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = el.current;
    if (!node || isCoarsePointer() || prefersReducedMotion()) return;
    const x = gsap.quickTo(node, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const y = gsap.quickTo(node, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const move = (e: PointerEvent) => {
      const r = node.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * strength);
      y((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      x(0);
      y(0);
    };
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', leave);
    return () => {
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', leave);
      gsap.set(node, { x: 0, y: 0 });
    };
  }, [strength]);

  return (
    <span ref={el} className={`inline-block ${className}`}>
      {children}
    </span>
  );
};

export default Magnetic;
