import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

type Language = 'es' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  isEnglish: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'es';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const isEnglish = language === 'en';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, isEnglish }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const en = {
  // Navbar
  nav: {
    home: 'Home',
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    certifications: 'Certifications',
    contact: 'Contact',
    cv: 'CV',
    viewCV: 'View CV',
  },

  // Hero
  hero: {
    badge: 'NASA Space Apps Global Finalist',
    accentureBadge: 'Custom Software Engineer at Accenture',
    subtitle: 'Full-Stack Developer & Systems Engineering Student',
    viewCV: 'View Professional CV',
    viewProjects: 'View Projects',
  },

  // About
  about: {
    titlePrefix: 'About',
    titleSuffix: 'Me',
    bio: 'Bilingual Systems Engineering student and NASA Space Apps Challenge Global Finalist. Custom Software Engineer at Accenture, transforming technical foundations into innovative, scalable solutions.',
    stats: [
      { label: 'Public Repos', value: '67' },
      { label: 'GitHub Followers', value: '300+' },
      { label: 'Global Finalist', value: 'NASA' },
      { label: 'Education', value: '2027' },
    ],
    education: {
      title: 'Systems Engineering',
      school: 'Escuela Colombiana de Ingeniería Julio Garavito',
      graduation: '2027',
    },
    languages: {
      title: 'English',
      level: 'C1 Advanced',
    },
  },

  // Experience
  experience: {
    titlePrefix: 'Professional',
    titleSuffix: 'Journey',
    current: 'Current',
    milestone: 'Milestone',
  },

  // Skills on Home page
  skills: {
    items: [
      { name: 'Full-Stack Development', description: 'Java, Spring Boot, React, TypeScript' },
      { name: 'Machine Learning', description: 'CNN, TensorFlow, Data Science' },
      { name: 'Databases', description: 'PostgreSQL, MongoDB, Oracle' },
      { name: 'DevOps & Security', description: 'CI/CD, Docker, Cybersecurity' },
    ],
  },

  // Projects
  projects: {
    titlePrefix: 'Featured',
    titleSuffix: 'Projects',
    subtitle: 'A curated selection spanning AI/ML, Cloud Architecture, Security, Full-Stack Systems, and Game Development.',
    viewAll: 'View all my projects on GitHub',
    filters: {
      all: 'All Projects',
      featured: 'Featured',
      'ai-ml': 'AI & ML',
      'cloud-architecture': 'Cloud & Architecture',
      security: 'Security',
      fullstack: 'Full-Stack',
      game: 'Game Dev',
    },
  },

  // Certifications
  certifications: {
    titlePrefix: 'Professional',
    titleSuffix: 'Certifications',
    subtitle: 'Continuous learning in cloud, architecture, databases, and data science.',
  },

  // CTA Section
  cta: {
    title: 'Ready to collaborate?',
    subtitle: 'I\'m open to new opportunities and challenging projects. Download my CV or contact me directly.',
    downloadCV: 'Download CV',
    contact: 'Contact Me',
    copiedEmail: 'Email copied to clipboard!',
  },

  // Tech Stack
  techstack: {
    title: 'Technologies I master',
  },

  // Footer
  footer: {
    description: 'Custom Software Engineer at Accenture. NASA Space Apps Global Finalist. Building scalable solutions.',
    quickLinks: 'Quick Links',
    contact: 'Contact',
    professionalCV: 'Professional CV',
    rights: 'All rights reserved.',
    madeWith: 'Made with',
  },
};

export const es = {
  // Navbar
  nav: {
    home: 'Inicio',
    about: 'Sobre Mí',
    experience: 'Experiencia',
    projects: 'Proyectos',
    certifications: 'Certificaciones',
    contact: 'Contacto',
    cv: 'CV',
    viewCV: 'Ver CV',
  },

  // Hero
  hero: {
    badge: 'Finalista Global NASA Space Apps',
    accentureBadge: 'Ingeniero de Software Personalizado en Accenture',
    subtitle: 'Desarrollador Full-Stack y Estudiante de Ingeniería de Sistemas',
    viewCV: 'Ver CV Profesional',
    viewProjects: 'Ver Proyectos',
  },

  // About
  about: {
    titlePrefix: 'Sobre',
    titleSuffix: 'Mí',
    bio: 'Estudiante bilingüe de Ingeniería de Sistemas y Finalista Global del NASA Space Apps Challenge. Ingeniero de Software Personalizado en Accenture, transformando fundamentos técnicos sólidos en soluciones innovadoras y escalables.',
    stats: [
      { label: 'Repositorios Públicos', value: '67' },
      { label: 'Seguidores GitHub', value: '300+' },
      { label: 'Finalista Global', value: 'NASA' },
      { label: 'Educación', value: '2027' },
    ],
    education: {
      title: 'Ingeniería de Sistemas',
      school: 'Escuela Colombiana de Ingeniería Julio Garavito',
      graduation: '2027',
    },
    languages: {
      title: 'Inglés',
      level: 'C1 Avanzado',
    },
  },

  // Experience
  experience: {
    titlePrefix: 'Trayectoria',
    titleSuffix: 'Profesional',
    current: 'Actual',
    milestone: 'Hito',
  },

  // Skills
  skills: {
    items: [
      { name: 'Desarrollo Full-Stack', description: 'Java, Spring Boot, React, TypeScript' },
      { name: 'Machine Learning', description: 'CNN, TensorFlow, Ciencia de Datos' },
      { name: 'Bases de Datos', description: 'PostgreSQL, MongoDB, Oracle' },
      { name: 'DevOps & Seguridad', description: 'CI/CD, Docker, Ciberseguridad' },
    ],
  },

  // Projects
  projects: {
    titlePrefix: 'Proyectos',
    titleSuffix: 'Destacados',
    subtitle: 'Una selección curada que abarca IA/ML, Arquitectura en la Nube, Seguridad, Sistemas Full-Stack y Desarrollo de Juegos.',
    viewAll: 'Ver todos mis proyectos en GitHub',
    filters: {
      all: 'Todos los Proyectos',
      featured: 'Destacados',
      'ai-ml': 'IA & ML',
      'cloud-architecture': 'Nube & Arquitectura',
      security: 'Seguridad',
      fullstack: 'Full-Stack',
      game: 'Dev Juegos',
    },
  },

  // Certifications
  certifications: {
    titlePrefix: 'Certificaciones',
    titleSuffix: 'Profesionales',
    subtitle: 'Aprendizaje continuo en nube, arquitectura, bases de datos y ciencia de datos.',
  },

  // CTA Section
  cta: {
    title: '¿Listo para colaborar?',
    subtitle: 'Estoy abierto a nuevas oportunidades y proyectos desafiantes. Descarga mi CV o contáctame directamente.',
    downloadCV: 'Descargar CV',
    contact: 'Contactarme',
    copiedEmail: '¡Email copiado al portapapeles!',
  },

  // Tech Stack
  techstack: {
    title: 'Tecnologías que domino',
  },

  // Footer
  footer: {
    description: 'Ingeniero de Software Personalizado en Accenture. Finalista Global NASA Space Apps. Construyendo soluciones escalables.',
    quickLinks: 'Enlaces Rápidos',
    contact: 'Contacto',
    professionalCV: 'CV Profesional',
    rights: 'Todos los derechos reservados.',
    madeWith: 'Hecho con',
  },
};
