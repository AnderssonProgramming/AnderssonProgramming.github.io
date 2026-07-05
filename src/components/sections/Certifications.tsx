import { motion } from 'framer-motion';
import { useLanguage, en, es } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { certifications as certificationsData } from '../../data/certifications';

const Certifications = () => {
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
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section id="certifications" className="py-16 sm:py-24 relative">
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
              <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>{t.certifications.titlePrefix}</span>{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">{t.certifications.titleSuffix}</span>
            </h2>
            <p className={`text-base sm:text-lg max-w-2xl mx-auto px-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {t.certifications.subtitle}
            </p>
          </motion.div>

          {/* Certifications Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
            variants={staggerContainer}
          >
            {certificationsData.map((cert) => {
              const title = isEnglish ? cert.title.en : cert.title.es;

              return (
                <motion.div
                  key={cert.id}
                  variants={fadeInUp}
                  className={`p-6 border rounded-2xl transition-all duration-300 hover:scale-105 ${
                    isDark
                      ? 'bg-gray-900/50 border-gray-800 hover:border-blue-500/50'
                      : 'bg-white border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-md'
                  }`}
                >
                  {/* Icon & Title */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 text-2xl ${
                      isDark ? 'bg-blue-500/10' : 'bg-blue-100'
                    }`}>
                      {cert.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-lg sm:text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {title}
                      </h3>
                      <p className={`text-sm font-medium ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                        {cert.issuer}
                      </p>
                    </div>
                  </div>

                  {/* Date */}
                  <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                    {cert.date}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
