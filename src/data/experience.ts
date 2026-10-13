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
    title: { en: 'Custom Software Engineering Associate — QA Support', es: 'Custom Software Engineering Associate — Soporte QA' },
    company: 'Accenture Colombia · BBVA Project',
    position: { en: 'Quality Assurance · BPM Process Testing', es: 'Aseguramiento de Calidad · Pruebas de Procesos BPM' },
    startDate: 'Jul 2026',
    endDate: null,
    description: {
      en: 'Quality assurance for multiple business processes on the BBVA project, using CAP and Bonita for process administration and BPM workflow management across Community and Enterprise environments. I analyze, design, and execute test cases across the end-to-end transactional flow to validate process quality and system behavior.',
      es: 'Aseguramiento de calidad para múltiples procesos de negocio en el proyecto BBVA, usando CAP y Bonita para administración de procesos y gestión de flujos BPM en entornos Community y Enterprise. Analizo, diseño y ejecuto casos de prueba a lo largo del flujo transaccional de extremo a extremo para validar la calidad de los procesos y el comportamiento del sistema.'
    },
    isCurrent: true,
    icon: '🚀'
  },
  {
    id: 'research-assistant',
    title: { en: 'Research Assistant – Software Engineering', es: 'Asistente de Investigación – Ingeniería de Software' },
    company: 'Escuela Colombiana de Ingeniería Julio Garavito',
    position: { en: 'Software Engineering Foundations Area', es: 'Área de Fundamentos de Ingeniería de Software' },
    startDate: 'Oct 2026',
    endDate: null,
    description: {
      en: 'Continuing my Teaching Assistant work with a stronger focus on research: reviewing literature, designing and running experiments, and documenting findings in software engineering. I still contribute to Data Models and Services (MYSD) and Object-Oriented Development (DOPO), bringing evidence-based tools and methodologies from current research and industry practice into student projects.',
      es: 'Continúo mi trabajo como Asistente de Docencia con un mayor enfoque en investigación: revisión de literatura, diseño y ejecución de experimentos y documentación de hallazgos en ingeniería de software. Sigo contribuyendo a Modelos y Servicios de Datos (MYSD) y Desarrollo Orientado por Objetos (DOPO), llevando herramientas y metodologías basadas en evidencia de la investigación actual y la práctica industrial a los proyectos de los estudiantes.'
    },
    isCurrent: true,
    icon: '🔬'
  },
  {
    id: 'monitor-fundamentals',
    title: { en: 'Academic Monitor – Software Engineering Fundamentals', es: 'Monitor Académico – Fundamentos de Ingeniería de Software' },
    company: 'Escuela Colombiana de Ingeniería Julio Garavito',
    position: { en: 'Teaching Assistant · MYSD & DOPO', es: 'Asistente de Docencia · MYSD y DOPO' },
    startDate: 'Feb 2026',
    endDate: 'Sep 2026',
    description: {
      en: 'Led the definition of tools, methodologies, technologies, and industry best practices used in student projects for Data Models and Services (MYSD) and Object-Oriented Development (DOPO), aligning academic work with real-world software engineering standards. Supported data modeling and SQL-based solutions in MYSD and object-oriented design with Java in DOPO, promoting clean architecture and maintainable code.',
      es: 'Lideré la definición de herramientas, metodologías, tecnologías y mejores prácticas de la industria usadas en los proyectos de Modelos y Servicios de Datos (MYSD) y Desarrollo Orientado por Objetos (DOPO), alineando el trabajo académico con estándares reales de ingeniería de software. Apoyé el modelado de datos y soluciones SQL en MYSD y el diseño orientado a objetos con Java en DOPO, promoviendo arquitectura limpia y código mantenible.'
    },
    isCurrent: false,
    icon: '📚'
  },
  {
    id: 'monitor-oop',
    title: { en: 'Academic Monitor – Object-Oriented Programming', es: 'Monitor Académico – Programación Orientada a Objetos' },
    company: 'Escuela Colombiana de Ingeniería Julio Garavito',
    position: { en: 'Teaching Assistant', es: 'Asistente de Docencia' },
    startDate: 'Aug 2025',
    endDate: 'Dec 2025',
    description: {
      en: 'Supported students in applying core OOP principles in Java (encapsulation, inheritance, polymorphism, and abstraction), guiding the implementation of object-oriented solutions and promoting good coding practices, design principles, and SOLID.',
      es: 'Apoyé a estudiantes en la aplicación de principios fundamentales de POO en Java (encapsulamiento, herencia, polimorfismo y abstracción), guiando la implementación de soluciones orientadas a objetos y promoviendo buenas prácticas de código, principios de diseño y SOLID.'
    },
    isCurrent: false,
    icon: '☕'
  },
  {
    id: 'nasa-finalist',
    title: { en: 'NASA Space Apps Challenge 2025 – Global Finalist', es: 'NASA Space Apps Challenge 2025 – Finalista Global' },
    company: 'NASA International Space Apps Challenge',
    position: { en: 'Software Engineer · Team ECI Centauri', es: 'Ingeniero de Software · Equipo ECI Centauri' },
    startDate: 'Sep 2025',
    endDate: 'Oct 2025',
    description: {
      en: 'Global Finalist, top 45 of 18,000+ teams worldwide, in the advanced-difficulty challenge "A World Away: Hunting for Exoplanets with AI". I engineered the React + TypeScript interface with Three.js 3D models and real-time light-curve visualization, built the FastAPI backend serving CNN predictions trained on Kepler and TESS data, and set up Azure deployment with CI/CD pipelines for the global judging committee.',
      es: 'Finalista Global, top 45 de más de 18.000 equipos en el mundo, en el reto de dificultad avanzada "A World Away: Hunting for Exoplanets with AI". Construí la interfaz en React + TypeScript con modelos 3D en Three.js y visualización de curvas de luz en tiempo real, el backend FastAPI que sirve predicciones de una CNN entrenada con datos de Kepler y TESS, y el despliegue en Azure con pipelines CI/CD para el comité evaluador global.'
    },
    isCurrent: false,
    isMilestone: true,
    icon: '🌍'
  },
  {
    id: 'monitor-databases',
    title: { en: 'Academic Monitor – Data Models and Databases', es: 'Monitor Académico – Modelos de Datos y Bases de Datos' },
    company: 'Escuela Colombiana de Ingeniería Julio Garavito',
    position: { en: 'Teaching Assistant', es: 'Asistente de Docencia' },
    startDate: 'Feb 2025',
    endDate: 'Jun 2025',
    description: {
      en: 'Guided students in relational database design, data modeling, and SQL development using Oracle SQL Developer, reinforcing fundamental database concepts.',
      es: 'Guié a estudiantes en diseño de bases de datos relacionales, modelado de datos y desarrollo SQL con Oracle SQL Developer, reforzando conceptos fundamentales de bases de datos.'
    },
    isCurrent: false,
    icon: '🗄️'
  },
  {
    id: 'acofi-member',
    title: { en: 'ACOFI University Committee Member', es: 'Miembro del Comité Universitario ACOFI' },
    company: 'Asociación Colombiana de Facultades de Ingeniería',
    position: { en: 'Committee Member', es: 'Miembro del Comité' },
    startDate: 'Jan 2025',
    endDate: null,
    description: {
      en: 'Active member of Colombia\'s engineering faculty association, contributing to engineering education initiatives. Co-authored and presented a paper and poster at WEEF 2026 (IFEES & GEDC) in Cartagena.',
      es: 'Miembro activo de la asociación de facultades de ingeniería de Colombia, contribuyendo a iniciativas de educación en ingeniería. Coautor y presentador de un artículo y póster en WEEF 2026 (IFEES & GEDC) en Cartagena.'
    },
    isCurrent: true,
    icon: '🏛️'
  }
];
