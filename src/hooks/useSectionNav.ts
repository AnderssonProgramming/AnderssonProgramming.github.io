import { useCallback, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { scrollToElement } from '../lib/motion';

interface SectionState {
  section?: string;
}

/**
 * Jump to a home-page section from anywhere: scrolls on the home page, otherwise
 * navigates home first and lets useScrollToRequestedSection finish the job.
 */
export function useSectionNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  return useCallback(
    (id: string) => {
      if (pathname === '/') scrollToElement(document.getElementById(id));
      else navigate('/', { state: { section: id } satisfies SectionState });
    },
    [pathname, navigate],
  );
}

/** On the home page: scroll to the section another page asked for, once it has rendered. */
export function useScrollToRequestedSection() {
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const section = (location.state as SectionState | null)?.section;
    if (!section) return;
    const frame = requestAnimationFrame(() => {
      scrollToElement(document.getElementById(section), true);
      // forget the request, so reloading or going back doesn't jump again
      navigate(location.pathname, { replace: true, state: null });
    });
    return () => cancelAnimationFrame(frame);
  }, [location, navigate]);
}
