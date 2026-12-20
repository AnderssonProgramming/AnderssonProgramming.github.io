import { useEffect, useLayoutEffect, useRef } from 'react';
import { useCopy } from '../i18n';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion';
import SectionHeading from './motion/SectionHeading';

const TECH = [
  { name: 'Java', icon: '☕' },
  { name: 'Spring Boot', icon: '🍃' },
  { name: 'React', icon: '⚛️' },
  { name: 'Next.js', icon: '▲' },
  { name: 'TypeScript', icon: '📘' },
  { name: 'Python', icon: '🐍' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'MongoDB', icon: '🌿' },
  { name: 'Azure', icon: '☁️' },
  { name: 'AWS', icon: '🔶' },
  { name: 'Docker', icon: '🐳' },
  { name: 'GitHub Actions', icon: '⚙️' },
  { name: 'Playwright', icon: '🎭' },
  { name: 'Selenium', icon: '🧪' },
  { name: 'Three.js', icon: '🎮' },
  { name: 'D3.js', icon: '📊' },
  { name: 'LangChain', icon: '🦜' },
  { name: 'HuggingFace', icon: '🤗' },
  { name: 'Claude API', icon: '✳️' },
  { name: 'Git', icon: '📚' },
  { name: 'Linux', icon: '🐧' },
  { name: 'Bash', icon: '💻' },
  { name: 'Terraform', icon: '🏗️' },
  { name: 'C4 Model', icon: '📐' },
  { name: 'SCRUM', icon: '🏃' },
  { name: 'Cybersecurity', icon: '🔐' },
];

const IDLE_SPIN = 0.0035;

/**
 * Tags placed on a sphere with the Fibonacci lattice (even spacing, no bunching at the poles),
 * rotated with CSS 3D maths. It spins on its own, follows a drag (with inertia on release) and
 * dims the far side. Pure DOM: the names stay real, selectable, translatable text.
 */
function TechSphere({ label }: { label: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = stage.current;
    const ul = list.current;
    if (!el || !ul) return;
    const items = Array.from(ul.children) as HTMLElement[];
    const n = items.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const points = items.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      return [Math.cos(golden * i) * r, y, Math.sin(golden * i) * r] as const;
    });

    const idle = prefersReducedMotion() ? 0 : IDLE_SPIN;
    let rx = -0.3;
    let ry = 0.4;
    let vx = 0;
    let vy = idle;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let visible = false;
    let raf = 0;

    const render = () => {
      const R = el.clientWidth * 0.38;
      const sx = Math.sin(rx), cx = Math.cos(rx), sy = Math.sin(ry), cy = Math.cos(ry);
      points.forEach(([x, y, z], i) => {
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const depth = (z2 + 1) / 2; // 0 back … 1 front
        const s = items[i].style;
        s.transform = `translate3d(${x1 * R}px, ${y2 * R}px, 0) translate(-50%, -50%) scale(${0.6 + depth * 0.55})`;
        s.opacity = String(0.25 + depth * 0.75);
        s.zIndex = String(Math.round(depth * 100));
        s.filter = depth < 0.35 ? 'blur(1px)' : 'none';
      });
    };

    const tick = () => {
      if (!dragging) {
        ry += vy;
        rx += vx;
        vy += (idle - vy) * 0.02; // settle back to the idle spin after a fling
        vx *= 0.95;
      }
      render();
      if (visible) raf = requestAnimationFrame(tick);
    };

    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      el.setPointerCapture(e.pointerId);
      if (!visible) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      ry += dx * 0.008;
      rx -= dy * 0.008;
      vy = dx * 0.002;
      vx = -dy * 0.002;
    };
    const up = () => {
      dragging = false;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    render();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    };
  }, []);

  return (
    <div
      ref={stage}
      className="relative mx-auto aspect-square w-full max-w-[34rem] cursor-grab touch-pan-y select-none active:cursor-grabbing"
      data-testid="tech-sphere"
    >
      <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,90,31,0.22),transparent_65%)] blur-xl" />
      <ul ref={list} aria-label={label} className="absolute left-1/2 top-1/2 h-0 w-0">
        {TECH.map((t) => (
          <li
            key={t.name}
            className="absolute left-0 top-0 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-gray-200 bg-white/90 px-3 py-1.5 text-xs font-semibold text-gray-800 shadow-sm will-change-transform dark:border-gray-700 dark:bg-gray-900/90 dark:text-gray-200 dark:shadow-none sm:text-sm"
          >
            <span aria-hidden="true">{t.icon}</span>
            {t.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** A marquee that leans and speeds up with the scroll velocity. Decorative: the sphere is the list. */
function VelocityMarquee() {
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !track.current) return;
    const el = track.current;
    const loop = gsap.to(el, { xPercent: -50, ease: 'none', duration: 40, repeat: -1 });
    const skew = gsap.quickTo(el, 'skewX', { duration: 0.6, ease: 'power3.out' });
    let settle: gsap.core.Tween | undefined;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const v = gsap.utils.clamp(-12, 12, self.getVelocity() / -250);
        skew(v);
        loop.timeScale(1 + Math.abs(v) * 0.4);
        settle?.kill();
        settle = gsap.delayedCall(0.15, () => {
          skew(0);
          loop.timeScale(1);
        });
      },
    });
    return () => {
      settle?.kill();
      loop.kill();
      st.kill();
      gsap.set(el, { clearProps: 'all' });
    };
  }, []);

  return (
    <div aria-hidden="true" className="relative mt-12 overflow-hidden border-y border-gray-200 py-4 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)] dark:border-gray-800">
      <div ref={track} className="flex w-max gap-10 font-display text-3xl uppercase text-gray-600 dark:text-gray-400 sm:text-5xl">
        {[...TECH, ...TECH].map((t, i) => (
          <span key={i} className="whitespace-nowrap">
            {t.name}
            <span className="ml-10 text-orange-500">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const TechStack = () => {
  const t = useCopy();
  return (
    <section id="stack" aria-labelledby="stack-title" className="relative border-y border-gray-200 bg-gray-100/60 py-20 dark:border-gray-800 dark:bg-gray-900/30 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-2 lg:gap-10">
          <SectionHeading id="stack-title" align="left" eyebrow={t.techstack.eyebrow} prefix="" suffix={t.techstack.title} subtitle={t.techstack.subtitle} />
          <TechSphere label={t.techstack.sphereLabel} />
        </div>
      </div>
      <VelocityMarquee />
    </section>
  );
};

export default TechStack;
