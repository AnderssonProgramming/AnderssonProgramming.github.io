import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { pointer, prefersReducedMotion } from '../lib/motion';
import WebGLBoundary from './WebGLBoundary';

const HeroField = lazy(() => import('../three/HeroField'));

type Plan = { density: number } | null;

/**
 * Decides whether and how to run the hero's 3D field: nothing on Save-Data or without WebGL,
 * fewer points on small or low-memory devices, a single still frame for reduced motion, and
 * no rendering at all while the hero is scrolled out of view.
 */
function planScene(): Plan {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  // ?scene=off: no 3D (visual tests compare pixels, and GPU output differs between machines)
  if (nav.connection?.saveData || new URLSearchParams(location.search).get('scene') === 'off') return null;
  const probe = document.createElement('canvas');
  const gl = probe.getContext('webgl2') ?? probe.getContext('webgl');
  if (!gl) return null;
  (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context')?.loseContext();
  const small = window.innerWidth < 768;
  const weak = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
  return { density: small || weak ? 120 : 190 };
}

const HeroScene = ({ label }: { label: string }) => {
  const { isDark } = useTheme();
  const box = useRef<HTMLDivElement>(null);
  const [plan, setPlan] = useState<Plan>(null);
  const [visible, setVisible] = useState(true);
  const reduced = prefersReducedMotion();

  // The 3D bundle (three.js + R3F) is decorative and heavy, so it never competes with the
  // page itself: it loads on the visitor's first interaction, or once the browser is idle
  // after load, whichever comes first.
  useEffect(() => {
    let done = false;
    const events = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'] as const;
    const go = () => {
      if (done) return;
      done = true;
      cleanup();
      setPlan(planScene());
    };
    let idle = 0;
    const onLoad = () => {
      idle = window.setTimeout(() => {
        if ('requestIdleCallback' in window) window.requestIdleCallback(go, { timeout: 2000 });
        else go();
      }, 2500);
    };
    const cleanup = () => {
      events.forEach((e) => window.removeEventListener(e, go));
      window.removeEventListener('load', onLoad);
      window.clearTimeout(idle);
    };
    events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    if (document.readyState === 'complete') onLoad();
    else window.addEventListener('load', onLoad, { once: true });
    return cleanup;
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return (
    <div ref={box} role="img" aria-label={label} className="absolute inset-0 -z-0 pointer-events-none" data-testid="hero-scene">
      {plan && (
        <WebGLBoundary>
          <Suspense fallback={null}>
            <div className="hero-scene-fade absolute inset-0">
              <HeroField dark={isDark} animate={visible && !reduced} density={plan.density} />
            </div>
          </Suspense>
        </WebGLBoundary>
      )}
    </div>
  );
};

export default HeroScene;
