import type { CSSProperties } from 'react';
import type { Diagram } from '../data/caseStudies';

// Lane accents cycle through the brand colours
const ACCENTS = ['border-l-blue-500', 'border-l-orange-500', 'border-l-green-400'];

/**
 * An architecture diagram built from data: each lane is an ordered list of steps, so it
 * reads correctly to screen readers and reflows on phones (arrows turn downward).
 */
const FlowDiagram = ({ diagram, style }: { diagram: Diagram; style?: CSSProperties }) => (
  <figure
    style={style}
    className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/60 bg-grid-light dark:bg-grid p-4 sm:p-6"
  >
    <figcaption className="font-mono text-xs uppercase tracking-widest text-gray-600 dark:text-gray-400 mb-4 sm:mb-5">
      {diagram.title}
    </figcaption>
    <div className="space-y-5">
      {diagram.lanes.map((lane, li) => (
        <div key={lane.label ?? li}>
          {lane.label && (
            <p className="font-mono text-[11px] uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-2">
              {lane.label}
            </p>
          )}
          <ol aria-label={lane.label ?? diagram.title} className="flex flex-col sm:flex-row sm:flex-wrap sm:items-stretch gap-2">
            {lane.steps.map((step, si) => (
              <li key={step.label} className="flex flex-col sm:flex-row items-center gap-2">
                <div
                  className={`w-full sm:w-auto min-w-[9rem] rounded-xl border border-gray-200 dark:border-gray-800 border-l-4 ${ACCENTS[li % ACCENTS.length]} bg-gray-50 dark:bg-gray-950 px-3 py-2`}
                >
                  <span className="block text-sm font-semibold text-gray-900 dark:text-gray-100">{step.label}</span>
                  {step.note && (
                    <span className="block font-mono text-[11px] leading-snug text-gray-600 dark:text-gray-400">{step.note}</span>
                  )}
                </div>
                {si < lane.steps.length - 1 && (
                  <span aria-hidden="true" className="text-gray-400 dark:text-gray-600 select-none">
                    <span className="sm:hidden">↓</span>
                    <span className="hidden sm:inline">→</span>
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
    {diagram.note && <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">{diagram.note}</p>}
  </figure>
);

export default FlowDiagram;
