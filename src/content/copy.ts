import profile from './profile.json';

/*
 * English site copy. Spanish lives in copy.es.ts and must have exactly this shape (the
 * `Copy` type enforces it). Facts shared with the athlete site (headline, achievements,
 * links) come from profile.json, so the two sites can't disagree.
 */

const nasa = profile.achievements.nasaSpaceApps;
// Every non-milestone entry in the experience timeline is a role
const roleCount = profile.experience.filter((e) => !e.milestone).length;

/** Root-relative path of a URL on this site, e.g. a CV in /public */
const sitePath = (url: string) => decodeURI(new URL(url).pathname);

export const CV_PATH = sitePath(profile.links.cv);
// Plain single-column CV that applicant tracking systems can parse reliably
export const ATS_CV_PATH = sitePath(profile.links.atsCv);
// Sister site (my-profile-mvp): same origin, same brand tokens
export const ATHLETE_SITE_PATH = sitePath(profile.links.athlete);

export const en = {
  meta: {
    homeTitle: 'Andersson Sánchez | QA Engineer at Accenture · Software Engineering Researcher',
    caseStudyTitle: (name: string) => `${name}: case study · Andersson Sánchez`,
    notFoundTitle: 'Page not found · Andersson Sánchez',
  },

  nav: {
    home: 'Home',
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    coursework: 'Coursework',
    certifications: 'Certifications',
    contact: 'Contact',
    sections: 'Sections',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skipToContent: 'Skip to content',
    progress: 'Reading progress',
  },

  // The only place the CVs are linked from (navbar, desktop and mobile)
  cv: {
    button: 'CV',
    menu: 'Download my CV',
    professional: 'Professional CV',
    professionalNote: 'Designed layout · PDF',
    ats: 'ATS-friendly CV',
    atsNote: 'Plain layout that every applicant tracking system can read · PDF',
  },

  language: {
    label: 'Language',
    names: { en: 'English', es: 'Español' },
  },

  theme: {
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
  },

  palette: {
    open: 'Open command menu',
    title: 'Command menu',
    placeholder: 'Jump to a section or case study, or run an action…',
    empty: 'Nothing matches that.',
    navigate: 'Go to',
    caseStudies: 'Case studies',
    actions: 'Actions',
    toggleTheme: 'Toggle dark / light theme',
    switchLanguage: 'Ver el sitio en español',
    hint: 'to open this menu anywhere',
  },

  hero: {
    available: 'Open to opportunities',
    badge: 'NASA Space Apps Global Finalist',
    pitch: 'I build software that is reliable by design: tested end to end, observable, and ready for production.',
    roles: profile.headline,
    rolesLabel: 'What I do',
    primary: 'See my work',
    secondary: "Let's talk",
    scroll: 'Scroll to explore',
    sceneLabel: 'Interactive 3D scene: a field of points that ripples as you move the pointer',
  },

  about: {
    titlePrefix: 'About',
    titleSuffix: 'Me',
    eyebrow: '01 · Who I am',
    intro: "I believe the best software isn't just written; it is carefully architected and rigorously tested.",
    bio: "I'm a Custom Software Engineering Associate in QA Support at Accenture and a Research Assistant in Software Engineering at Escuela Colombiana de Ingeniería Julio Garavito. My background spans full-stack development, cloud-native systems, machine learning, and CI/CD automation, and my focus has grown toward software quality and system resilience: making sure what we ship is functional, secure, scalable, and ready for production.",
    bio2: 'Outside work, I give back to the engineering community. I serve on the ACOFI University Committee, co-authored a paper and poster presented at WEEF 2026, and spent three semesters as an Academic Monitor before moving into research. I connect what we teach with current research and industry practice.',
    photoAlt: 'Andersson David Sánchez Méndez at WEEF 2026 in Cartagena',
    photoCaption: 'WEEF 2026 (IFEES & GEDC) · Cartagena, Colombia',
    chips: { accenture: 'QA Support at Accenture', research: 'Research Assistant at ECI' },
    stats: {
      repos: 'Public repositories',
      followers: 'GitHub followers',
      live: 'live from GitHub',
      nasa: { value: nasa.rank, prefix: 'Top ', label: `NASA Space Apps · ${nasa.teams} teams` },
      roles: { value: roleCount, prefix: '', label: 'Professional & academic roles' },
    },
    honors: {
      title: 'Honors & Recognition',
      items: [
        { icon: '🌍', title: 'Global Finalist, NASA Space Apps Challenge 2025', detail: 'Top 45 of 18,000+ teams worldwide with ECI Centauri, an AI exoplanet-detection platform' },
        { icon: '🏆', title: '1st Place, Accenture Reinvention Hackathon 2026', detail: 'Team KNET, an AI platform that keeps a Summit\'s knowledge and connections alive after the event' },
        { icon: '📄', title: 'Co-author & Presenter, WEEF 2026', detail: '"Ensemble Convolutional Neural Network Architecture for Automated Exoplanet Detection", paper and poster at the World Engineering Education Forum (IFEES & GEDC), Cartagena' },
        { icon: '🏛️', title: 'University Committee Member, ACOFI', detail: 'Asociación Colombiana de Facultades de Ingeniería' },
        { icon: '🎓', title: 'Best Academic High School Graduate', detail: 'Gimnasio Corazón de María, Class of 2021' },
      ],
    },
    education: {
      title: 'B.S. Systems Engineering',
      school: 'Escuela Colombiana de Ingeniería Julio Garavito',
      period: 'Aug 2022 – Mar 2027 (expected)',
    },
    languages: {
      title: 'Languages',
      level: 'Spanish (Native) · English (C1 Advanced)',
      detail: 'Professional working proficiency in English',
    },
  },

  skills: {
    title: 'What I bring',
    items: [
      { name: 'QA & Test Automation', description: 'Selenium, Playwright, JUnit 5, Postman, JMeter, defect triage' },
      { name: 'Full-Stack Development', description: 'Java, Spring Boot, React, TypeScript, Next.js' },
      { name: 'Cloud & DevOps', description: 'AWS, Azure, Docker, Kubernetes, Terraform, CI/CD' },
      { name: 'Databases & ML', description: 'PostgreSQL, MongoDB, TensorFlow, XGBoost, RAG systems' },
      { name: 'Enterprise Architecture', description: 'Microservices, event-driven, security, OAuth2, WebSockets' },
    ],
  },

  experience: {
    titlePrefix: 'Professional',
    titleSuffix: 'Journey',
    eyebrow: '02 · Where I have worked',
    current: 'Current',
    present: 'Present',
    milestone: 'Milestone',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  },

  techstack: {
    title: 'Technologies & Tools',
    eyebrow: '03 · Toolbox',
    subtitle: 'The stack I reach for, from the test suite to the cloud. Drag the sphere to spin it.',
    sphereLabel: 'Technologies, arranged on a sphere you can drag to rotate',
  },

  projects: {
    titlePrefix: 'Featured',
    titleSuffix: 'Projects',
    eyebrow: '04 · Selected work',
    subtitle: 'Curated selection spanning AI/ML, Cloud Architecture, Security, Full-Stack Systems, and Game Development.',
    filterBy: 'Filter projects by category',
    featured: 'Featured',
    caseStudy: 'Case study',
    showAs: 'Show projects as',
    grid: 'Grid',
    map: '3D map',
    filters: {
      all: 'All Projects',
      featured: 'Featured',
      'ai-ml': 'AI & ML',
      'cloud-architecture': 'Cloud & Architecture',
      security: 'Security',
      fullstack: 'Full-Stack',
      game: 'Game Dev',
    },
    shown: (n: number) => `${n} ${n === 1 ? 'project' : 'projects'} shown`,
  },

  projectMap: {
    label: 'Project map',
    help: (projects: number, techs: number) =>
      `${projects} projects and the ${techs} technologies they share. Drag to turn it; hover or focus a technology to see which projects use it.`,
    caseStudy: ' (case study)',
    repository: ' (repository, opens in a new tab)',
    legendCaseStudy: 'case study',
    legendRepository: 'repository',
    legendTech: 'tech',
    legendShared: 'shared by 2+ projects',
  },

  coursework: {
    titlePrefix: 'Advanced',
    titleSuffix: 'Coursework',
    eyebrow: '05 · Foundations',
    subtitle: 'University-level courses completed with significant technical depth across enterprise systems, distributed computing, databases, algorithms, and applied ML.',
    topics: 'Topics',
    skills: 'Skills',
    repository: 'Repository',
    university: {
      name: 'Escuela Colombiana de Ingeniería Julio Garavito',
      detail: 'Systems Engineering (graduating 2027) · A leading technical university in Colombia, known for its engineering curriculum and research',
    },
    courses: [
      { id: 'ieti', name: 'Innovation & Entrepreneurship with IT (IETI)', topics: "Porter's Five Forces, Business Model and Value Proposition Canvas, BPM, wireframes, pitching, digital marketing, startup finance", skills: 'Design Thinking, Lean Startup, pitch decks, 36-month financial model, Spring Boot, React, agentic AI', repo: 'https://github.com/AnderssonProgramming/IETI' },
      { id: 'arep', name: 'Enterprise Architecture (AREP)', topics: 'Digital transformation, distributed systems, Docker, microservices, AWS Lambda, security, RAG systems', skills: 'Java, Python, Docker, AWS Lambda, Spring Boot, LangChain, Auth0, REST APIs', repo: 'https://github.com/AnderssonProgramming/AREP' },
      { id: 'arsw', name: 'Software Architecture (ARSW)', topics: 'Concurrency, REST APIs, OAuth 2.0, real-time WebSockets, Azure infrastructure as code', skills: 'Java 21, Spring Boot, React, Terraform, Azure, WebSockets, STOMP, OAuth2', repo: 'https://github.com/AnderssonProgramming/ARSW' },
      { id: 'poob', name: 'Object-Oriented Programming (POOB)', topics: 'OOP fundamentals, design patterns, GUI development with Swing, data structures, persistence', skills: 'Java, Design Patterns, JUnit, Collections, File I/O, Swing', repo: 'https://github.com/AnderssonProgramming/POOB' },
      { id: 'cvds', name: 'Software Development Life Cycle (CVDS)', topics: 'GitFlow, SOLID principles, TDD, CI/CD, full-stack development, NoSQL databases', skills: 'React, Spring Boot, MongoDB, Git, GitHub Actions, Azure, REST APIs', repo: 'https://github.com/AnderssonProgramming/CVDS' },
      { id: 'reco', name: 'Computer Networks (RECO)', topics: 'OSI/TCP-IP architectures, routing, DNS, VLANs, system administration, network security', skills: 'Network protocols, DNS, VLAN configuration, Linux, network security', repo: 'https://github.com/AnderssonProgramming/RECO' },
      { id: 'spti', name: 'Security & Privacy in IT (SPTI)', topics: 'OSINT, threat modeling, ethical hacking, cryptography, malware analysis, DevSecOps', skills: 'Security testing, OWASP, threat modeling, STRIDE, DevSecOps automation', repo: 'https://github.com/AnderssonProgramming/SPTI' },
      { id: 'mbda', name: 'Models and Databases (MBDA)', topics: 'Database modeling, relational design, SQL, XML, advanced queries, data normalization', skills: 'Oracle SQL Developer, SQL, PL/SQL, relational modeling, database design', repo: 'https://github.com/AnderssonProgramming/MBDA' },
      { id: 'cnyt', name: 'Natural Sciences & Technology (CNYT)', topics: 'Quantum computing, quantum systems, algorithms (Deutsch, Grover, Shor), mathematical foundations', skills: 'Python, Jupyter, NumPy, Qiskit, IBM Quantum Composer, quantum algorithms', repo: 'https://github.com/AnderssonProgramming/CNYT' },
      { id: 'ayed', name: 'Algorithms & Data Structures (AYED)', topics: 'Algorithm design, complexity analysis, data structures, problem-solving, ICPC-style challenges', skills: 'Python, data structures, algorithm analysis, competitive programming', repo: 'https://github.com/AnderssonProgramming/AYED' },
      { id: 'acso', name: 'Computer Architecture & OS (ACSO)', topics: 'Digital logic, CPU architecture, operating systems, VM setup, process management, binary arithmetic', skills: 'Assembly, Python, HDL, MARIE simulator, Shell scripting, OS fundamentals', repo: 'https://github.com/AnderssonProgramming/ACSO' },
      { id: 'aypr', name: 'Algorithms & Programming (AYPR)', topics: 'Introduction to algorithms, programming fundamentals, problem-solving, file I/O, data exploration', skills: 'Python, algorithm basics, data structures, menu-driven applications, statistics', repo: 'https://github.com/AnderssonProgramming/AYPR' },
      { id: 'mlea_m', name: 'Machine Learning (MLEA_M)', topics: 'Supervised and unsupervised learning, ensemble methods, hyperparameter tuning, model evaluation', skills: 'Python, Jupyter, Scikit-Learn, XGBoost, PyCaret, data science workflows', repo: 'https://github.com/AnderssonProgramming/MLEA_M' },
    ],
  },

  certifications: {
    titlePrefix: 'Professional',
    titleSuffix: 'Certifications',
    eyebrow: '06 · Credentials',
    subtitle: 'Awards and industry-recognized credentials in cloud, application security, AI, databases, and data science.',
  },

  // Closing contact section, merged with the footer: the only place the social links live
  contact: {
    eyebrow: "What's next",
    title: "Let's build something reliable.",
    subtitle: 'Open to new opportunities, challenging projects and technical conversations. The fastest way to reach me is email.',
    email: 'Email',
    copyEmail: 'Copy email address',
    copied: 'Copied!',
    copiedAnnouncement: 'Email address copied to the clipboard',
    elsewhere: 'Elsewhere',
    explore: 'Explore',
    offTheClock: 'Off the clock: Gym · HYROX · Basketball',
    rights: 'All rights reserved.',
    craftedIn: 'Designed and engineered in Bogotá',
    localTime: 'Local time',
    build: 'Build',
    backToTop: 'Back to top',
  },

  caseStudy: {
    back: 'All projects',
    role: 'My role',
    status: 'Status',
    stack: 'Stack',
    problem: 'The problem',
    built: 'What I built',
    how: 'How it works',
    decisions: 'Decisions',
    outcome: 'Outcome',
    demo: 'Demo',
    screenshots: 'Screenshots',
    more: 'More case studies',
    previous: 'Previous',
    next: 'Next',
  },

  video: {
    play: (title: string) => `Play: ${title}`,
    loads: 'Loads YouTube',
  },

  notFound: {
    title: 'Out of bounds',
    body: "This page doesn't exist, or it moved.",
    home: 'Back to the portfolio',
  },

  // Ask my CV (chat widget; shown only when an endpoint is configured)
  askCv: {
    launcher: 'Ask my CV',
    title: 'Ask my CV',
    note: 'Answers are written by Claude (AI) using only this site’s content, and can be wrong. The CV is the source of truth.',
    close: 'Close chat',
    conversation: 'Conversation',
    tryAsking: 'Try asking:',
    suggestions: [
      'What does he do at Accenture?',
      'Tell me about the NASA Space Apps project',
      'Which projects use Spring Boot?',
      'What is he studying?',
    ],
    you: 'You',
    assistant: 'Assistant',
    thinking: 'Thinking…',
    stopped: 'Stopped.',
    unavailable: 'The assistant is unavailable right now. Please try again later, or read the CV.',
    inputLabel: 'Your question',
    placeholder: 'Ask about experience, projects, skills…',
    send: 'Send question',
    stop: 'Stop answer',
  },
};

export type Copy = typeof en;
