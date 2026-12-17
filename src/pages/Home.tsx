import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Experience from '../components/sections/Experience';
import Coursework from '../components/sections/Coursework';
import TechStack from '../components/TechStack';
import Projects from '../components/sections/Projects';
import Certifications from '../components/sections/Certifications';
import CTA from '../components/sections/CTA';
import { useTheme } from '../contexts/ThemeContext';

const Home = () => {
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen overflow-x-hidden transition-colors duration-300 ${
      isDark ? 'bg-gray-950 text-gray-100' : 'bg-gray-50 text-gray-900'
    }`}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Coursework />
        <TechStack />
        <Projects />
        <Certifications />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
