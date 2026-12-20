import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Menu, X } from 'lucide-react';
import { useCopy } from '../i18n';
import { useSectionNav } from '../hooks/useSectionNav';
import ThemeToggle from './ThemeToggle';
import LanguageSwitch from './LanguageSwitch';
import CvMenu from './CvMenu';
import { openCommandPalette } from './CommandPalette';

const SECTIONS = ['about', 'experience', 'projects', 'coursework', 'certifications', 'contact'] as const;
type Section = (typeof SECTIONS)[number];

/** Which home-page section is under the navbar right now (scroll-spy). */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<Section | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const els = SECTIONS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id as Section);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return enabled ? active : null;
}

const Navbar = () => {
  const t = useCopy();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const goToSection = useSectionNav();
  const active = useActiveSection(pathname === '/');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const linkClass = (id: Section) =>
    `relative text-sm font-medium transition-colors hover:text-orange-700 dark:hover:text-orange-400 ${
      active === id ? 'text-orange-700 dark:text-orange-400' : 'text-gray-700 dark:text-gray-300'
    }`;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-gray-200 bg-white/80 backdrop-blur-xl dark:border-gray-800 dark:bg-gray-950/80'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a href="#main" className="skip-link">
        {t.nav.skipToContent}
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <nav aria-label={t.nav.sections} className="container mx-auto flex h-16 items-center justify-between gap-3 px-4 sm:h-20 sm:px-6">
        <Link to="/" className="site-logo flex items-center gap-2 transition-opacity hover:opacity-80">
          <img src="/profile-logo.jfif" alt="Andersson" width={40} height={40} className="h-8 w-8 rounded-lg border-2 border-orange-500 object-cover sm:h-10 sm:w-10 sm:rounded-xl" />
          <span className="hidden text-lg font-bold sm:block sm:text-xl">
            <span className="text-gray-900 dark:text-gray-100">Andersson</span>
            <span className="text-orange-700 dark:text-orange-400">.dev</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-6 xl:gap-8 lg:flex">
          {SECTIONS.map((id) => (
            <li key={id}>
              <button type="button" onClick={() => goToSection(id)} aria-current={active === id ? 'location' : undefined} className={linkClass(id)}>
                {t.nav[id]}
                {active === id && <motion.span layoutId="nav-dot" className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-orange-500" />}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitch className="hidden sm:inline-flex" />
          <ThemeToggle />
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label={t.palette.open}
            title={`${t.palette.open} (Ctrl/⌘ K)`}
            className="hidden items-center gap-1 rounded-lg border border-gray-300 bg-white/80 px-2 py-2 text-gray-700 transition-colors hover:border-orange-400 dark:border-gray-700 dark:bg-gray-900/60 dark:text-gray-300 md:inline-flex"
          >
            <Command className="h-4 w-4" aria-hidden="true" />
            <span className="font-mono text-[11px]">K</span>
          </button>
          <CvMenu />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="rounded-lg p-2 text-gray-700 dark:text-gray-300 lg:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-gray-200 dark:border-gray-800 lg:hidden"
          >
            <ul className="container mx-auto flex flex-col px-4 py-3 sm:px-6">
              {SECTIONS.map((id, i) => (
                <motion.li key={id} initial={{ x: -16, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.04 * i }}>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      goToSection(id);
                    }}
                    className={`w-full py-3 text-left text-lg ${linkClass(id)}`}
                  >
                    {t.nav[id]}
                  </button>
                </motion.li>
              ))}
              <li className="flex items-center justify-between border-t border-gray-200 py-4 dark:border-gray-800 sm:hidden">
                <span className="text-sm text-gray-600 dark:text-gray-400">{t.language.label}</span>
                <LanguageSwitch />
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
