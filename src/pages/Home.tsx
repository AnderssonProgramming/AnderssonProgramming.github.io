import SiteLayout from '../components/SiteLayout';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Experience from '../components/sections/Experience';
import Coursework from '../components/sections/Coursework';
import TechStack from '../components/TechStack';
import Projects from '../components/sections/Projects';
import Certifications from '../components/sections/Certifications';
import { useEffect } from 'react';
import { useCopy } from '../i18n';
import { useScrollToRequestedSection } from '../hooks/useSectionNav';


const Home = () => {
  useScrollToRequestedSection();
  const t = useCopy();
  useEffect(() => {
    document.title = t.meta.homeTitle;
  }, [t]);

  return (
    <SiteLayout>
      <Hero />
      <About />
      <Experience />
      <TechStack />
      <Projects />
      <Coursework />
      <Certifications />
    </SiteLayout>
  );
};

export default Home;
