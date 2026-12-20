import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import {
  placeholderCloud,
  hexToRgb,
  splatTier,
  SPLAT_FRAGMENT,
  SPLAT_POINTS,
  SPLAT_VERTEX,
  type SplatTier,
} from '../lib/splat';

/**
 * The hero's splat figure, lit in the shared brand orange (the athlete site lights the same cloud
 * orange). Plain WebGL2, no 3D library: the portfolio stays light.
 *
 * - Wide screens only (1360px+): narrower, the centred title would run into it, and on phones the
 *   hero is text and buttons.
 * - Quality tier from lib/splat.ts. 'off' shows a pre-rendered poster, 'still' draws one frame.
 * - The loop stops when the hero is off screen or the tab is hidden.
 */
const POSTER = '/splat/poster.webp';
// below this the centred title reaches the figure
const LARGE = '(min-width: 1360px)';

type Mat4 = Float32Array;

function perspective(fovy: number, aspect: number, near: number, far: number): Mat4 {
  const f = 1 / Math.tan(fovy / 2);
  const nf = 1 / (near - far);
  return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
}

/** translate(0, -lookY, -distance) · rotateX(tilt) · rotateY(angle), column-major */
function modelView(angle: number, tilt: number, lookY: number, distance: number): Mat4 {
  const cy = Math.cos(angle), sy = Math.sin(angle);
  const cx = Math.cos(tilt), sx = Math.sin(tilt);
  return new Float32Array([
    cy, sx * sy, -cx * sy, 0,
    0, cx, sx, 0,
    sy, -sx * cy, cx * cy, 0,
    0, -lookY, -distance, 1,
  ]);
}

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, `#version 300 es\n${source}`);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'shader');
  return shader;
}

const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

function useLargeScreen() {
  const [large, setLarge] = useState(() => matchMedia(LARGE).matches);
  useEffect(() => {
    const mq = matchMedia(LARGE);
    const on = () => setLarge(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return large;
}

const SplatHero = () => {
  const large = useLargeScreen();
  const [tier] = useState<SplatTier>(() => splatTier());
  if (!large) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute top-24 bottom-10 right-0 w-[28%] max-w-[480px]">
      {tier === 'off' ? (
        <img
          src={POSTER}
          alt=""
          width={403}
          height={764}
          decoding="async"
          fetchPriority="low"
          data-splat="poster"
          className="h-full w-full object-contain opacity-80"
        />
      ) : (
        <SplatCanvas tier={tier} />
      )}
    </div>
  );
};

function SplatCanvas({ tier }: { tier: Exclude<SplatTier, 'off'> }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { isDark } = useTheme();
  const themeRef = useRef(isDark);
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    themeRef.current = isDark;
    redraw.current();
  }, [isDark]);

  useEffect(() => {
    const canvas = ref.current!;
    const still = tier === 'still';
    // 'still' keeps its one frame readable (posters and tests read it back)
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, preserveDrawingBuffer: still });
    if (!gl) return;

    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, SPLAT_VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, SPLAT_FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'link');
    gl.useProgram(program);

    const cloud = placeholderCloud(SPLAT_POINTS[tier]);
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buffers: WebGLBuffer[] = [];
    const attribute = (name: string, values: Float32Array, size: number) => {
      const buffer = gl.createBuffer();
      buffers.push(buffer);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, values, gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    };
    attribute('position', cloud.positions, 3);
    attribute('aData', cloud.data, 2);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const uni = {
      proj: u('projectionMatrix'), mv: u('modelViewMatrix'), time: u('uTime'), scatter: u('uScatter'),
      size: u('uSize'), tint: u('uTint'), accent: u('uAccent'), opacity: u('uOpacity'),
    };
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);

    const dprCap = tier === 'low' ? 1 : 1.5;
    let width = 0, height = 0;
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, dprCap);
      width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };

    let pointer = 0;
    const onPointer = (e: PointerEvent) => (pointer = (e.clientX / innerWidth) * 2 - 1);
    const scatter = () => (still ? 0 : Math.min(1, Math.max(0, scrollY / (innerHeight * 0.8))));

    let frames = 0;
    const start = performance.now();
    const draw = (now: number) => {
      const t = still ? 0 : (now - start) / 1000;
      const dark = themeRef.current;
      // glow on dark, ink-like dots on light
      if (dark) gl.blendFunc(gl.ONE, gl.ONE);
      else gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniformMatrix4fv(uni.proj, false, perspective((30 * Math.PI) / 180, width / height, 0.1, 50));
      gl.uniformMatrix4fv(uni.mv, false, // a sway, not a turntable: side-on, the figure is a sliver
      modelView(0.45 * Math.sin(t * 0.25) + pointer * 0.35, 0.1, 1.2, 6.4));
      gl.uniform1f(uni.time, t);
      gl.uniform1f(uni.scatter, scatter());
      gl.uniform1f(uni.size, height * (tier === 'low' ? 0.03 : 0.022));
      gl.uniform3fv(uni.tint, hexToRgb(token(dark ? '--brand-orange-500' : '--brand-orange-600')));
      gl.uniform3fv(uni.accent, hexToRgb(token('--brand-orange-500')));
      gl.uniform1f(uni.opacity, dark ? 0.55 : 0.4);
      gl.drawArrays(gl.POINTS, 0, cloud.count);
      frames++;
      if (frames === 1 || frames % 30 === 0) canvas.dataset.frames = String(frames);
    };

    let raf = 0;
    let onScreen = true;
    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (!still && onScreen && !document.hidden) raf = requestAnimationFrame(loop);
    };
    redraw.current = () => {
      if (still) draw(0);
    };

    const sizeObserver = new ResizeObserver(() => {
      resize();
      if (still) draw(0);
    });
    sizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      canvas.dataset.running = String(onScreen && !still);
      run();
    });
    viewObserver.observe(canvas);
    const onVisibility = () => run();
    document.addEventListener('visibilitychange', onVisibility);
    addEventListener('pointermove', onPointer, { passive: true });
    const onLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
    };
    canvas.addEventListener('webglcontextlost', onLost);

    resize();
    draw(performance.now());
    run();

    return () => {
      cancelAnimationFrame(raf);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      removeEventListener('pointermove', onPointer);
      canvas.removeEventListener('webglcontextlost', onLost);
      redraw.current = () => {};
      // free the GPU objects but keep the context: StrictMode remounts on the same canvas
      buffers.forEach((b) => gl.deleteBuffer(b));
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    };
  }, [tier]);

  return <canvas ref={ref} data-splat={tier} className="block h-full w-full" />;
}

export default SplatHero;
