export interface Certification {
  id: string;
  title: { en: string; es: string };
  issuer: string;
  date: string;
  icon: string;
}

export const certifications: Certification[] = [
  {
    id: 'aws-foundations-bundle',
    title: {
      en: 'Cloud Foundations, Generative AI Foundations, Machine Learning Foundations (3 courses)',
      es: 'Cloud Foundations, Generative AI Foundations, Machine Learning Foundations (3 cursos)'
    },
    issuer: 'AWS Academy',
    date: 'Jul 2026',
    icon: '🌩️'
  },
  {
    id: 'eci-frontend-program',
    title: {
      en: 'Frontend Development Technologies Program (AT&T, Google, GitHub)',
      es: 'Programa de Tecnologías de Desarrollo Frontend (AT&T, Google, GitHub)'
    },
    issuer: 'Escuela Colombiana de Ingeniería Julio Garavito',
    date: 'Dec 2025',
    icon: '🖥️'
  },
  {
    id: 'google-cloud',
    title: {
      en: 'Google Cloud Computing Foundations',
      es: 'Fundamentos de Google Cloud Computing'
    },
    issuer: 'Google Cloud',
    date: 'Jul 2025',
    icon: '☁️'
  },
  {
    id: 'microsoft-genai-abc',
    title: {
      en: 'AI Generation: The ABC of Generative AI',
      es: 'Generación de IA: El ABC de la IA Generativa'
    },
    issuer: 'Microsoft',
    date: 'Jul 2025',
    icon: '🧠'
  },
  {
    id: 'aws-architecting',
    title: {
      en: 'AWS Academy Cloud Architecting',
      es: 'Arquitectura en la Nube de AWS Academy'
    },
    issuer: 'AWS Academy',
    date: 'May 2025',
    icon: '🏗️'
  },
  {
    id: 'edx-databases',
    title: {
      en: 'Modeling and Theory, Relational Databases and SQL, Advanced Topics in SQL, Semistructured Data (4 courses)',
      es: 'Modelado y Teoría, Bases de Datos Relacionales y SQL, Temas Avanzados en SQL, Datos Semiestructurados (4 cursos)'
    },
    issuer: 'edX',
    date: 'Jul 2024',
    icon: '🗄️'
  },
  {
    id: 'edx-python',
    title: {
      en: 'Python for Computer Science',
      es: 'Python para Ciencias de la Computación'
    },
    issuer: 'edX',
    date: 'Jul 2024',
    icon: '🐍'
  },
  {
    id: 'cet-excel-intermediate',
    title: {
      en: 'Intermediate Excel and Analytical Capabilities Development',
      es: 'Excel Intermedio y Desarrollo de Capacidades Analíticas'
    },
    issuer: 'Colsubsidio Educación Tecnológica (CET)',
    date: 'Jun 2024',
    icon: '📗'
  },
  {
    id: 'mintic-data-science',
    title: {
      en: 'Data Science',
      es: 'Ciencia de Datos'
    },
    issuer: 'MinTIC',
    date: 'May 2024',
    icon: '📊'
  }
];
