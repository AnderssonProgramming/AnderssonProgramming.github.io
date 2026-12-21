import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { caseStudyPath } from '../data/caseStudies';
import { buildGraph, layout, rotate } from '../data/projectGraph';
import { useCopy } from '../i18n';

/**
 * The projects as a 3D map: each project connects to the technologies it shares with others.
 * Plain DOM nodes (real links and buttons, so keyboard and screen readers get the whole map)
 * positioned every frame by transform; edges in one SVG. No 3D library.
 *
 * Drag to turn it. Hover or focus a node to light up its connections; a technology can be
 * pinned with a click. It turns slowly on its own unless the visitor prefers reduced motion,
 * and stops while off screen or being explored.
 */

const CAMERA = 2.8; // distance from the centre, in layout radii

/** 'Macenplast | Voice-Guided Warehouse Picking' → 'Macenplast' */
const shortTitle = (title: string) => title.split(' | ')[0];

interface Props {
  projects: Project[];
}

const ProjectMap = ({ projects }: Props) => {
  const t = useCopy().projectMap;
  const graph = useMemo(() => layout(buildGraph(projects)), [projects]);
  const box = useRef<HTMLDivElement>(null);
  const nodeEls = useRef<(HTMLElement | null)[]>([]);
  const edgeEls = useRef<(SVGLineElement | null)[]>([]);
  const view = useRef({ yaw: 0.5, pitch: -0.28, hover: false, exploring: false, drag: null as null | { x: number; y: number } });
  const [hovered, setHovered] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const active = hovered ?? pinned;

  // exploring a node (hover or keyboard focus) holds the rotation still
  useEffect(() => {
    view.current.exploring = hovered !== null;
  }, [hovered]);

  const neighbours = useMemo(() => {
    const map = graph.nodes.map(() => new Set<number>());
    for (const [a, b] of graph.edges) {
      map[a].add(b);
      map[b].add(a);
    }
    return map;
  }, [graph]);

  const projectById = useMemo(() => new Map(projects.map((p) => [p.id, p])), [projects]);

  // place every node and edge for the current rotation
  const draw = useCallback(() => {
    const el = box.current;
    if (!el) return;
    const w = el.clientWidth;
    const h = el.clientHeight;
    // an ellipse, not a circle: the box is wide
    const rx = w * 0.4;
    const ry = h * 0.4;
    const { yaw, pitch } = view.current;
    const screen = graph.nodes.map((n) => {
      const p = rotate(n.x, n.y, n.z, yaw, pitch);
      const s = CAMERA / (CAMERA - p.z);
      return { x: w / 2 + p.x * rx * s, y: h / 2 - p.y * ry * s, z: p.z, s };
    });
    screen.forEach((p, i) => {
      const node = nodeEls.current[i];
      if (!node) return;
      node.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) translate(-50%, -50%) scale(${(0.7 + 0.3 * p.s).toFixed(3)})`;
      node.style.zIndex = String(Math.round((p.z + 1) * 100));
      // depth fades the dot only: labels keep their contrast
      node.style.setProperty('--depth', (0.35 + 0.65 * ((p.z + 1) / 2)).toFixed(3));
    });
    graph.edges.forEach(([a, b], i) => {
      const line = edgeEls.current[i];
      if (!line) return;
      line.setAttribute('x1', screen[a].x.toFixed(1));
      line.setAttribute('y1', screen[a].y.toFixed(1));
      line.setAttribute('x2', screen[b].x.toFixed(1));
      line.setAttribute('y2', screen[b].y.toFixed(1));
      line.style.setProperty('--depth', (0.25 + 0.75 * ((screen[a].z + screen[b].z + 2) / 4)).toFixed(3));
    });
  }, [graph]);

  useLayoutEffect(() => draw(), [draw]);

  useEffect(() => {
    const el = box.current!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let onScreen = false;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const v = view.current;
      // redraw only when it turns: hovering, exploring and dragging hold it (dragging draws itself)
      if (!v.hover && !v.exploring && !v.drag) {
        v.yaw += dt * 0.12;
        draw();
      }
      raf = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      // reduced motion: no loop at all; it only moves when dragged
      if (!still && onScreen && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      el.dataset.running = String(onScreen && !still);
      run();
    });
    io.observe(el);
    const ro = new ResizeObserver(() => draw());
    ro.observe(el);
    document.addEventListener('visibilitychange', run);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', run);
    };
  }, [draw]);

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as Element).closest('a, button')) return;
    view.current.drag = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const v = view.current;
    if (!v.drag) return;
    v.yaw += (e.clientX - v.drag.x) * 0.008;
    v.pitch = Math.max(-1.2, Math.min(1.2, v.pitch + (e.clientY - v.drag.y) * 0.006));
    v.drag = { x: e.clientX, y: e.clientY };
    draw();
  };
  const endDrag = () => (view.current.drag = null);

  const state = (i: number) => {
    if (active === null) return 'idle';
    if (i === active) return 'active';
    return neighbours[active].has(i) ? 'linked' : 'dim';
  };

  const techCount = graph.nodes.filter((n) => n.kind === 'tech').length;

  return (
    <div>
      <p id="project-map-help" className="mb-3 text-center text-xs sm:text-sm text-gray-600 dark:text-gray-400">
        {t.help(projects.length, techCount)}
      </p>
      <div
        ref={box}
        role="group"
        aria-label={t.label}
        aria-describedby="project-map-help"
        data-testid="project-map"
        className="relative h-[520px] sm:h-[620px] overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-grid-light dark:bg-grid cursor-grab active:cursor-grabbing select-none"
        style={{ touchAction: 'pan-y' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={() => (view.current.hover = true)}
        onPointerLeave={() => {
          view.current.hover = false;
          setHovered(null);
        }}
      >
        <svg className="absolute inset-0 h-full w-full pointer-events-none" aria-hidden="true">
          {graph.edges.map(([a, b], i) => {
            const lit = active !== null && (a === active || b === active);
            return (
              <line
                key={`${a}-${b}`}
                ref={(el) => {
                  edgeEls.current[i] = el;
                }}
                className={lit ? 'stroke-orange-500' : 'stroke-orange-500'}
                strokeWidth={lit ? 1.6 : 1}
                style={{ opacity: lit ? 0.95 : active !== null ? 'calc(var(--depth) * 0.12)' : 'calc(var(--depth) * 0.45)' }}
              />
            );
          })}
        </svg>

        {graph.nodes.map((node, i) => {
          const s = state(i);
          const enter = () => setHovered(i);
          const common = {
            'data-node': node.kind,
            'data-state': s,
            onPointerEnter: enter,
            onFocus: enter,
            onBlur: () => setHovered(null),
            // the active node beats the depth z-index draw() sets inline, so a label in front can't cover it
            className: `absolute left-0 top-0 flex items-center gap-1.5 whitespace-nowrap rounded-full outline-none focus-visible:ring-2 focus-visible:ring-orange-500 data-[state=active]:z-[1000]! ${
              s === 'dim' ? 'text-gray-500 dark:text-gray-400' : ''
            }`,
          };

          if (node.kind === 'tech') {
            return (
              <button
                key={node.id}
                ref={(el) => {
                  nodeEls.current[i] = el;
                }}
                type="button"
                aria-pressed={pinned === i}
                onClick={() => setPinned(pinned === i ? null : i)}
                {...common}
                className={`${common.className} px-2 py-0.5 font-mono text-[11px] border ${
                  s === 'active' || s === 'linked'
                    ? 'border-orange-500 bg-orange-50 text-orange-800 dark:bg-orange-950 dark:text-orange-300'
                    : `border-transparent bg-white/85 dark:bg-gray-950/85 ${s === 'dim' ? '' : 'text-orange-700 dark:text-orange-400'}`
                }`}
              >
                {node.label}
              </button>
            );
          }

          const project = projectById.get(node.id)!;
          const title = project.title;
          const label = (
            <>
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${project.caseStudy ? 'bg-orange-500 ring-2 ring-orange-500/30' : 'border-2 border-orange-500'}`}
                style={{ opacity: s === 'dim' ? 0.25 : 'var(--depth)' }}
              />
              <span
                className={`rounded-md px-1.5 py-0.5 text-xs font-semibold ${
                  s === 'active' || s === 'linked'
                    ? 'bg-orange-500 text-ink'
                    : `bg-white/85 dark:bg-gray-950/85 ${s === 'dim' ? '' : 'text-gray-900 dark:text-gray-100'}`
                }`}
              >
                {shortTitle(project.title)}
              </span>
              <span className="sr-only">
                {title.includes(' | ') ? `: ${title.split(' | ').slice(1).join(' | ')}` : ''}
                {project.caseStudy ? t.caseStudy : t.repository}
              </span>
            </>
          );
          return project.caseStudy ? (
            <Link
              key={node.id}
              ref={(el) => {
                nodeEls.current[i] = el;
              }}
              to={caseStudyPath(project.id)}
              viewTransition
              {...common}
            >
              {label}
            </Link>
          ) : (
            <a
              key={node.id}
              ref={(el) => {
                nodeEls.current[i] = el;
              }}
              href={project.links[0]?.url}
              target="_blank"
              rel="noopener noreferrer"
              {...common}
            >
              {label}
            </a>
          );
        })}
      </div>
      <p className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs text-gray-600 dark:text-gray-400" aria-hidden="true">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-orange-500" /> {t.legendCaseStudy}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border-2 border-orange-500" /> {t.legendRepository}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-orange-700 dark:text-orange-400">{t.legendTech}</span> {t.legendShared}
      </p>
    </div>
  );
};

export default ProjectMap;
