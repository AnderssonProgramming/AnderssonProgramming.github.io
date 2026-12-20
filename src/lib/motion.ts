import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

/*
 * One motion system for the site, the same one my-profile-mvp uses: Lenis smooths the scroll,
 * GSAP's ticker drives it, and ScrollTrigger reads Lenis' position, so every scroll-linked
 * animation stays in step. Visitors who ask for reduced motion get native scrolling and no
 * animation at all.
 */
gsap.registerPlugin(ScrollTrigger, SplitText);

/** Live, mutable motion state read every frame by the 3D scene (no React re-renders). */
export const pointer = { x: 0, y: 0, velocity: 0 };

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isCoarsePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

let lenis: Lenis | null = null;
const tick = (time: number) => lenis?.raf(time * 1000);

export function startSmoothScroll() {
  if (lenis || prefersReducedMotion()) return lenis;
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
  lenis.on('scroll', (l: Lenis) => {
    pointer.velocity = l.velocity;
    ScrollTrigger.update();
  });
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  // the CSS `scroll-behavior: smooth` would fight Lenis
  document.documentElement.classList.add('lenis-on');
  return lenis;
}

export function stopSmoothScroll() {
  gsap.ticker.remove(tick);
  lenis?.destroy();
  lenis = null;
  document.documentElement.classList.remove('lenis-on');
}

/** Smooth scroll to an element (Lenis when running, the browser otherwise). */
export function scrollToElement(el: HTMLElement | null, instant = false) {
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -72, duration: instant ? 0 : 1.4, immediate: instant });
  else el.scrollIntoView({ behavior: instant || prefersReducedMotion() ? 'auto' : 'smooth' });
}

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}

/**
 * Runs `setup` once `el` comes within reach of the viewport (by default 35% of a screen
 * below it). Scroll effects are built lazily this way: splitting text and reading styles for
 * every section at load made one long main-thread task. Returns a cleanup; `setup` may
 * return its own cleanup, which runs with it.
 */
export function whenNear(el: Element | null, setup: () => void | (() => void), rootMargin = '0px 0px 35% 0px') {
  if (!el) return () => {};
  let cleanup: void | (() => void);
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      cleanup = setup();
    },
    { rootMargin },
  );
  io.observe(el);
  return () => {
    io.disconnect();
    cleanup?.();
  };
}

export { gsap, ScrollTrigger, SplitText };
