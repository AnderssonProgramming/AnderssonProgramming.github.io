import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Home from './pages/Home';
import CaseStudy from './pages/CaseStudy';
import NotFound from './pages/NotFound';
import { ScrollTrigger, startSmoothScroll, stopSmoothScroll } from './lib/motion';

/** New page, new scroll position, unless the home page was asked to jump to a section. */
function ScrollToTop() {
  const { pathname, state } = useLocation();
  useEffect(() => {
    if (!(state as { section?: string } | null)?.section) window.scrollTo(0, 0);
    // new page, new layout: let every scroll-linked animation re-measure
    requestAnimationFrame(() => ScrollTrigger.refresh());
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only on page changes
  }, [pathname]);
  return null;
}

/** Lenis smooth scrolling for the whole app (skipped for reduced motion). */
function SmoothScroll() {
  useEffect(() => {
    startSmoothScroll();
    return stopSmoothScroll;
  }, []);
  return null;
}

function App() {
  return (
    // "user": respect the OS reduced-motion setting (transform animations become instant)
    <MotionConfig reducedMotion="user">
      {/* Real paths, not #/: each case study is also emitted as its own HTML file at build time */}
      <BrowserRouter>
        <ScrollToTop />
        <SmoothScroll />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:id" element={<CaseStudy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
