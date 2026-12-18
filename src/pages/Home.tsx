import SiteLayout from '../components/SiteLayout';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Experience from '../components/sections/Experience';
import Coursework from '../components/sections/Coursework';
import TechStack from '../components/TechStack';
import Projects from '../components/sections/Projects';
import Certifications from '../components/sections/Certifications';
import CTA from '../components/sections/CTA';
import { useEffect } from 'react';
import { useScrollToRequestedSection } from '../hooks/useSectionNav';

// Same as index.html; restored when coming back from a case study
const HOME_TITLE = 'Andersson Sánchez | QA Engineer at Accenture · Software Engineering Researcher';

const Home = () => {
  useScrollToRequestedSection();
  useEffect(() => {
    document.title = HOME_TITLE;
  }, []);

  return (
    <SiteLayout>
      <Hero />
      <About />
      <Experience />
      <Coursework />
      <TechStack />
      <Projects />
      <Certifications />
      <CTA />
    </SiteLayout>
  );
};

export default Home;
