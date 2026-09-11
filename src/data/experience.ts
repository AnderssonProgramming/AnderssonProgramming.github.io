export interface ExperienceEntry {
  id: string;
  title: { en: string; es: string };
  company: string;
  position: { en: string; es: string };
  startDate: string;
  endDate: string | null;
  description: { en: string; es: string };
  isCurrent: boolean;
  isMilestone?: boolean;
  icon?: string;
}

export const experience: ExperienceEntry[] = [
  {
    id: 'accenture',
    title: { en: 'Custom Software Engineer — QA Support', es: 'Ingeniero de Software Personalizado — Soporte QA' },
    company: 'Accenture',
    position: { en: 'Quality Assurance & Test Automation', es: 'Aseguramiento de Calidad y Automatización de Pruebas' },
    startDate: 'Jul 2026',
    endDate: null,
    description: {
      en: 'Providing QA support at a leading global consulting firm: test planning, functional and regression testing, defect triage, and test automation, applying enterprise architecture and full-stack expertise to strengthen software quality across the delivery lifecycle.',
      es: 'Brindando soporte de QA en una firma de consultoría global líder: planeación de pruebas, testing funcional y de regresión, triage de defectos y automatización de pruebas, aplicando experiencia en arquitectura empresarial y full-stack para fortalecer la calidad del software en todo el ciclo de entrega.'
    },
    isCurrent: true,
    icon: '🚀'
  },
  {
    id: 'monitor-fundamentals',
    title: { en: 'Academic Monitor – Software Engineering Fundamentals', es: 'Monitor Académico – Fundamentos de Ingeniería de Software' },
    company: 'Escuela Colombiana de Ingeniería Julio Garavito',
    position: { en: 'Teaching Assistant', es: 'Asistente de Enseñanza' },
    startDate: 'Feb 2026',
    endDate: null,
    description: {
      en: 'Providing academic support in Data Models, Services, and Object-Oriented Development applied to industry standards and best practices.',
      es: 'Brindando apoyo académico en Modelos de Datos, Servicios y Desarrollo Orientado a Objetos aplicados a estándares y mejores prácticas de la industria.'
    },
    isCurrent: true,
    icon: '📚'
  },
  {
    id: 'monitor-oop',
    title: { en: 'Academic Monitor – Object-Oriented Programming', es: 'Monitor Académico – Programación Orientada a Objetos' },
    company: 'Escuela Colombiana de Ingeniería Julio Garavito',
    position: { en: 'Teaching Assistant', es: 'Asistente de Enseñanza' },
    startDate: 'Aug 2025',
    endDate: 'Dec 2025',
    description: {
      en: 'Taught Java OOP fundamentals to students, covering classes, interfaces, design patterns, and SOLID principles.',
      es: 'Enseñé fundamentos de POO en Java a estudiantes, cubriendo clases, interfaces, patrones de diseño y principios SOLID.'
    },
    isCurrent: false,
    icon: '☕'
  },
  {
    id: 'monitor-databases',
    title: { en: 'Academic Monitor – Data Models and Databases', es: 'Monitor Académico – Modelos de Datos y Bases de Datos' },
    company: 'Escuela Colombiana de Ingeniería Julio Garavito',
    position: { en: 'Teaching Assistant', es: 'Asistente de Enseñanza' },
    startDate: 'Feb 2025',
    endDate: 'Jun 2025',
    description: {
      en: 'Assisted students with Oracle SQL Developer, relational database design, and complex data modeling concepts.',
      es: 'Asistí a estudiantes con Oracle SQL Developer, diseño de bases de datos relacionales y conceptos complejos de modelado de datos.'
    },
    isCurrent: false,
    icon: '🗄️'
  },
  {
    id: 'nasa-finalist',
    title: { en: 'NASA Space Apps Challenge 2025 – Global Finalist', es: 'NASA Space Apps Challenge 2025 – Finalista Global' },
    company: 'NASA',
    position: { en: 'AI/ML Engineer, Team Lead', es: 'Ingeniero de IA/ML, Líder del Equipo' },
    startDate: 'Oct 2025',
    endDate: 'Oct 2025',
    description: {
      en: 'Led development of ECI-Centauri, an AI-powered exoplanet detection system with 3D visualization, Claude AI chatbot, and CNN model trained on NASA Kepler data. Selected as one of the top solutions globally.',
      es: 'Dirigí el desarrollo de ECI-Centauri, un sistema de detección de exoplanetas impulsado por IA con visualización 3D, chatbot Claude AI y modelo CNN entrenado con datos de Kepler. Seleccionado como una de las mejores soluciones a nivel mundial.'
    },
    isCurrent: false,
    isMilestone: true,
    icon: '🌍'
  },
  {
    id: 'acofi-member',
    title: { en: 'ACOFI University Committee Member', es: 'Miembro del Comité Universitario ACOFI' },
    company: 'Asociación Colombiana de Facultades de Ingeniería',
    position: { en: 'Committee Member', es: 'Miembro del Comité' },
    startDate: 'Jan 2025',
    endDate: null,
    description: {
      en: 'Active participant in Colombia\'s engineering faculty association, contributing to academic engineering initiatives and professional development.',
      es: 'Participante activo en la asociación de facultades de ingeniería de Colombia, contribuyendo a iniciativas académicas de ingeniería y desarrollo profesional.'
    },
    isCurrent: true,
    icon: '🏛️'
  }
];
