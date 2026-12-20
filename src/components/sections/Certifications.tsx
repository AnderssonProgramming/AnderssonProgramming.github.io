import { formatMonth, useCopy, useLang } from '../../i18n';
import { certifications } from '../../data/certifications';
import SectionHeading from '../motion/SectionHeading';
import Reveal from '../motion/Reveal';

/** Credential names stay as issued (English); only the surrounding copy and dates are localised. */
const Certifications = () => {
  const t = useCopy();
  const { lang } = useLang();
  const c = t.certifications;

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="relative py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <SectionHeading id="certifications-title" eyebrow={c.eyebrow} prefix={c.titlePrefix} suffix={c.titleSuffix} subtitle={c.subtitle} />

          <Reveal as="ul" className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-6">
            {certifications.map((cert) => (
              <li
                key={cert.id}
                className="group flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-colors hover:border-orange-400 dark:border-gray-800 dark:bg-gray-900/50 dark:shadow-none dark:hover:border-orange-500/50 sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 flex-none items-center justify-center rounded-xl bg-orange-100 text-2xl transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110 dark:bg-orange-500/10"
                >
                  {cert.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="mb-1 text-base font-bold text-gray-900 dark:text-gray-100 sm:text-lg">{cert.title}</h3>
                  <p className="text-sm font-medium text-orange-700 dark:text-orange-400">{cert.issuer}</p>
                  <p className="mt-2 font-mono text-xs text-gray-600 dark:text-gray-400">
                    <time dateTime={cert.date}>{formatMonth(cert.date, lang)}</time>
                  </p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
