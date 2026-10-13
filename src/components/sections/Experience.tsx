import { motion } from 'framer-motion';
import { useLanguage, en, es } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { experience as experienceData } from '../../data/experience';

const Experience = () => {
  const { isEnglish } = useLanguage();
  const { isDark } = useTheme();
  const t = isEnglish ? en : es;

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <section id="experience" className="py-16 sm:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="max-w-4xl mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: false, amount: 0.1 }}
          variants={staggerContainer}
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="text-center mb-10 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>{t.experience.titlePrefix}</span>{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">{t.experience.titleSuffix}</span>
            </h2>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className={`absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-1 ${
              isDark ? 'bg-gradient-to-b from-blue-500/50 to-purple-500/50' : 'bg-gradient-to-b from-blue-400 to-purple-400'
            }`}></div>

            {/* Timeline Items */}
            <div className="space-y-8 sm:space-y-12">
              {experienceData.map((item, index) => {
                const isEven = index % 2 === 0;
                const title = isEnglish ? item.title.en : item.title.es;
                const position = isEnglish ? item.position.en : item.position.es;
                const description = isEnglish ? item.description.en : item.description.es;

                return (
                  <motion.div
                    key={item.id}
                    variants={fadeInUp}
                    className={`relative grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 items-center`}
                  >
                    {/* Circle marker */}
                    <div className={`absolute left-0 sm:left-1/2 sm:-translate-x-1/2 -translate-y-1 sm:translate-y-0 w-10 h-10 rounded-full border-4 ${
                      isDark
                        ? 'bg-[#0a0a0f] border-blue-500'
                        : 'bg-gray-50 border-blue-400'
                    } flex items-center justify-center z-10`}>
                      <span className="text-lg">{item.icon}</span>
                    </div>

                    {/* Left-side content (hidden on mobile, shown on desktop for odd items) */}
                    {isEven && (
                      <div className="hidden sm:block text-right pr-8">
                        <p className={`text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {item.startDate} – {item.endDate ?? t.experience.present}
                        </p>
                      </div>
                    )}

                    {/* Content */}
                    <motion.div
                      className={`pl-16 sm:pl-0 sm:${isEven ? 'text-right pr-8' : 'text-left pl-8'} ${
                        !isEven && 'sm:col-start-1 sm:col-end-2'
                      }`}
                      initial={{ opacity: 0, x: isEven ? -20 : 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                      viewport={{ once: false }}
                    >
                      <div className={`p-4 sm:p-6 border rounded-2xl transition-all duration-300 ${
                        isDark
                          ? 'bg-gray-900/50 border-gray-800 hover:border-blue-500/50'
                          : 'bg-white border-gray-200 hover:border-blue-400 shadow-sm'
                      }`}>
                        {/* Badges */}
                        <div className="flex flex-wrap gap-2 mb-3 sm:mb-4">
                          {item.isCurrent && (
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold ${
                              isDark
                                ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                : 'bg-green-100 text-green-700 border border-green-200'
                            }`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-green-400' : 'bg-green-600'} animate-pulse`}></span>
                              {t.experience.current}
                            </span>
                          )}
                          {item.isMilestone && (
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold ${
                              isDark
                                ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                                : 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                            }`}>
                              ⭐ {t.experience.milestone}
                            </span>
                          )}
                        </div>

                        <h3 className={`text-lg sm:text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                          {title}
                        </h3>
                        <p className={`text-sm font-medium mb-2 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                          {item.company}
                        </p>
                        <p className={`text-xs sm:text-sm mb-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {position}
                        </p>
                        <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                          {description}
                        </p>
                        <p className={`text-xs mt-3 font-medium ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                          {item.startDate} – {item.endDate ?? t.experience.present}
                        </p>
                      </div>
                    </motion.div>

                    {/* Right-side spacer (for desktop layout balance) */}
                    {!isEven && <div className="hidden sm:block"></div>}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
