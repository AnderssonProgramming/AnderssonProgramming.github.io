import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteLayout from '../components/SiteLayout';

const NotFound = () => {
  useEffect(() => {
    document.title = 'Page not found · Andersson Sánchez';
  }, []);

  return (
    <SiteLayout>
      <div className="container mx-auto px-4 sm:px-6 min-h-[70vh] flex flex-col items-center justify-center text-center pt-24">
        <p className="font-mono text-xs uppercase tracking-widest text-orange-700 dark:text-orange-400">404</p>
        <h1 className="mt-3 font-display font-normal uppercase text-5xl sm:text-7xl">Out of bounds</h1>
        <p className="mt-4 max-w-md text-gray-700 dark:text-gray-300">This page doesn't exist, or it moved.</p>
        <Link to="/" className="mt-8 rounded-xl bg-orange-500 hover:bg-orange-400 px-5 py-3 font-semibold text-ink transition-colors">
          Back to the portfolio
        </Link>
      </div>
    </SiteLayout>
  );
};

export default NotFound;
