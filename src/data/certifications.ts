export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  icon: string;
}

export const certifications: Certification[] = [
  {
    id: 'aws-foundations-bundle',
    title: 'Cloud Foundations, Generative AI Foundations, Machine Learning Foundations (3 courses)',
    issuer: 'AWS Academy',
    date: 'Jul 2026',
    icon: '🌩️'
  },
  {
    id: 'eci-frontend-program',
    title: 'Frontend Development Technologies Program (AT&T, Google, GitHub)',
    issuer: 'Escuela Colombiana de Ingeniería Julio Garavito',
    date: 'Dec 2025',
    icon: '🖥️'
  },
  {
    id: 'google-cloud',
    title: 'Google Cloud Computing Foundations',
    issuer: 'Google Cloud',
    date: 'Jul 2025',
    icon: '☁️'
  },
  {
    id: 'microsoft-genai-abc',
    title: 'AI Generation: The ABC of Generative AI',
    issuer: 'Microsoft',
    date: 'Jul 2025',
    icon: '🧠'
  },
  {
    id: 'aws-architecting',
    title: 'AWS Academy Cloud Architecting',
    issuer: 'AWS Academy',
    date: 'May 2025',
    icon: '🏗️'
  },
  {
    id: 'edx-databases',
    title: 'Modeling and Theory, Relational Databases and SQL, Advanced Topics in SQL, Semistructured Data (4 courses)',
    issuer: 'edX',
    date: 'Jul 2024',
    icon: '🗄️'
  },
  {
    id: 'edx-python',
    title: 'Python for Computer Science',
    issuer: 'edX',
    date: 'Jul 2024',
    icon: '🐍'
  },
  {
    id: 'cet-excel-intermediate',
    title: 'Intermediate Excel and Analytical Capabilities Development',
    issuer: 'Colsubsidio Educación Tecnológica (CET)',
    date: 'Jun 2024',
    icon: '📗'
  },
  {
    id: 'mintic-data-science',
    title: 'Data Science',
    issuer: 'MinTIC',
    date: 'May 2024',
    icon: '📊'
  }
];
