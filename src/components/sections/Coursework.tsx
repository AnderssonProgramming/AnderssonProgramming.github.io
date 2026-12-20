import { Github } from 'lucide-react';
import { useCopy } from '../../i18n';
import { useTilt } from '../../hooks/useTilt';
import { useRef } from 'react';
import SectionHeading from '../motion/SectionHeading';
import Reveal from '../motion/Reveal';

type Course = ReturnType<typeof useCopy>['coursework']['courses'][number];

function CourseCard({ course, labels }: { course: Course; labels: { topics: string; skills: string; repository: string } }) {
  const ref = useRef<HTMLElement>(null);
  useTilt(ref, 5);
  return (
    <article
      ref={ref}
      className="tilt flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-colors hover:border-orange-400 dark:border-gray-800 dark:bg-gray-900/50 dark:shadow-none dark:hover:border-orange-500/50 sm:p-5"
    >
      <h3 className="mb-3 text-base font-bold text-gray-900 dark:text-gray-100 sm:text-lg">{course.name}</h3>
      <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-orange-700 dark:text-orange-400">{labels.topics}</p>
      <p className="mb-4 text-xs leading-relaxed text-gray-600 dark:text-gray-400 sm:text-sm">{course.topics}</p>
      <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-orange-700 dark:text-orange-400">{labels.skills}</p>
      <ul className="mb-4 flex flex-wrap gap-1.5">
        {course.skills.split(',').map((skill) => (
          <li key={skill} className="rounded-md bg-orange-100 px-2 py-1 text-[10px] font-medium text-orange-800 dark:bg-orange-500/10 dark:text-orange-300 sm:text-xs">
            {skill.trim()}
          </li>
        ))}
      </ul>
      {course.repo && (
        <a
          href={course.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1.5 self-start rounded-lg border border-gray-200 bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:border-orange-600 hover:bg-orange-500 hover:text-ink dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" />
          {labels.repository}
          <span className="sr-only">: {course.name}</span>
        </a>
      )}
    </article>
  );
}

const Coursework = () => {
  const t = useCopy();
  const c = t.coursework;
  const labels = { topics: c.topics, skills: c.skills, repository: c.repository };

  return (
    <section id="coursework" aria-labelledby="coursework-title" className="relative py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionHeading id="coursework-title" eyebrow={c.eyebrow} prefix={c.titlePrefix} suffix={c.titleSuffix} subtitle={c.subtitle} />

          <Reveal as="ul" className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4" stagger={0.05}>
            {c.courses.map((course) => (
              <li key={course.id} className="[perspective:900px]">
                <CourseCard course={course} labels={labels} />
              </li>
            ))}
          </Reveal>

          <Reveal className="mt-12 sm:mt-16">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900/50 dark:shadow-none sm:p-8">
              <img src="/eci-logo.jpg" alt="" width={56} height={56} loading="lazy" className="mx-auto mb-4 h-12 w-12 object-contain sm:h-14 sm:w-14" />
              <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-gray-100 sm:text-xl">{c.university.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{c.university.detail}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Coursework;
