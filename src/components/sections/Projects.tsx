import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import type { Project, ProjectCategory } from '../../data/projects';
import { caseStudyById, caseStudyPath } from '../../data/caseStudies';
import { useCopy, useProjects } from '../../i18n';
import { useTilt } from '../../hooks/useTilt';
import { prefersReducedMotion } from '../../lib/motion';
import ProjectCover from '../ProjectCover';
import ProjectMap from '../ProjectMap';
import SectionHeading from '../motion/SectionHeading';

type Labels = { featured: string; caseStudy: string };

// Module scope: a component defined inside Projects would remount on every render
function ProjectCard({ project, labels }: { project: Project; labels: Labels }) {
  const caseStudy = caseStudyById(project.id);
  const card = useRef<HTMLElement>(null);
  useTilt(card, 6);
  const reduced = prefersReducedMotion();

  return (
    <motion.li
      layout={!reduced}
      initial={reduced ? false : { opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduced ? undefined : { opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="[perspective:1000px]"
    >
      <article
        ref={card}
        className={`tilt group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-colors duration-500 ${
          project.featured
            ? 'border-orange-400 bg-gradient-to-br from-orange-50 to-white shadow-lg dark:border-orange-500/50 dark:from-orange-950/40 dark:to-gray-900/40 dark:shadow-none'
            : 'border-gray-200 bg-white shadow-sm hover:border-orange-400 dark:border-gray-800 dark:bg-gray-900/50 dark:shadow-none dark:hover:border-orange-500/40'
        }`}
      >
        {project.featured && (
          <span className="absolute right-3 top-3 z-10 rounded-full bg-orange-500 px-2.5 py-1 text-[10px] font-semibold text-ink sm:right-4 sm:top-4 sm:text-xs">
            {labels.featured}
          </span>
        )}

        <div className="overflow-hidden">
          <div className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
            <ProjectCover project={project} />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4 sm:p-6">
          <h3 className="mb-2 text-lg font-bold text-gray-900 transition-colors group-hover:text-orange-700 dark:text-gray-100 dark:group-hover:text-orange-400 sm:text-xl">
            {caseStudy ? (
              <Link to={caseStudyPath(project.id)} viewTransition>
                {project.title}
              </Link>
            ) : (
              project.title
            )}
          </h3>
          <p className="mb-4 text-xs leading-relaxed text-gray-600 dark:text-gray-400 sm:text-sm">{project.description}</p>

          <ul className="mb-5 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-md border border-gray-200 bg-gray-100 px-2 py-0.5 text-[10px] text-gray-700 dark:border-transparent dark:bg-gray-800 dark:text-gray-400 sm:text-xs">
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-2">
            {caseStudy && (
              <Link
                to={caseStudyPath(project.id)}
                viewTransition
                className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-orange-400"
              >
                {labels.caseStudy}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                <span className="sr-only">: {project.title}</span>
              </Link>
            )}
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-gray-100 px-3 py-1.5 text-xs text-gray-700 transition-colors hover:border-orange-600 hover:bg-orange-500 hover:text-ink dark:border-transparent dark:bg-gray-800 dark:text-gray-300"
              >
                {link.url.startsWith('https://github.com/') ? <Github className="h-3.5 w-3.5" aria-hidden="true" /> : <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />}
                {link.name}
              </a>
            ))}
          </div>
        </div>
        {/* glare that follows the pointer (set by useTilt) */}
        <span aria-hidden="true" className="tilt-glare pointer-events-none absolute inset-0" />
      </article>
    </motion.li>
  );
}

const CATEGORIES: (ProjectCategory | 'all')[] = ['all', 'featured', 'ai-ml', 'cloud-architecture', 'security', 'fullstack', 'game'];

const Projects = () => {
  const t = useCopy();
  const p = t.projects;
  const projects = useProjects();
  const [active, setActive] = useState<ProjectCategory | 'all'>('all');
  const [view, setView] = useState<'grid' | 'map'>('grid');
  const shown = active === 'all' ? projects : projects.filter((x) => x.category === active);
  const labels = { featured: p.featured, caseStudy: p.caseStudy };

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading id="projects-title" eyebrow={p.eyebrow} prefix={p.titlePrefix} suffix={p.titleSuffix} subtitle={p.subtitle} />

          {/* the map needs room: phones keep the grid */}
          <div className="mb-8 hidden justify-center sm:flex">
            <div role="group" aria-label={p.showAs} className="relative inline-flex rounded-xl border border-gray-300 p-1 dark:border-gray-700">
              {(['grid', 'map'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={view === mode}
                  onClick={() => setView(mode)}
                  className={`relative rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${view === mode ? 'text-ink' : 'text-gray-700 hover:text-orange-700 dark:text-gray-300 dark:hover:text-orange-400'}`}
                >
                  {view === mode && <motion.span layoutId="view-pill" className="absolute inset-0 -z-0 rounded-lg bg-orange-500" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
                  <span className="relative">{mode === 'grid' ? p.grid : p.map}</span>
                </button>
              ))}
            </div>
          </div>

          {view === 'map' ? (
            <ProjectMap projects={projects} />
          ) : (
            <>
              <div role="group" aria-label={p.filterBy} className="mb-10 flex flex-wrap justify-center gap-2 sm:mb-14 sm:gap-3">
                {CATEGORIES.map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active === id}
                    onClick={() => setActive(id)}
                    className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                      active === id ? 'text-ink' : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                    }`}
                  >
                    {active === id && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-orange-500" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
                    <span className="relative">{p.filters[id]}</span>
                  </button>
                ))}
              </div>
              <p role="status" className="sr-only">
                {p.shown(shown.length)}
              </p>

              <motion.ul layout className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                <AnimatePresence mode="popLayout">
                  {shown.map((project) => (
                    <ProjectCard key={project.id} project={project} labels={labels} />
                  ))}
                </AnimatePresence>
              </motion.ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
