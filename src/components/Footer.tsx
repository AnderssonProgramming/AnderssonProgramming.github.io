import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import profile from '../content/profile.json';
import { copy, CV_PATH, ATS_CV_PATH, ATHLETE_SITE_PATH } from '../content/copy';
import { useTheme } from '../contexts/ThemeContext';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { isDark } = useTheme();

  return (
    <footer className={`border-t ${isDark ? 'bg-gray-950 border-gray-800' : 'bg-white border-gray-200'}`}>
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3 sm:mb-4">
              <img
                src="/profile-logo.jfif"
                alt="Andersson Logo"
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl object-cover border-2 border-blue-500"
              />
              <span className="font-bold text-lg sm:text-xl">
                <span className={isDark ? 'text-gray-100' : 'text-gray-900'}>Andersson</span>
                <span className={isDark ? 'text-blue-400' : 'text-blue-600'}>.dev</span>
              </span>
            </div>
            <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
              {copy.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`font-semibold mb-3 sm:mb-4 text-sm sm:text-base ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
              {copy.footer.quickLinks}
            </h3>
            <div className="space-y-2">
              <a href="/" className={`block transition-colors text-xs sm:text-sm ${
                isDark ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
              }`}>
                {copy.nav.home}
              </a>
              <button
                type="button"
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                className={`block transition-colors text-xs sm:text-sm ${
                  isDark ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {copy.nav.about}
              </button>
              <button
                type="button"
                onClick={() => document.getElementById('coursework')?.scrollIntoView({ behavior: 'smooth' })}
                className={`block transition-colors text-xs sm:text-sm ${
                  isDark ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {copy.nav.coursework}
              </button>
              <button
                type="button"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className={`block transition-colors text-xs sm:text-sm ${
                  isDark ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {copy.nav.projects}
              </button>
              <a
                href={CV_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className={`block transition-colors text-xs sm:text-sm ${
                  isDark ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {copy.footer.professionalCV}
              </a>
              <a
                href={ATS_CV_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className={`block transition-colors text-xs sm:text-sm ${
                  isDark ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {copy.footer.atsCV}
              </a>
              <a
                href={ATHLETE_SITE_PATH}
                className={`block pt-2 font-mono uppercase tracking-wider text-[11px] sm:text-xs transition-colors ${
                  isDark ? 'text-orange-400 hover:text-orange-300' : 'text-orange-700 hover:text-orange-800'
                }`}
              >
                {copy.footer.offTheClock}
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className={`font-semibold mb-3 sm:mb-4 text-sm sm:text-base ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
              {copy.footer.contact}
            </h3>
            <div className="space-y-2 sm:space-y-3">
              <a
                href={`mailto:${profile.person.email}`}
                className={`flex items-center gap-2 transition-colors text-xs sm:text-sm ${
                  isDark ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="truncate">{profile.person.email}</span>
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2 transition-colors text-xs sm:text-sm ${
                  isDark ? 'text-gray-400 hover:text-gray-100' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                GitHub
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2 transition-colors text-xs sm:text-sm ${
                  isDark ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`mt-8 sm:mt-12 pt-6 sm:pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 ${
          isDark ? 'border-gray-800' : 'border-gray-200'
        }`}>
          <p className={`text-xs sm:text-sm text-center md:text-left ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
            © {currentYear} Andersson David Sánchez Méndez. {copy.footer.rights}
          </p>
          <p className={`text-xs sm:text-sm flex items-center gap-1 ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
            {copy.footer.madeWith} <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500 fill-current" /> and React
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
