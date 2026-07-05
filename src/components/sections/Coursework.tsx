import { motion } from 'framer-motion';
import { en } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';

const Coursework = () => {
  const { isDark } = useTheme();
  const t = en;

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

  const courses = t.coursework.courses || [];

  return (
    <section id="coursework" className="py-16 sm:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="max-w-5xl mx-auto"
          initial="initial"
          whileInView="animate"
          viewport={{ once: false, amount: 0.1 }}
          variants={staggerContainer}
        >
          {/* Section Header */}
          <motion.div variants={fadeInUp} className="text-center mb-10 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>{t.coursework.titlePrefix}</span>{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">{t.coursework.titleSuffix}</span>
            </h2>
            <p className={`text-base sm:text-lg max-w-3xl mx-auto px-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {t.coursework.subtitle}
            </p>
          </motion.div>

          {/* Courses Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
            variants={staggerContainer}
          >
            {courses.map((course) => (
              <motion.div
                key={course.id}
                variants={fadeInUp}
                className={`p-6 sm:p-8 border rounded-2xl transition-all duration-300 hover:scale-105 ${
                  isDark
                    ? 'bg-gray-900/50 border-gray-800 hover:border-blue-500/50'
                    : 'bg-white border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Course Name */}
                <h3 className={`text-lg sm:text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {course.name}
                </h3>

                {/* Topics */}
                <div className="mb-4">
                  <p className={`text-xs sm:text-sm font-semibold mb-2 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                    Topics:
                  </p>
                  <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {course.topics}
                  </p>
                </div>

                {/* Skills */}
                <div>
                  <p className={`text-xs sm:text-sm font-semibold mb-2 ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>
                    Skills:
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {course.skills.split(',').map((skill, idx) => (
                      <span
                        key={idx}
                        className={`px-2 sm:px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-medium ${
                          isDark
                            ? 'bg-blue-500/10 text-blue-400'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {skill.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* University Info */}
          <motion.div
            variants={fadeInUp}
            className={`mt-12 sm:mt-16 p-6 sm:p-8 border rounded-2xl text-center ${
              isDark
                ? 'bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-500/30'
                : 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200'
            }`}
          >
            {/* ECI Logo */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-lg flex items-center justify-center font-bold text-white text-lg sm:text-xl ${
                isDark ? 'bg-gradient-to-br from-blue-600 to-cyan-600' : 'bg-gradient-to-br from-blue-600 to-cyan-500'
              }`}>
                ECI
              </div>
            </div>
            <h4 className={`text-lg sm:text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Escuela Colombiana de Ingeniería Julio Garavito
            </h4>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Systems Engineering (Graduating 2027) • Top-tier technical university in Colombia specializing in advanced engineering curriculum and research
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Coursework;
