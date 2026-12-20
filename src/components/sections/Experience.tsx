import { motion } from 'framer-motion';
import { copy } from '../../content/copy';
import { useTheme } from '../../contexts/ThemeContext';
import { experience as experienceData, formatMonth } from '../../data/experience';

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.15 } },
};

const Experience = () => {
  const { isDark } = useTheme();
  const t = copy;

  return (
    <section id="experience" className="py-16 sm:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="max-w-4xl mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          variants={staggerContainer}
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="text-center mb-10 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>{t.experience.titlePrefix}</span>{' '}
              <span className="text-orange-700 dark:text-orange-400">{t.experience.titleSuffix}</span>
            </h2>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className={`absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-1 ${
              isDark ? 'bg-gradient-to-b from-orange-500/50 to-orange-500/50' : 'bg-gradient-to-b from-orange-400 to-orange-400'
            }`}></div>

            <ol className="space-y-8 sm:space-y-12">
              {experienceData.map((item, index) => {
                // Desktop alternates: even rows put the date left and the card right, odd rows the reverse.
                // Every class is a literal string so Tailwind generates it.
                const isEven = index % 2 === 0;
                const dates = `${formatMonth(item.start)} – ${item.end ? formatMonth(item.end) : t.experience.present}`;

                return (
                  <motion.li
                    key={item.id}
                    variants={fadeInUp}
                    className="relative grid grid-cols-1 sm:grid-cols-2 items-center"
                  >
                    {/* Circle marker */}
                    <div className={`absolute left-0 sm:left-1/2 sm:-translate-x-1/2 top-0 sm:top-1/2 sm:-translate-y-1/2 w-10 h-10 rounded-full border-4 ${
                      isDark ? 'bg-gray-950 border-orange-500' : 'bg-gray-50 border-orange-400'
                    } flex items-center justify-center z-10`}>
                      <span className="text-lg" aria-hidden="true">{item.icon}</span>
                    </div>

                    {/* Date on the opposite side of the card (desktop only) */}
                    <p className={`hidden sm:block text-sm font-medium ${
                      isEven ? 'sm:order-1 text-right pr-12' : 'sm:order-2 text-left pl-12'
                    } ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {dates}
                    </p>

                    {/* Card */}
                    <div className={`pl-16 ${isEven ? 'sm:order-2 sm:pl-12' : 'sm:order-1 sm:pl-0 sm:pr-12'}`}>
                      <div className={`p-4 sm:p-6 border rounded-2xl transition-colors duration-300 ${
                        isDark
                          ? 'bg-gray-900/50 border-gray-800 hover:border-orange-500/50'
                          : 'bg-white border-gray-200 hover:border-orange-400 shadow-sm'
                      }`}>
                        {/* Badges */}
                        {(item.current || item.milestone) && (
                          <div className="flex flex-wrap gap-2 mb-3 sm:mb-4">
                            {item.current && (
                              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold ${
                                isDark
                                  ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                  : 'bg-green-100 text-green-700 border border-green-200'
                              }`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-green-400' : 'bg-green-600'} animate-pulse`}></span>
                                {t.experience.current}
                              </span>
                            )}
                            {item.milestone && (
                              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold ${
                                isDark
                                  ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                                  : 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                              }`}>
                                ⭐ {t.experience.milestone}
                              </span>
                            )}
                          </div>
                        )}

                        <h3 className={`text-lg sm:text-xl font-bold mb-1 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
                          {item.title}
                        </h3>
                        <p className={`text-sm font-medium mb-2 ${isDark ? 'text-orange-400' : 'text-orange-700'}`}>
                          {item.org}
                        </p>
                        <p className={`text-xs sm:text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {item.position}
                        </p>
                        <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {item.description}
                        </p>
                        {/* Dates inside the card on mobile, where there's no side column */}
                        <p className={`sm:hidden text-xs mt-3 font-medium ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                          {dates}
                        </p>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
