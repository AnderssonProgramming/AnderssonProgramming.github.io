export type ProjectCategory = 'featured' | 'ai-ml' | 'cloud-architecture' | 'security' | 'fullstack' | 'game';

export interface ProjectLink {
  name: string;
  url: string;
}

export interface Project {
  id: string;
  category: ProjectCategory;
  title: string;
  description: { en: string; es: string };
  tags: string[];
  links: ProjectLink[];
  image: string;
  featured: boolean;
  ghStars?: number;
}

export const projects: Project[] = [
  {
    id: 'eci-centauri',
    category: 'featured',
    title: 'ECI-Centauri | NASA Space Apps 2025',
    description: {
      en: 'AI-powered exoplanet detection system. Web interface with 3D planet visualization, interactive light curves, Claude AI chatbot, and real-time predictions. FastAPI backend with JWT authentication and CNN model trained with Kepler and TESS data.',
      es: 'Sistema de detección de exoplanetas impulsado por IA. Interfaz web con visualización 3D de planetas, curvas de luz interactivas, chatbot con Claude AI y predicciones en tiempo real. Backend FastAPI con autenticación JWT y modelo CNN entrenado con datos de Kepler y TESS.'
    },
    tags: ['React', 'TypeScript', 'FastAPI', 'TensorFlow', 'PostgreSQL', 'Three.js', 'Claude AI'],
    links: [
      { name: 'Frontend', url: 'https://github.com/JAPV-X2612/ECI-Centauri-Frontend' },
      { name: 'Backend', url: 'https://github.com/JAPV-X2612/ECI-Centauri-Backend' },
      { name: 'ML Model', url: 'https://github.com/Ch0comilo/astronet-cnn-v3' }
    ],
    image: '🚀',
    featured: true,
    ghStars: 3
  },
  {
    id: 'agentic-security-auditor',
    category: 'security',
    title: 'Agentic Security Auditor',
    description: {
      en: 'Multi-agent security auditor for Node.js/TypeScript repositories built on LangGraph and Claude. Scans with npm audit, Trivy, Semgrep, and Gitleaks, triages findings by CVSS, auto-patches and re-validates fixes, then gates deployment to Netlify or the Play Store in CI.',
      es: 'Auditor de seguridad multiagente para repositorios Node.js/TypeScript construido con LangGraph y Claude. Escanea con npm audit, Trivy, Semgrep y Gitleaks, prioriza hallazgos por CVSS, aplica y revalida parches automáticamente y controla el despliegue a Netlify o Play Store en CI.'
    },
    tags: ['Python', 'LangGraph', 'Claude', 'Multi-Agent', 'Trivy', 'Semgrep', 'Gitleaks', 'GitHub Actions'],
    links: [
      { name: 'Repository', url: 'https://github.com/AnderssonProgramming/agentic-security-auditor' }
    ],
    image: '🕵️',
    featured: false,
    ghStars: 0
  },
  {
    id: 'compass-agentic-harness',
    category: 'ai-ml',
    title: 'Compass | Agentic Onboarding Assistant',
    description: {
      en: 'Conversational onboarding assistant for junior developers, built under an AI harness where the coding agent works to a written contract. React + TypeScript chat that runs on Claude or local Ollama engines, with streaming, persistence, Vitest coverage, and headless-Chrome verification.',
      es: 'Asistente conversacional de onboarding para desarrolladores junior, construido bajo un arnés de IA donde el agente de código trabaja con un contrato escrito. Chat en React + TypeScript que funciona con Claude o motores locales de Ollama, con streaming, persistencia, pruebas con Vitest y verificación con Chrome headless.'
    },
    tags: ['React', 'TypeScript', 'Claude API', 'Ollama', 'Vite', 'Vitest', 'Agentic Coding'],
    links: [
      { name: 'Live Demo', url: 'https://agentichs.netlify.app' },
      { name: 'Repository', url: 'https://github.com/AnderssonProgramming/agentic-harness' }
    ],
    image: '🧭',
    featured: false,
    ghStars: 0
  },
  {
    id: 'macenplast-voice-picking',
    category: 'fullstack',
    title: 'Macenplast | Voice-Guided Warehouse Picking',
    description: {
      en: 'Voice-guided picking system for a real warehouse: spoken Spanish pick instructions over a Bluetooth headset, barcode confirmation with Poka-Yoke blocking to prevent picking errors, and an offline-capable PWA. FastAPI + PostgreSQL backend, React/TypeScript frontend, and ElevenLabs text-to-speech.',
      es: 'Sistema de picking guiado por voz para una bodega real: instrucciones habladas en español a través de un audífono Bluetooth, confirmación por código de barras con bloqueo Poka-Yoke para evitar errores y una PWA con soporte offline. Backend FastAPI + PostgreSQL, frontend React/TypeScript y texto a voz con ElevenLabs.'
    },
    tags: ['FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'PWA', 'ElevenLabs', 'Docker Compose'],
    links: [
      { name: 'Live Demo', url: 'https://macenplast-voice-picking.vercel.app' },
      { name: 'Repository', url: 'https://github.com/AnderssonProgramming/macenplast-voice-picking' }
    ],
    image: '🎧',
    featured: false,
    ghStars: 0
  },
  {
    id: 'logiflow',
    category: 'cloud-architecture',
    title: 'LogiFlow | Real-Time Fleet Routing',
    description: {
      en: 'Cloud-native monorepo for an AI-powered fleet routing platform that solves the Vehicle Routing Problem in real time for Colombian logistics. NestJS microservices over gRPC and WebSockets, VROOM optimization, n8n automation, PostgreSQL and Redis, provisioned with Terraform on Azure with automated CI/CD.',
      es: 'Monorepo cloud-native de una plataforma de ruteo de flotas con IA que resuelve el Problema de Ruteo de Vehículos en tiempo real para la logística colombiana. Microservicios NestJS sobre gRPC y WebSockets, optimización con VROOM, automatización con n8n, PostgreSQL y Redis, aprovisionado con Terraform en Azure con CI/CD automatizado.'
    },
    tags: ['NestJS', 'TypeScript', 'gRPC', 'WebSockets', 'VROOM', 'n8n', 'Terraform', 'Azure'],
    links: [
      { name: 'Repository', url: 'https://github.com/AnderssonProgramming/logiflow-cybersecurity-seminar' }
    ],
    image: '🚚',
    featured: false,
    ghStars: 0
  },
  {
    id: 'secure-application-design',
    category: 'security',
    title: 'Secure Application Design',
    description: {
      en: 'Secure full-stack application for the Enterprise Architecture (AREP) course. Split-server architecture across two isolated AWS EC2 instances, end-to-end HTTPS via Let\'s Encrypt, secure asynchronous communication between Apache and Spring Boot, and BCrypt-based authentication.',
      es: 'Aplicación full-stack segura para el curso de Arquitectura Empresarial (AREP). Arquitectura de servidores divididos en dos instancias aisladas de AWS EC2, HTTPS de extremo a extremo con Let\'s Encrypt, comunicación asíncrona segura entre Apache y Spring Boot, y autenticación basada en BCrypt.'
    },
    tags: ['Java 17', 'Spring Boot', 'Apache HTTPD', 'AWS EC2', 'HTTPS/TLS', "Let's Encrypt", 'BCrypt', 'Secure by Design'],
    links: [
      { name: 'Repository', url: 'https://github.com/AnderssonProgramming/secure-application-design' }
    ],
    image: '🛡️',
    featured: false,
    ghStars: 0
  },
  {
    id: 'exoplanet-ml',
    category: 'ai-ml',
    title: 'Exoplanet ML Classifier',
    description: {
      en: 'Machine Learning pipeline for NASA Kepler Objects of Interest (KOI) classification. Built with Python, Scikit-Learn, and XGBoost, this reproducible workspace automates exoplanet vetting using CRISP-DM methodology, hyperparameter tuning, and SMOTE balancing.',
      es: 'Pipeline de Machine Learning para clasificación de Objetos de Interés Kepler (KOI) de la NASA. Construido con Python, Scikit-Learn y XGBoost, este espacio de trabajo reproducible automatiza el análisis de exoplanetas usando metodología CRISP-DM, ajuste de hiperparámetros y balanceo SMOTE.'
    },
    tags: ['Python', 'Scikit-learn', 'XGBoost', 'Jupyter', 'CRISP-DM', 'Binary Classification'],
    links: [
      { name: 'Repository', url: 'https://github.com/AnderssonProgramming/exoplanet-ml-classifier' }
    ],
    image: '🌌',
    featured: false,
    ghStars: 0
  },
  {
    id: 'rag-langchain',
    category: 'ai-ml',
    title: 'RAG LangChain + Pinecone',
    description: {
      en: 'Enterprise-grade Retrieval-Augmented Generation system. Features modular LangChain pipeline with HuggingFace local embeddings and Pinecone vector storage for fact-grounded AI responses, powered by Groq\'s high-speed LPU inference.',
      es: 'Sistema de Generación Aumentada por Recuperación (RAG) de nivel empresarial. Presenta un pipeline modular de LangChain con embeddings locales de HuggingFace y almacenamiento de vectores en Pinecone para respuestas de IA basadas en hechos, impulsado por la inferencia LPU de alta velocidad de Groq.'
    },
    tags: ['Python', 'LangChain', 'HuggingFace', 'Pinecone', 'Groq', 'RAG', 'Vector DB'],
    links: [
      { name: 'Repository', url: 'https://github.com/AnderssonProgramming/rag-langchain-openai-pinecone' }
    ],
    image: '🤖',
    featured: false,
    ghStars: 0
  },
  {
    id: 'digital-wellbeing',
    category: 'cloud-architecture',
    title: 'Digital Wellbeing Cloud Architecture',
    description: {
      en: 'Cloud-native distributed system for Computer Vision Syndrome mitigation. Four-layer event-driven architecture: Kotlin edge ingestion, Apache Kafka streaming, FastAPI microservices, and XGBoost ML inference. Automated infrastructure via Terraform, deployed on AWS EKS.',
      es: 'Sistema distribuido nativo de la nube para mitigación del Síndrome de Visión por Computadora. Arquitectura impulsada por eventos de cuatro capas: ingesta en el borde con Kotlin, streaming con Apache Kafka, microservicios FastAPI e inferencia de ML con XGBoost. Infraestructura automatizada vía Terraform, desplegada en AWS EKS.'
    },
    tags: ['Kotlin', 'Apache Kafka', 'FastAPI', 'XGBoost', 'Terraform', 'AWS EKS', 'Event-driven'],
    links: [
      { name: 'Repository', url: 'https://github.com/AnderssonProgramming/digital-wellbeing-cloud-architecture' }
    ],
    image: '☁️',
    featured: false,
    ghStars: 0
  },
  {
    id: 'twitter-microservices',
    category: 'cloud-architecture',
    title: 'Twitter-like Microservices',
    description: {
      en: 'Serverless social platform showcasing architectural evolution: Spring Boot monolith → AWS Lambda microservices. Secured with Auth0, uses Amazon DynamoDB for persistence, API Gateway for routing, and React SPA frontend.',
      es: 'Plataforma social sin servidor que muestra evolución arquitectónica: monolito Spring Boot → microservicios AWS Lambda. Asegurada con Auth0, usa Amazon DynamoDB para persistencia, API Gateway para enrutamiento y frontend SPA React.'
    },
    tags: ['Java', 'Spring Boot 3', 'AWS Lambda', 'DynamoDB', 'Auth0', 'API Gateway', 'Serverless'],
    links: [
      { name: 'Repository', url: 'https://github.com/AnderssonProgramming/secure-twitter-like-microservice-auth0' }
    ],
    image: '🐦',
    featured: false,
    ghStars: 0
  },
  {
    id: 'ioc-server',
    category: 'cloud-architecture',
    title: 'IoC Application Server (MicroSpringBoot)',
    description: {
      en: 'Lightweight IoC container built from scratch using Java Reflection and Meta-Object Protocols. Features annotation-based routing (@GetMapping) and parameter binding (@RequestParam) on a raw Java socket server with zero external dependencies. 100+ unit tests.',
      es: 'Contenedor IoC ligero construido desde cero utilizando Reflection de Java y Protocolos de Meta-Objetos. Presenta enrutamiento basado en anotaciones (@GetMapping) y vinculación de parámetros (@RequestParam) en un servidor de socket Java puro sin dependencias externas. 100+ pruebas unitarias.'
    },
    tags: ['Java 17', 'Reflection API', 'IoC Container', 'Annotation Processing', 'Design Patterns', 'Zero Dependencies'],
    links: [
      { name: 'Repository', url: 'https://github.com/AnderssonProgramming/ioc-application-server' }
    ],
    image: '⚙️',
    featured: false,
    ghStars: 0
  },
  {
    id: 'devsecops',
    category: 'security',
    title: 'DevSecOps Threat Monitor',
    description: {
      en: 'Enterprise DevSecOps Command Center with full Shift-Left (SAST/SCA) and Shift-Right (DAST/Falco) lifecycle. Monitoring stack: Prometheus + Grafana + Loki + Falco for real-time threat detection and compliance automation.',
      es: 'Centro de Comando DevSecOps empresarial con ciclo de vida completo Shift-Left (SAST/SCA) y Shift-Right (DAST/Falco). Pila de monitoreo: Prometheus + Grafana + Loki + Falco para detección de amenazas en tiempo real y automatización de cumplimiento.'
    },
    tags: ['Cybersecurity', 'DevSecOps', 'Prometheus', 'Grafana', 'Falco', 'OWASP-ZAP', 'STRIDE'],
    links: [
      { name: 'Repository', url: 'https://github.com/AnderssonProgramming/devsecops-threat-monitor' }
    ],
    image: '🔒',
    featured: false,
    ghStars: 0
  },
  {
    id: 'elysium',
    category: 'fullstack',
    title: 'Elysium | Lab Booking System',
    description: {
      en: 'Laboratory reservation system for Escuela Colombiana de Ingeniería. React frontend with D3.js for data visualization, Spring Boot backend with MongoDB. Includes JWT authentication, CI/CD with Azure, and Swagger documentation.',
      es: 'Sistema de reservas de laboratorios para Escuela Colombiana de Ingeniería. Frontend React con D3.js para visualización, backend Spring Boot con MongoDB. Incluye autenticación JWT, CI/CD con Azure y documentación Swagger.'
    },
    tags: ['React', 'Spring Boot', 'MongoDB', 'D3.js', 'Azure', 'JWT', 'REST API'],
    links: [
      { name: 'Frontend', url: 'https://github.com/AnderssonProgramming/Elysium-Front-React' },
      { name: 'Backend', url: 'https://github.com/LePeanutButter/elysium-back' }
    ],
    image: '📅',
    featured: false,
    ghStars: 2
  },
  {
    id: 'gender-quest',
    category: 'fullstack',
    title: 'Gender Quest | Educational Platform',
    description: {
      en: 'Interactive educational platform on gender roles and equality. Built with Next.js, NestJS, and Supabase. Uses gamification, AI integration, and 3D environments to teach through quizzes, chatbots, and multimedia learning.',
      es: 'Plataforma educativa interactiva sobre roles de género e igualdad. Construida con Next.js, NestJS y Supabase. Utiliza gamificación, integración de IA y entornos 3D para enseñar a través de cuestionarios, chatbots y aprendizaje multimedia.'
    },
    tags: ['Next.js', 'NestJS', 'Supabase', 'TypeScript', 'Gamification', 'AI', '3D'],
    links: [
      { name: 'Repository', url: 'https://github.com/AnderssonProgramming/psoc-genericR-culturalC' }
    ],
    image: '🎓',
    featured: false,
    ghStars: 0
  },
  {
    id: 'poob-zombies',
    category: 'game',
    title: 'POOB vs Zombies',
    description: {
      en: 'Tower defense game inspired by Plants vs Zombies, developed in Java. Features AI-driven matches (PvE, PvP, Machine vs Machine), real-time gameplay with threads, save/load functionality, and custom error handling.',
      es: 'Juego tower defense inspirado en Plants vs Zombies, desarrollado en Java. Incluye partidas impulsadas por IA (PvE, PvP, Machine vs Machine), gameplay en tiempo real con threads, funcionalidad de guardar/cargar y manejo de errores personalizado.'
    },
    tags: ['Java', 'OOP', 'Threads', 'Swing', 'Game Dev', 'AI'],
    links: [
      { name: 'Repository', url: 'https://github.com/AnderssonProgramming/POOB-VS-Zombies' }
    ],
    image: '🎮',
    featured: false,
    ghStars: 1
  },
  {
    id: 'prometeo-gym',
    category: 'fullstack',
    title: 'Prometeo | Smart Gym Management',
    description: {
      en: 'Smart gym management system MVP with full-stack capabilities. Built with Spring Boot backend, PostgreSQL database, Azure hosting. Provides REST APIs for reservations, equipment tracking, routines, progress tracking, and AI-powered fitness recommendations.',
      es: 'MVP de sistema de gestión inteligente de gimnasios con capacidades full-stack. Construido con backend Spring Boot, base de datos PostgreSQL, alojamiento en Azure. Proporciona APIs REST para reservas, seguimiento de equipo, rutinas, seguimiento de progreso y recomendaciones de fitness impulsadas por IA.'
    },
    tags: ['Spring Boot', 'PostgreSQL', 'Azure', 'REST API', 'AI', 'Full-Stack'],
    links: [
      { name: 'Backend', url: 'https://github.com/AnderssonProgramming/Prometeo-Back' }
    ],
    image: '💪',
    featured: false,
    ghStars: 0
  }
];
