import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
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
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5"
            variants={staggerContainer}
          >
            {courses.map((course) => (
              <motion.div
                key={course.id}
                variants={fadeInUp}
                className={`p-4 sm:p-5 border rounded-2xl transition-all duration-300 hover:scale-105 ${
                  isDark
                    ? 'bg-gray-900/50 border-gray-800 hover:border-blue-500/50'
                    : 'bg-white border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Course Name */}
                <h3 className={`text-base sm:text-lg font-bold mb-2 sm:mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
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
                <div className="mb-4">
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

                {/* Repository Link */}
                {course.repo && (
                  <a
                    href={course.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-xs font-medium transition-all duration-300 ${
                      isDark
                        ? 'bg-gray-800 hover:bg-blue-600 text-gray-300 hover:text-white'
                        : 'bg-gray-100 hover:bg-blue-600 text-gray-700 hover:text-white border border-gray-200 hover:border-blue-600'
                    }`}
                  >
                    <Github className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    Repository
                  </a>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* University Info */}
          <motion.div
            variants={fadeInUp}
            className={`mt-12 sm:mt-16 p-6 sm:p-8 border rounded-2xl text-center ${
              isDark
                ? 'bg-gray-900/50 border-gray-800'
                : 'bg-white border-gray-200 shadow-sm'
            }`}
          >
            {/* ECI Logo */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZaGQkxh_cU7jGPQa42QYi18qhqetK-_TaooDNFXMA5cikGaD3kx7QVQ6T&s=10"
                alt="Escuela Colombiana de Ingeniería"
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
              />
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
