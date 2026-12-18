import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import AskCv from './AskCv';
import { useTheme } from '../contexts/ThemeContext';

/** Page chrome shared by every route: background, navbar, <main> landmark and footer. */
const SiteLayout = ({ children }: { children: ReactNode }) => {
  const { isDark } = useTheme();
  return (
    <div className={`min-h-screen overflow-x-hidden transition-colors duration-300 ${
      isDark ? 'bg-gray-950 text-gray-100' : 'bg-gray-50 text-gray-900'
    }`}>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <AskCv />
    </div>
  );
};

export default SiteLayout;
