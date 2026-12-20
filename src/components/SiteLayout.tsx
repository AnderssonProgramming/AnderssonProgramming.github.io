import type { ReactNode } from 'react';
import Navbar from './Navbar';
import ContactFooter from './ContactFooter';
import AskCv from './AskCv';
import CommandPalette from './CommandPalette';

/**
 * Page chrome shared by every route: navbar, <main> landmark, the contact footer and the
 * command menu. overflow-x: clip (not hidden) contains wide animations without creating a
 * scroll container, so sticky elements and ScrollTrigger pins keep working.
 */
const SiteLayout = ({ children }: { children: ReactNode }) => (
  <div className="grain min-h-screen overflow-x-clip bg-gray-50 text-gray-900 transition-colors duration-300 dark:bg-gray-950 dark:text-gray-100">
    <Navbar />
    <main id="main" tabIndex={-1} className="outline-none">
      {children}
    </main>
    <ContactFooter />
    <AskCv />
    <CommandPalette />
  </div>
);

export default SiteLayout;
