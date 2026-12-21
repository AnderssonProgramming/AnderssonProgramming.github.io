import profile from './profile.json';
import es from './content.es.json';
import type { Copy } from './copy';

/* Spanish site copy. Same shape as copy.ts: the `Copy` type fails the build if a key is missing. */

const nasa = profile.achievements.nasaSpaceApps;
const roleCount = profile.experience.filter((e) => !e.milestone).length;
const teams = nasa.teams.replace(',', '.');

export const esCopy: Copy = {
  meta: {
    homeTitle: 'Andersson Sánchez | QA Engineer en Accenture · Investigador en Ingeniería de Software',
    caseStudyTitle: (name: string) => `${name}: caso de estudio · Andersson Sánchez`,
    notFoundTitle: 'Página no encontrada · Andersson Sánchez',
  },

  nav: {
    home: 'Inicio',
    about: 'Sobre mí',
    experience: 'Experiencia',
    projects: 'Proyectos',
    coursework: 'Cursos',
    certifications: 'Certificaciones',
    contact: 'Contacto',
    sections: 'Secciones',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    skipToContent: 'Saltar al contenido',
    progress: 'Progreso de lectura',
  },

  cv: {
    button: 'CV',
    menu: 'Descarga mi CV',
    professional: 'CV profesional',
    professionalNote: 'Diseño visual · PDF',
    ats: 'CV compatible con ATS',
    atsNote: 'Formato simple que cualquier sistema de selección (ATS) puede leer · PDF',
  },

  language: {
    label: 'Idioma',
    names: { en: 'English', es: 'Español' },
  },

  theme: {
    toLight: 'Cambiar a modo claro',
    toDark: 'Cambiar a modo oscuro',
  },

  palette: {
    open: 'Abrir menú de comandos',
    title: 'Menú de comandos',
    placeholder: 'Ve a una sección o caso de estudio, o ejecuta una acción…',
    empty: 'Nada coincide con eso.',
    navigate: 'Ir a',
    caseStudies: 'Casos de estudio',
    actions: 'Acciones',
    toggleTheme: 'Alternar tema oscuro / claro',
    switchLanguage: 'View the site in English',
    hint: 'para abrir este menú en cualquier parte',
  },

  hero: {
    available: 'Disponible para nuevas oportunidades',
    badge: 'Finalista Global de NASA Space Apps',
    pitch: 'Construyo software confiable desde el diseño: probado de extremo a extremo, observable y listo para producción.',
    roles: es.headline,
    rolesLabel: 'A qué me dedico',
    primary: 'Ver mi trabajo',
    secondary: 'Hablemos',
    scroll: 'Desliza para explorar',
    sceneLabel: 'Escena 3D interactiva: un campo de puntos que ondula al mover el puntero',
  },

  about: {
    titlePrefix: 'Sobre',
    titleSuffix: 'mí',
    eyebrow: '01 · Quién soy',
    intro: 'Creo que el mejor software no solo se escribe: se diseña con cuidado y se prueba con rigor.',
    bio: 'Soy Custom Software Engineering Associate en Soporte QA en Accenture y Asistente de Investigación en Ingeniería de Software en la Escuela Colombiana de Ingeniería Julio Garavito. Mi experiencia abarca desarrollo full-stack, sistemas cloud-native, machine learning y automatización de CI/CD, y mi enfoque ha crecido hacia la calidad del software y la resiliencia de los sistemas: asegurar que lo que entregamos sea funcional, seguro, escalable y esté listo para producción.',
    bio2: 'Fuera del trabajo, aporto a la comunidad de ingeniería. Hago parte del Comité Universitario de ACOFI, soy coautor de un artículo y un póster presentados en WEEF 2026 y fui Monitor Académico durante tres semestres antes de pasar a la investigación. Conecto lo que enseñamos con la investigación y la práctica actuales de la industria.',
    photoAlt: 'Andersson David Sánchez Méndez en WEEF 2026, en Cartagena',
    photoCaption: 'WEEF 2026 (IFEES y GEDC) · Cartagena, Colombia',
    chips: { accenture: 'Soporte QA en Accenture', research: 'Asistente de Investigación en la ECI' },
    stats: {
      repos: 'Repositorios públicos',
      followers: 'Seguidores en GitHub',
      live: 'en vivo desde GitHub',
      nasa: { value: nasa.rank, prefix: 'Top ', label: `NASA Space Apps · ${teams} equipos` },
      roles: { value: roleCount, prefix: '', label: 'Roles profesionales y académicos' },
    },
    honors: {
      title: 'Reconocimientos',
      items: [
        { icon: '🌍', title: 'Finalista Global, NASA Space Apps Challenge 2025', detail: 'Top 45 entre más de 18.000 equipos del mundo con ECI Centauri, una plataforma de detección de exoplanetas con IA' },
        { icon: '🏆', title: 'Primer puesto, Accenture Reinvention Hackathon 2026', detail: 'Equipo KNET, una plataforma con IA que mantiene vivos el conocimiento y las conexiones de un Summit cuando termina' },
        { icon: '📄', title: 'Coautor y ponente, WEEF 2026', detail: '"Ensemble Convolutional Neural Network Architecture for Automated Exoplanet Detection", artículo y póster en el World Engineering Education Forum (IFEES y GEDC), Cartagena' },
        { icon: '🏛️', title: 'Miembro del Comité Universitario, ACOFI', detail: 'Asociación Colombiana de Facultades de Ingeniería' },
        { icon: '🎓', title: 'Mejor Bachiller Académico', detail: 'Gimnasio Corazón de María, promoción 2021' },
      ],
    },
    education: {
      title: 'Ingeniería de Sistemas',
      school: 'Escuela Colombiana de Ingeniería Julio Garavito',
      period: 'Ago 2022 – Mar 2027 (esperado)',
    },
    languages: {
      title: 'Idiomas',
      level: 'Español (nativo) · Inglés (C1 avanzado)',
      detail: 'Dominio profesional del inglés en el trabajo',
    },
  },

  skills: {
    title: 'Lo que aporto',
    items: [
      { name: 'QA y automatización de pruebas', description: 'Selenium, Playwright, JUnit 5, Postman, JMeter, gestión de defectos' },
      { name: 'Desarrollo full-stack', description: 'Java, Spring Boot, React, TypeScript, Next.js' },
      { name: 'Cloud y DevOps', description: 'AWS, Azure, Docker, Kubernetes, Terraform, CI/CD' },
      { name: 'Bases de datos y ML', description: 'PostgreSQL, MongoDB, TensorFlow, XGBoost, sistemas RAG' },
      { name: 'Arquitectura empresarial', description: 'Microservicios, orientación a eventos, seguridad, OAuth2, WebSockets' },
    ],
  },

  experience: {
    titlePrefix: 'Trayectoria',
    titleSuffix: 'profesional',
    eyebrow: '02 · Dónde he trabajado',
    current: 'Actual',
    present: 'Presente',
    milestone: 'Hito',
    months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  },

  techstack: {
    title: 'Tecnologías y herramientas',
    eyebrow: '03 · Caja de herramientas',
    subtitle: 'El stack que uso, desde la suite de pruebas hasta la nube. Arrastra la esfera para girarla.',
    sphereLabel: 'Tecnologías organizadas en una esfera que puedes arrastrar para rotar',
  },

  projects: {
    titlePrefix: 'Proyectos',
    titleSuffix: 'destacados',
    eyebrow: '04 · Trabajo seleccionado',
    subtitle: 'Una selección que abarca IA/ML, arquitectura cloud, seguridad, sistemas full-stack y desarrollo de videojuegos.',
    filterBy: 'Filtrar proyectos por categoría',
    featured: 'Destacado',
    caseStudy: 'Caso de estudio',
    showAs: 'Ver proyectos como',
    grid: 'Cuadrícula',
    map: 'Mapa 3D',
    filters: {
      all: 'Todos',
      featured: 'Destacados',
      'ai-ml': 'IA y ML',
      'cloud-architecture': 'Cloud y arquitectura',
      security: 'Seguridad',
      fullstack: 'Full-stack',
      game: 'Videojuegos',
    },
    shown: (n: number) => `${n} ${n === 1 ? 'proyecto' : 'proyectos'} en pantalla`,
  },

  projectMap: {
    label: 'Mapa de proyectos',
    help: (projects: number, techs: number) =>
      `${projects} proyectos y las ${techs} tecnologías que comparten. Arrástralo para girarlo; pasa el puntero o enfoca una tecnología para ver qué proyectos la usan.`,
    caseStudy: ' (caso de estudio)',
    repository: ' (repositorio, se abre en una pestaña nueva)',
    legendCaseStudy: 'caso de estudio',
    legendRepository: 'repositorio',
    legendTech: 'tecnología',
    legendShared: 'compartida por 2 o más proyectos',
  },

  coursework: {
    titlePrefix: 'Cursos',
    titleSuffix: 'avanzados',
    eyebrow: '05 · Fundamentos',
    subtitle: 'Cursos universitarios completados con profundidad técnica en sistemas empresariales, computación distribuida, bases de datos, algoritmos y ML aplicado.',
    topics: 'Temas',
    skills: 'Habilidades',
    repository: 'Repositorio',
    university: {
      name: 'Escuela Colombiana de Ingeniería Julio Garavito',
      detail: 'Ingeniería de Sistemas (grado en 2027) · Una universidad técnica líder en Colombia, reconocida por su currículo de ingeniería y su investigación',
    },
    courses: [
      { id: 'ieti', name: 'Innovación y Emprendimiento con TI (IETI)', topics: 'Cinco fuerzas de Porter, Business Model Canvas y Value Proposition Canvas, BPM, wireframes, pitch, marketing digital, finanzas de startups', skills: 'Design Thinking, Lean Startup, pitch decks, modelo financiero a 36 meses, Spring Boot, React, IA agéntica', repo: 'https://github.com/AnderssonProgramming/IETI' },
      { id: 'arep', name: 'Arquitecturas Empresariales (AREP)', topics: 'Transformación digital, sistemas distribuidos, Docker, microservicios, AWS Lambda, seguridad, sistemas RAG', skills: 'Java, Python, Docker, AWS Lambda, Spring Boot, LangChain, Auth0, APIs REST', repo: 'https://github.com/AnderssonProgramming/AREP' },
      { id: 'arsw', name: 'Arquitectura de Software (ARSW)', topics: 'Concurrencia, APIs REST, OAuth 2.0, WebSockets en tiempo real, infraestructura como código en Azure', skills: 'Java 21, Spring Boot, React, Terraform, Azure, WebSockets, STOMP, OAuth2', repo: 'https://github.com/AnderssonProgramming/ARSW' },
      { id: 'poob', name: 'Programación Orientada a Objetos (POOB)', topics: 'Fundamentos de POO, patrones de diseño, interfaces gráficas con Swing, estructuras de datos, persistencia', skills: 'Java, patrones de diseño, JUnit, colecciones, manejo de archivos, Swing', repo: 'https://github.com/AnderssonProgramming/POOB' },
      { id: 'cvds', name: 'Ciclos de Vida del Desarrollo de Software (CVDS)', topics: 'GitFlow, principios SOLID, TDD, CI/CD, desarrollo full-stack, bases de datos NoSQL', skills: 'React, Spring Boot, MongoDB, Git, GitHub Actions, Azure, APIs REST', repo: 'https://github.com/AnderssonProgramming/CVDS' },
      { id: 'reco', name: 'Redes de Computadores (RECO)', topics: 'Arquitecturas OSI/TCP-IP, enrutamiento, DNS, VLAN, administración de sistemas, seguridad de redes', skills: 'Protocolos de red, DNS, configuración de VLAN, Linux, seguridad de redes', repo: 'https://github.com/AnderssonProgramming/RECO' },
      { id: 'spti', name: 'Seguridad y Privacidad de TI (SPTI)', topics: 'OSINT, modelado de amenazas, hacking ético, criptografía, análisis de malware, DevSecOps', skills: 'Pruebas de seguridad, OWASP, modelado de amenazas, STRIDE, automatización DevSecOps', repo: 'https://github.com/AnderssonProgramming/SPTI' },
      { id: 'mbda', name: 'Modelos y Bases de Datos (MBDA)', topics: 'Modelado de bases de datos, diseño relacional, SQL, XML, consultas avanzadas, normalización', skills: 'Oracle SQL Developer, SQL, PL/SQL, modelado relacional, diseño de bases de datos', repo: 'https://github.com/AnderssonProgramming/MBDA' },
      { id: 'cnyt', name: 'Ciencias Naturales y Tecnología (CNYT)', topics: 'Computación cuántica, sistemas cuánticos, algoritmos (Deutsch, Grover, Shor), fundamentos matemáticos', skills: 'Python, Jupyter, NumPy, Qiskit, IBM Quantum Composer, algoritmos cuánticos', repo: 'https://github.com/AnderssonProgramming/CNYT' },
      { id: 'ayed', name: 'Algoritmos y Estructuras de Datos (AYED)', topics: 'Diseño de algoritmos, análisis de complejidad, estructuras de datos, resolución de problemas, retos estilo ICPC', skills: 'Python, estructuras de datos, análisis de algoritmos, programación competitiva', repo: 'https://github.com/AnderssonProgramming/AYED' },
      { id: 'acso', name: 'Arquitectura del Computador y Sistemas Operativos (ACSO)', topics: 'Lógica digital, arquitectura de CPU, sistemas operativos, máquinas virtuales, gestión de procesos, aritmética binaria', skills: 'Assembly, Python, HDL, simulador MARIE, scripting en Shell, fundamentos de SO', repo: 'https://github.com/AnderssonProgramming/ACSO' },
      { id: 'aypr', name: 'Algoritmos y Programación (AYPR)', topics: 'Introducción a los algoritmos, fundamentos de programación, resolución de problemas, manejo de archivos, exploración de datos', skills: 'Python, bases de algoritmos, estructuras de datos, aplicaciones con menús, estadística', repo: 'https://github.com/AnderssonProgramming/AYPR' },
      { id: 'mlea_m', name: 'Machine Learning (MLEA_M)', topics: 'Aprendizaje supervisado y no supervisado, métodos de ensamble, ajuste de hiperparámetros, evaluación de modelos', skills: 'Python, Jupyter, Scikit-Learn, XGBoost, PyCaret, flujos de ciencia de datos', repo: 'https://github.com/AnderssonProgramming/MLEA_M' },
    ],
  },

  certifications: {
    titlePrefix: 'Certificaciones',
    titleSuffix: 'profesionales',
    eyebrow: '06 · Credenciales',
    subtitle: 'Premios y credenciales reconocidas por la industria en cloud, seguridad de aplicaciones, IA, bases de datos y ciencia de datos.',
  },

  contact: {
    eyebrow: 'Lo que sigue',
    title: 'Construyamos algo confiable.',
    subtitle: 'Abierto a nuevas oportunidades, proyectos retadores y conversaciones técnicas. La forma más rápida de contactarme es por correo.',
    email: 'Correo',
    copyEmail: 'Copiar dirección de correo',
    copied: '¡Copiado!',
    copiedAnnouncement: 'Dirección de correo copiada al portapapeles',
    elsewhere: 'En otros sitios',
    explore: 'Explorar',
    offTheClock: 'Fuera del trabajo: gimnasio · HYROX · baloncesto',
    rights: 'Todos los derechos reservados.',
    craftedIn: 'Diseñado y desarrollado en Bogotá',
    localTime: 'Hora local',
    build: 'Versión',
    backToTop: 'Volver arriba',
  },

  caseStudy: {
    back: 'Todos los proyectos',
    role: 'Mi rol',
    status: 'Estado',
    stack: 'Stack',
    problem: 'El problema',
    built: 'Lo que construí',
    how: 'Cómo funciona',
    decisions: 'Decisiones',
    outcome: 'Resultado',
    demo: 'Demo',
    screenshots: 'Capturas',
    more: 'Más casos de estudio',
    previous: 'Anterior',
    next: 'Siguiente',
  },

  video: {
    play: (title: string) => `Reproducir: ${title}`,
    loads: 'Carga YouTube',
  },

  notFound: {
    title: 'Fuera de la cancha',
    body: 'Esta página no existe o cambió de lugar.',
    home: 'Volver al portafolio',
  },

  askCv: {
    launcher: 'Pregúntale a mi CV',
    title: 'Pregúntale a mi CV',
    note: 'Las respuestas las escribe Claude (IA) usando solo el contenido de este sitio, y pueden tener errores. El CV es la fuente oficial.',
    close: 'Cerrar chat',
    conversation: 'Conversación',
    tryAsking: 'Prueba preguntando:',
    suggestions: [
      '¿Qué hace en Accenture?',
      'Cuéntame del proyecto de NASA Space Apps',
      '¿Qué proyectos usan Spring Boot?',
      '¿Qué está estudiando?',
    ],
    you: 'Tú',
    assistant: 'Asistente',
    thinking: 'Pensando…',
    stopped: 'Detenido.',
    unavailable: 'El asistente no está disponible en este momento. Intenta más tarde o lee el CV.',
    inputLabel: 'Tu pregunta',
    placeholder: 'Pregunta por experiencia, proyectos, habilidades…',
    send: 'Enviar pregunta',
    stop: 'Detener respuesta',
  },
};
