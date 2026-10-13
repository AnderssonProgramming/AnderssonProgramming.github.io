import { motion } from 'framer-motion';
import { ClipboardCheck, Code2, Cpu, Database, Shield, Award, BookOpen, FlaskConical } from 'lucide-react';
import { useLanguage, en, es } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useGitHubStats } from '../../hooks/useGitHubStats';

const About = () => {
  const { isEnglish } = useLanguage();
  const { isDark } = useTheme();
  const t = isEnglish ? en : es;
  const github = useGitHubStats();

  const stats = [
    { label: t.about.stats.repos, value: String(github.publicRepos) },
    { label: t.about.stats.followers, value: String(github.followers) },
    t.about.stats.nasa,
    t.about.stats.roles,
  ];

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
          <motion.div variants={fadeInUp} className="text-center mb-10 sm:mb-14">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>{t.about.titlePrefix}</span>{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">{t.about.titleSuffix}</span>
            </h2>
          </motion.div>

          {/* Photo + Bio */}
          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-8 sm:gap-12 items-center mb-12 sm:mb-16">
            <motion.figure variants={fadeInUp} className="relative mx-auto w-full max-w-xs md:max-w-none">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-blue-500/40 via-purple-500/30 to-transparent blur-2xl" aria-hidden="true"></div>
              <div className={`relative overflow-hidden rounded-3xl border p-1.5 ${
                isDark ? 'border-gray-800 bg-gray-900/60' : 'border-gray-200 bg-white shadow-lg'
              }`}>
                <img
                  src="/profile-portrait.jpg"
                  alt="Andersson David Sánchez Méndez at WEEF 2026 in Cartagena"
                  width={720}
                  height={960}
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover rounded-[1.25rem]"
                />
              </div>
              <figcaption className={`relative mt-3 text-center text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                {t.about.photoCaption}
              </figcaption>
            </motion.figure>

            <motion.div variants={fadeInUp} className="text-center md:text-left">
              <p className={`text-xl sm:text-2xl font-semibold leading-snug mb-5 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {t.about.intro}
              </p>
              <p className={`text-base sm:text-lg leading-relaxed mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {t.about.bio}
              </p>
              <p className={`text-base sm:text-lg leading-relaxed mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {t.about.bio2}
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-2">
                <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
                  isDark ? 'bg-gray-800/50 border border-gray-700' : 'bg-white border border-gray-200 shadow-sm'
                }`}>
                  <img
                    src="https://media.licdn.com/dms/image/v2/D4D0BAQEPzzIQRIaKqg/company-logo_200_200/B4DZfGFcexGYAU-/0/1751375006033/accenture_colombia_logo?e=2147483647&v=beta&t=f1M_RXCKmhdzytEeR1e_kmAcga98-ulmXHOw9Bn5V8A"
                    alt="Accenture"
                    className="w-5 h-5 object-contain"
                  />
                  <span className={`text-xs sm:text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    QA Support at Accenture
                  </span>
                </span>
                <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold ${
                  isDark ? 'bg-purple-500/10 border border-purple-500/20 text-purple-300' : 'bg-purple-50 border border-purple-200 text-purple-700'
                }`}>
                  <FlaskConical className="w-4 h-4" />
                  Research Assistant at ECI
                </span>
              </div>
            </motion.div>
          </div>

          {/* Stats Grid */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16"
            variants={staggerContainer}
          >
            {stats.map((stat) => (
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

          {/* Honors & Recognition */}
          <motion.div variants={fadeInUp} className="mb-12 sm:mb-16">
            <h3 className={`text-xl sm:text-2xl font-bold mb-5 sm:mb-6 text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
              {t.about.honors.title}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {t.about.honors.items.map((honor) => (
                <div
                  key={honor.title}
                  className={`flex gap-4 p-4 sm:p-5 border rounded-2xl transition-all duration-300 ${
                    isDark
                      ? 'bg-gray-900/50 border-gray-800 hover:border-yellow-500/40'
                      : 'bg-white border-gray-200 hover:border-yellow-400 shadow-sm'
                  }`}
                >
                  <span className="text-2xl sm:text-3xl leading-none" aria-hidden="true">{honor.icon}</span>
                  <div>
                    <p className={`font-semibold text-sm sm:text-base mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {honor.title}
                    </p>
                    <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                      {honor.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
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
                {t.about.education.period}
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
                {t.about.languages.detail}
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
