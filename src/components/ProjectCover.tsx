import type { Project } from '../data/projects';
import { caseStudyById, coverTransitionName, splitTitle } from '../data/caseStudies';

const CATEGORY_LABEL: Record<string, string> = {
  featured: 'Featured',
  'ai-ml': 'AI / ML',
  'cloud-architecture': 'Cloud architecture',
  security: 'Security',
  fullstack: 'Full-stack',
  game: 'Game',
};

const LANE_ACCENT = ['border-l-blue-500', 'border-l-orange-500'];

/**
 * A project's visual, best source first: a real screenshot, else its architecture diagram
 * (first two lanes), else a typographic cover. Decorative on cards: the title follows it.
 */
const ProjectCover = ({ project }: { project: Project }) => {
  const cs = caseStudyById(project.id);
  const shot = cs?.media[0];
  const { name } = splitTitle(project.title);

  return (
    <div
      style={{ viewTransitionName: coverTransitionName(project.id) }}
      className="relative aspect-[16/10] overflow-hidden border-b border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-900"
    >
      {shot ? (
        <img
          src={shot.src}
          alt=""
          width={shot.width}
          height={shot.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : cs ? (
        <div aria-hidden="true" className="absolute inset-0 bg-grid-light dark:bg-grid flex flex-col justify-center gap-3 p-4 sm:p-5">
          <span className="font-mono text-[10px] uppercase tracking-widest text-gray-600 dark:text-gray-400">
            {cs.diagram.title}
          </span>
          {cs.diagram.lanes.slice(0, 2).map((lane, li) => (
            <div key={lane.label ?? li} className="flex flex-wrap items-center gap-1.5">
              {lane.steps.slice(0, 4).map((step, i, all) => (
                <span key={step.label} className="flex items-center gap-1.5">
                  <span
                    className={`rounded-md border border-gray-300 dark:border-gray-700 border-l-[3px] ${LANE_ACCENT[li]} bg-white dark:bg-gray-950 px-2 py-1 text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200`}
                  >
                    {step.label}
                  </span>
                  {i < all.length - 1 && <span className="text-gray-400 dark:text-gray-600 text-xs">→</span>}
                </span>
              ))}
              {lane.steps.length > 4 && <span className="text-gray-400 dark:text-gray-600 text-xs">→ …</span>}
            </div>
          ))}
        </div>
      ) : (
        <div aria-hidden="true" className="absolute inset-0 bg-grid-light dark:bg-grid flex flex-col justify-end p-4 sm:p-5">
          <span className="font-mono text-[10px] uppercase tracking-widest text-orange-700 dark:text-orange-400">
            {CATEGORY_LABEL[project.category] ?? project.category}
          </span>
          <span className="font-display text-3xl sm:text-4xl leading-none uppercase text-gray-900/90 dark:text-gray-100/90 line-clamp-2">
            {name}
          </span>
        </div>
      )}
    </div>
  );
};

export default ProjectCover;
