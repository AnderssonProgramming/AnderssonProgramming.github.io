import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import SiteLayout from '../components/SiteLayout';
import FlowDiagram from '../components/FlowDiagram';
import VideoFacade from '../components/VideoFacade';
import { caseStudyPath, coverTransitionName, splitTitle, type CaseStudy as CaseStudyData } from '../data/caseStudies';
import { useCaseStudies, useCopy } from '../i18n';
import Reveal from '../components/motion/Reveal';
import { useSectionNav } from '../hooks/useSectionNav';
import NotFound from './NotFound';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <Reveal as="section" className="mt-14 sm:mt-20">
    <h2 className="font-mono text-xs sm:text-sm uppercase tracking-widest text-orange-700 dark:text-orange-400 mb-4 sm:mb-6">
      {title}
    </h2>
    <div>{children}</div>
  </Reveal>
);

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-3 text-base sm:text-lg leading-relaxed text-gray-700 dark:text-gray-300">
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 flex-none rounded-full bg-orange-500" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const Pager = ({ current }: { current: CaseStudyData }) => {
  const t = useCopy().caseStudy;
  const caseStudies = useCaseStudies();
  const i = caseStudies.findIndex((cs) => cs.id === current.id);
  const prev = caseStudies[(i - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(i + 1) % caseStudies.length];
  const card = 'group flex-1 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/60 p-4 sm:p-6 transition-colors hover:border-orange-500';
  return (
    <nav aria-label={t.more} className="mt-16 sm:mt-24 flex flex-col sm:flex-row gap-3 sm:gap-4">
      <Link to={caseStudyPath(prev.id)} viewTransition className={card}>
        <span className="font-mono text-[11px] uppercase tracking-wider text-gray-600 dark:text-gray-400 flex items-center gap-1">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> {t.previous}
        </span>
        <span className="mt-1 block text-lg font-bold text-gray-900 dark:text-gray-100 group-hover:text-orange-700 dark:group-hover:text-orange-400">
          {splitTitle(prev.project.title).name}
        </span>
      </Link>
      <Link to={caseStudyPath(next.id)} viewTransition className={`${card} sm:text-right`}>
        <span className="font-mono text-[11px] uppercase tracking-wider text-gray-600 dark:text-gray-400 flex items-center gap-1 sm:justify-end">
          {t.next} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="mt-1 block text-lg font-bold text-gray-900 dark:text-gray-100 group-hover:text-orange-700 dark:group-hover:text-orange-400">
          {splitTitle(next.project.title).name}
        </span>
      </Link>
    </nav>
  );
};

const CaseStudy = () => {
  const { id } = useParams();
  const copy = useCopy();
  const t = copy.caseStudy;
  const cs = useCaseStudies().find((c) => c.id === id);
  const goToSection = useSectionNav();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (cs) document.title = copy.meta.caseStudyTitle(splitTitle(cs.project.title).name);
  }, [cs, copy]);

  if (!cs) return <NotFound />;

  const { name, subtitle } = splitTitle(cs.project.title);
  const [hero, ...gallery] = cs.media;
  const transition = { viewTransitionName: coverTransitionName(cs.id) };

  return (
    <SiteLayout>
      <article className="container mx-auto px-4 sm:px-6 pt-24 sm:pt-32 pb-16 sm:pb-24 max-w-5xl">
        <button
          type="button"
          onClick={() => goToSection('projects')}
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-gray-600 dark:text-gray-400 hover:text-orange-700 dark:hover:text-orange-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {t.back}
        </button>

        {/* no fade at all for reduced motion: framer only skips the movement */}
        <motion.header initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mt-8">
          <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-orange-700 dark:text-orange-400">{cs.context}</p>
          <h1 className="mt-3 font-display font-normal uppercase leading-[1.05] text-5xl sm:text-6xl md:text-7xl text-gray-900 dark:text-gray-100">
            {name}
          </h1>
          {subtitle && <p className="mt-2 text-xl sm:text-2xl font-semibold text-orange-700 dark:text-orange-400">{subtitle}</p>}
          <p className="mt-6 max-w-3xl text-lg sm:text-xl leading-relaxed text-gray-700 dark:text-gray-300">{cs.summary}</p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-3 border-y border-gray-200 dark:border-gray-800 py-5">
            {cs.role && (
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-gray-600 dark:text-gray-400">{t.role}</dt>
                <dd className="mt-1 font-semibold">{cs.role}</dd>
              </div>
            )}
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-gray-600 dark:text-gray-400">{t.status}</dt>
              <dd className="mt-1 font-semibold">{cs.status}</dd>
            </div>
            <div className={cs.role ? '' : 'sm:col-span-2'}>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-gray-600 dark:text-gray-400">{t.stack}</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {cs.project.tags.map((tag) => (
                  <span key={tag} className="rounded-md border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-900 px-2 py-0.5 text-xs text-gray-700 dark:text-gray-300">
                    {tag}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
            {cs.project.links.map((link) => {
              const isRepo = link.url.startsWith('https://github.com/');
              return (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isRepo
                      ? 'border border-gray-300 dark:border-gray-700 hover:border-orange-500 text-gray-800 dark:text-gray-200'
                      : 'bg-orange-500 hover:bg-orange-400 text-ink'
                  }`}
                >
                  {isRepo ? <Github className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                  {link.name}
                </a>
              );
            })}
          </div>
        </motion.header>

        <div className="mt-10 sm:mt-14">
          {hero ? (
            <figure>
              <img
                src={hero.src}
                alt={hero.alt}
                width={hero.width}
                height={hero.height}
                style={transition}
                className="w-full rounded-2xl border border-gray-200 dark:border-gray-800"
              />
              <figcaption className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                {hero.caption} <span className="font-mono text-[11px] uppercase tracking-wider">· {hero.credit}</span>
              </figcaption>
            </figure>
          ) : (
            <FlowDiagram diagram={cs.diagram} style={transition} />
          )}
        </div>

        <div className="max-w-3xl">
          <Section title={t.problem}>
            <p className="text-base sm:text-lg leading-relaxed text-gray-700 dark:text-gray-300">{cs.problem}</p>
          </Section>

          <Section title={t.built}>
            <List items={cs.approach} />
          </Section>
        </div>

        {hero && (
          <Section title={t.how}>
            <FlowDiagram diagram={cs.diagram} />
          </Section>
        )}

        <Section title={t.decisions}>
          <div className="grid gap-3 sm:gap-4 sm:grid-cols-2">
            {cs.decisions.map((d) => (
              <div key={d.title} className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/60 p-5 sm:p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{d.title}</h3>
                <p className="mt-2 leading-relaxed text-gray-700 dark:text-gray-300">{d.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <div className="max-w-3xl">
          <Section title={t.outcome}>
            <List items={cs.outcome} />
          </Section>
        </div>

        {cs.video && (
          <Section title={t.demo}>
            <VideoFacade youtubeId={cs.video.youtubeId} title={cs.video.title} />
          </Section>
        )}

        {gallery.length > 0 && (
          <Section title={t.screenshots}>
            <div className="grid gap-6 sm:grid-cols-2">
              {gallery.map((m) => (
                <figure key={m.src}>
                  <img src={m.src} alt={m.alt} width={m.width} height={m.height} loading="lazy" decoding="async" className="w-full rounded-xl border border-gray-200 dark:border-gray-800" />
                  <figcaption className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    {m.caption} <span className="font-mono text-[11px] uppercase tracking-wider">· {m.credit}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Section>
        )}

        <Pager current={cs} />
      </article>
    </SiteLayout>
  );
};

export default CaseStudy;
