import { useState } from 'react';
import profile from '../../content/profile.json';
import { motion } from 'framer-motion';
import { Download, Mail, Check, FileText } from 'lucide-react';
import { copy, CV_PATH, ATS_CV_PATH } from '../../content/copy';
import { useTheme } from '../../contexts/ThemeContext';

const CTA = () => {
  const { isDark } = useTheme();
  const t = copy;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.person.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden">
      <div className={`absolute inset-0 ${isDark ? 'bg-gradient-to-r from-orange-600/10 to-orange-500/10' : 'bg-gradient-to-r from-orange-100 to-orange-100'}`}></div>
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
            {t.cta.title}
          </h2>
          <p className={`text-base sm:text-lg mb-6 sm:mb-8 px-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {t.cta.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
            <a
              href={CV_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 ${
                isDark
                  ? 'bg-gray-100 text-gray-950 hover:bg-white'
                  : 'bg-orange-500 text-ink hover:bg-orange-400'
              }`}
            >
              <Download className="w-4 h-4 sm:w-5 sm:h-5" />
              {t.cta.downloadCV}
            </a>

            <a
              href={ATS_CV_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 ${
                isDark
                  ? 'border-gray-600 hover:border-gray-100 text-gray-100 hover:bg-gray-800'
                  : 'border-gray-400 hover:border-orange-600 text-gray-700 hover:text-orange-700 hover:bg-orange-50'
              }`}
            >
              <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
              {t.cta.downloadAtsCV}
            </a>

            <button
              onClick={handleCopyEmail}
              className={`flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border rounded-xl font-semibold text-sm sm:text-base transition-all duration-300 ${
                isDark
                  ? 'border-gray-600 hover:border-gray-100 text-gray-100 hover:bg-gray-800'
                  : 'border-gray-400 hover:border-orange-600 text-gray-700 hover:text-orange-700 hover:bg-orange-50'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 sm:w-5 sm:h-5" />
                  {t.cta.copiedEmail}
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                  {t.cta.contact}
                </>
              )}
            </button>
          </div>

          <div className={`mt-8 sm:mt-10 pt-8 sm:pt-10 border-t ${isDark ? 'border-gray-700' : 'border-gray-300'}`}>
            <p className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {t.cta.contactDirectly}{' '}
              <a
                href={`mailto:${profile.person.email}`}
                className={`font-semibold ${isDark ? 'text-orange-400 hover:text-orange-300' : 'text-orange-700 hover:text-orange-800'}`}
              >
                {profile.person.email}
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
