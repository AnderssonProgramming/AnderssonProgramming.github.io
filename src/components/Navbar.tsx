import { useState, useEffect } from 'react';
import profile from '../content/profile.json';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Github, Linkedin } from 'lucide-react';
import { copy, CV_PATH, ATS_CV_PATH } from '../content/copy';
import { useTheme } from '../contexts/ThemeContext';
import ThemeToggle from './ThemeToggle';
import { useSectionNav } from '../hooks/useSectionNav';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isDark } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: copy.nav.home, href: '/', isScroll: false, isExternal: false },
    { name: copy.nav.about, href: 'about', isScroll: true, isExternal: false },
    { name: copy.nav.experience, href: 'experience', isScroll: true, isExternal: false },
    { name: copy.nav.coursework, href: 'coursework', isScroll: true, isExternal: false },
    { name: copy.nav.projects, href: 'projects', isScroll: true, isExternal: false },
    { name: copy.nav.certifications, href: 'certifications', isScroll: true, isExternal: false },
    { name: 'CV', href: CV_PATH, isScroll: false, isExternal: true },
  ];

  // The desktop bar is already full; the ATS CV is reachable there from Hero, CTA and Footer
  const mobileNavLinks = [...navLinks, { name: copy.nav.atsCV, href: ATS_CV_PATH, isScroll: false, isExternal: true }];

  const handleNavClick = useSectionNav();

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? isDark 
            ? 'bg-gray-950/90 backdrop-blur-xl border-b border-gray-800' 
            : 'bg-white/90 backdrop-blur-xl border-b border-gray-200 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="site-logo flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img
              src="/profile-logo.jfif"
              alt="Andersson Logo"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl object-cover border-2 border-orange-500"
            />
            <span className="font-bold text-lg sm:text-xl hidden sm:block">
              <span className={isDark ? 'text-gray-100' : 'text-gray-900'}>Andersson</span>
              <span className="text-orange-700 dark:text-orange-400">.dev</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              link.isScroll ? (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className={`text-sm font-medium transition-colors hover:text-orange-700 dark:hover:text-orange-400 ${
                    isDark ? 'text-gray-300' : 'text-gray-600'
                  }`}
                >
                  {link.name}
                </button>
              ) : link.isExternal ? (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-sm font-medium transition-colors hover:text-orange-700 dark:hover:text-orange-400 ${
                    isDark ? 'text-gray-300' : 'text-gray-600'
                  }`}
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-sm font-medium transition-colors hover:text-orange-700 dark:hover:text-orange-400 ${
                    location.pathname === link.href 
                      ? 'text-orange-700 dark:text-orange-400'
                      : isDark ? 'text-gray-300' : 'text-gray-600'
                  }`}
                >
                  {link.name}
                </Link>
              )
            ))}
          </div>

          {/* Social Links & Controls */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 transition-colors ${
                isDark ? 'text-gray-400 hover:text-gray-100' : 'text-gray-500 hover:text-gray-900'
              }`}
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 transition-colors ${
                isDark ? 'text-gray-400 hover:text-orange-400' : 'text-gray-500 hover:text-orange-700'
              }`}
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={CV_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-orange-500 hover:bg-orange-400 text-ink rounded-lg text-sm font-medium transition-colors"
            >
              {copy.nav.viewCV}
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`md:hidden py-4 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}
          >
            <div className="flex flex-col gap-4">
              {mobileNavLinks.map((link) =>
                link.isScroll ? (
                  <button
                    key={link.name}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      handleNavClick(link.href);
                    }}
                    className={`transition-colors py-2 text-left hover:text-orange-700 dark:hover:text-orange-400 ${
                      isDark ? 'text-gray-300' : 'text-gray-600'
                    }`}
                  >
                    {link.name}
                  </button>
                ) : link.isExternal ? (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`transition-colors py-2 hover:text-orange-700 dark:hover:text-orange-400 ${
                      isDark ? 'text-gray-300' : 'text-gray-600'
                    }`}
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`transition-colors py-2 hover:text-orange-700 dark:hover:text-orange-400 ${
                      isDark ? 'text-gray-300' : 'text-gray-600'
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              )}
              <div className={`flex gap-4 pt-4 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 transition-colors ${
                    isDark ? 'text-gray-400 hover:text-gray-100' : 'text-gray-500 hover:text-gray-900'
                  }`}
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 transition-colors ${
                    isDark ? 'text-gray-400 hover:text-orange-400' : 'text-gray-500 hover:text-orange-700'
                  }`}
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
