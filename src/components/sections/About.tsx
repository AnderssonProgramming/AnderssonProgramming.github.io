import { motion } from 'framer-motion';
import { ClipboardCheck, Code2, Cpu, Database, Shield, Award, BookOpen } from 'lucide-react';
import { useLanguage, en, es } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';

const About = () => {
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

  const skills = [
    { icon: <ClipboardCheck className="w-8 h-8" />, name: t.skills.items[0].name, description: t.skills.items[0].description },
    { icon: <Code2 className="w-8 h-8" />, name: t.skills.items[1].name, description: t.skills.items[1].description },
    { icon: <Cpu className="w-8 h-8" />, name: t.skills.items[2].name, description: t.skills.items[2].description },
    { icon: <Database className="w-8 h-8" />, name: t.skills.items[3].name, description: t.skills.items[3].description },
    { icon: <Shield className="w-8 h-8" />, name: t.skills.items[4].name, description: t.skills.items[4].description }
  ];

  const StatCard = ({ label, value }: { label: string; value: string }) => (
    <motion.div
      variants={fadeInUp}
      className={`p-4 sm:p-6 border rounded-2xl transition-all duration-300 text-center ${
        isDark
          ? 'bg-gray-900/50 border-gray-800 hover:border-blue-500/50'
          : 'bg-white border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-md'
      }`}
    >
      <div className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
        {value}
      </div>
      <div className={`text-xs sm:text-sm font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
        {label}
      </div>
    </motion.div>
  );

  return (
    <section id="about" className="py-16 sm:py-24 relative">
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
              <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>{t.about.titlePrefix}</span>{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">{t.about.titleSuffix}</span>
            </h2>
            <p className={`text-base sm:text-lg max-w-3xl mx-auto leading-relaxed px-2 mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {t.about.bio}
            </p>
            {/* Accenture Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
                isDark
                  ? 'bg-gray-800/50 border border-gray-700'
                  : 'bg-white border border-gray-200 shadow-sm'
              }`}
            >
              <img
                src="https://media.licdn.com/dms/image/v2/D4D0BAQEPzzIQRIaKqg/company-logo_200_200/B4DZfGFcexGYAU-/0/1751375006033/accenture_colombia_logo?e=2147483647&v=beta&t=f1M_RXCKmhdzytEeR1e_kmAcga98-ulmXHOw9Bn5V8A"
                alt="Accenture"
                className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
              />
              <span className={`text-xs sm:text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                QA Support at Accenture
              </span>
            </motion.div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16"
            variants={staggerContainer}
          >
            {t.about.stats.map((stat) => (
              <StatCard key={stat.label} label={stat.label} value={stat.value} />
            ))}
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 mb-12 sm:mb-16"
            variants={staggerContainer}
          >
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className={`p-4 sm:p-6 border rounded-2xl transition-all duration-300 group ${
                  isDark
                    ? 'bg-gray-900/50 border-gray-800 hover:border-blue-500/50'
                    : 'bg-white border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-md'
                }`}
              >
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform ${
                  isDark ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-100 text-blue-600'
                }`}>
                  {skill.icon}
                </div>
                <h3 className={`font-semibold text-base sm:text-lg mb-1 sm:mb-2 ${isDark ? '' : 'text-gray-900'}`}>
                  {skill.name}
                </h3>
                <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                  {skill.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Education & Languages */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
            variants={staggerContainer}
          >
            {/* Education */}
            <motion.div
              variants={fadeInUp}
              className={`p-6 sm:p-8 border rounded-2xl transition-all duration-300 ${
                isDark
                  ? 'bg-gray-900/50 border-gray-800 hover:border-blue-500/50'
                  : 'bg-white border-gray-200 hover:border-blue-400 shadow-sm'
              }`}
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
                isDark ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-100 text-blue-600'
              }`}>
                <BookOpen className="w-8 h-8" />
              </div>
              <h3 className={`text-xl font-bold mb-2 ${isDark ? '' : 'text-gray-900'}`}>
                {t.about.education.title}
              </h3>
              <p className={`text-sm mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {t.about.education.school}
              </p>
              <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                {isEnglish ? 'Graduating' : 'Graduación'} {t.about.education.graduation}
              </p>
            </motion.div>

            {/* Languages */}
            <motion.div
              variants={fadeInUp}
              className={`p-6 sm:p-8 border rounded-2xl transition-all duration-300 ${
                isDark
                  ? 'bg-gray-900/50 border-gray-800 hover:border-blue-500/50'
                  : 'bg-white border-gray-200 hover:border-blue-400 shadow-sm'
              }`}
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
                isDark ? 'bg-purple-500/10 text-purple-400' : 'bg-purple-100 text-purple-600'
              }`}>
                <Award className="w-8 h-8" />
              </div>
              <h3 className={`text-xl font-bold mb-2 ${isDark ? '' : 'text-gray-900'}`}>
                {t.about.languages.title}
              </h3>
              <p className={`text-sm mb-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {t.about.languages.level}
              </p>
              <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                {isEnglish ? 'Professional fluency' : 'Fluidez profesional'} • {isEnglish ? 'CEFR Level C1' : 'Nivel MCER C1'}
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
