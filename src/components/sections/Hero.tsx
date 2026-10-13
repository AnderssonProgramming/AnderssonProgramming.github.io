import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download, ExternalLink, ChevronDown, FileText } from 'lucide-react';
import { useLanguage, en, es, getCvPath, ATS_CV_PATH } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';

const Hero = () => {
  const { isEnglish } = useLanguage();
  const { isDark } = useTheme();
  const t = isEnglish ? en : es;

  return (
    <section className={`relative min-h-screen flex items-center justify-center px-4 sm:px-6 ${isDark ? 'bg-grid' : 'bg-grid-light'}`}>
      {/* Gradient orbs */}
      <div className={`absolute top-1/4 left-1/4 w-48 sm:w-72 md:w-96 h-48 sm:h-72 md:h-96 rounded-full blur-3xl ${
        isDark ? 'bg-blue-600/20' : 'bg-blue-400/20'
      }`}></div>
      <div className={`absolute bottom-1/4 right-1/4 w-48 sm:w-72 md:w-96 h-48 sm:h-72 md:h-96 rounded-full blur-3xl ${
        isDark ? 'bg-purple-600/20' : 'bg-purple-400/20'
      }`}></div>

      <div className="container mx-auto px-4 sm:px-6 pt-24 sm:pt-20 relative z-10">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Profile photo */}
          <motion.div
            className="relative mx-auto mb-6 sm:mb-8 w-24 h-24 sm:w-32 sm:h-32"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 via-purple-500 to-blue-400 animate-gradient p-[3px]">
              <img
                src="/profile-avatar.jpg"
                alt="Andersson David Sánchez Méndez"
                width={160}
                height={160}
                className={`w-full h-full rounded-full object-cover border-4 ${isDark ? 'border-[#0a0a0f]' : 'border-gray-50'}`}
              />
            </div>
            <span
              className={`absolute bottom-1 right-1 sm:bottom-2 sm:right-2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-green-500 border-2 ${isDark ? 'border-[#0a0a0f]' : 'border-gray-50'}`}
              title="Open to opportunities"
            ></span>
          </motion.div>

          {/* Badge */}
          <motion.div
            className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-6 sm:mb-8 ${
              isDark
                ? 'bg-blue-500/10 border border-blue-500/20'
                : 'bg-blue-100 border border-blue-200'
            }`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <img
              src="/eci-centauri-logo.png"
              alt="ECI-Centauri NASA Space Apps"
              className="w-4 h-4 sm:w-5 sm:h-5 object-contain"
            />
            <span className={`text-xs sm:text-sm font-medium ${isDark ? 'text-blue-400' : 'text-blue-700'}`}>
              {t.hero.badge}
            </span>
          </motion.div>

          {/* Secondary Badge - Accenture */}
          <motion.div
            className={`inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-6 sm:mb-8 ml-2 ${
              isDark
                ? 'bg-gray-800/50 border border-gray-700'
                : 'bg-white border border-gray-200 shadow-sm'
            }`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            {/* Accenture Logo */}
            <img
              src="https://media.licdn.com/dms/image/v2/D4D0BAQEPzzIQRIaKqg/company-logo_200_200/B4DZfGFcexGYAU-/0/1751375006033/accenture_colombia_logo?e=2147483647&v=beta&t=f1M_RXCKmhdzytEeR1e_kmAcga98-ulmXHOw9Bn5V8A"
              alt="Accenture"
              className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
            />
            <span className={`text-xs sm:text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              Accenture
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 sm:mb-6 leading-tight tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className={`block bg-clip-text text-transparent pb-1 sm:pb-2 ${
              isDark
                ? 'bg-gradient-to-r from-white via-blue-100 to-white'
                : 'bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900'
            }`}>
              ANDERSSON DAVID
            </span>
            <span className="block bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500 bg-clip-text text-transparent animate-gradient">
              SÁNCHEZ MÉNDEZ
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className={`text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 max-w-2xl mx-auto px-2 ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {t.hero.subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <a
              href={getCvPath(isEnglish)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 transform hover:scale-105 glow"
            >
              <Download className="w-4 h-4 sm:w-5 sm:h-5" />
              {t.hero.viewCV}
              <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>

            <a
              href={ATS_CV_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 border rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 hover:bg-purple-500/10 ${
                isDark
                  ? 'border-gray-700 hover:border-purple-500'
                  : 'border-gray-300 hover:border-purple-500 text-gray-700'
              }`}
            >
              <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
              {t.hero.viewAtsCV}
            </a>

            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className={`flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 border rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 hover:bg-blue-500/10 ${
                isDark
                  ? 'border-gray-700 hover:border-blue-500'
                  : 'border-gray-300 hover:border-blue-500 text-gray-700'
              }`}
            >
              {t.hero.viewProjects}
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex justify-center gap-4 sm:gap-6 mt-8 sm:mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <a
              href="https://github.com/AnderssonProgramming"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2.5 sm:p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                isDark
                  ? 'bg-gray-800/50 hover:bg-gray-700'
                  : 'bg-white shadow-md hover:bg-gray-100'
              }`}
              aria-label="GitHub"
            >
              <Github className={`w-5 h-5 sm:w-6 sm:h-6 ${isDark ? '' : 'text-gray-700'}`} />
            </a>
            <a
              href="https://www.linkedin.com/in/anderssonsm"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2.5 sm:p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                isDark
                  ? 'bg-gray-800/50 hover:bg-blue-600'
                  : 'bg-white shadow-md hover:bg-blue-600 hover:text-white'
              }`}
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
            <a
              href="mailto:anderssondavidsanchez@gmail.com"
              className={`p-2.5 sm:p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                isDark
                  ? 'bg-gray-800/50 hover:bg-gray-700'
                  : 'bg-white shadow-md hover:bg-gray-100'
              }`}
              aria-label="Email"
            >
              <Mail className={`w-5 h-5 sm:w-6 sm:h-6 ${isDark ? '' : 'text-gray-700'}`} />
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className={`w-6 h-6 sm:w-8 sm:h-8 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
