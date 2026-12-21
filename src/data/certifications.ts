export interface Certification {
  id: string;
  title: string;
  issuer: string;
  /** YYYY-MM, formatted per language by formatMonth */
  date: string;
  icon: string;
}

export const certifications: Certification[] = [
  {
    id: 'accenture-reinvention-hackathon',
    title: 'Reinvention Hackathon 2026 – 1st Place (Team KNET)',
    issuer: 'Accenture',
    date: '2026-12',
    icon: '🏆'
  },
  {
    id: 'agentic-thinking-101',
    title: 'Agentic Thinking 101',
    issuer: 'Accenture',
    date: '2026-12',
    icon: '🤖'
  },
  {
    id: 'global-ctf-appsec',
    title: 'Global Capture the Flag Challenge 2026 – Application Security',
    issuer: 'Accenture',
    date: '2026-10',
    icon: '🚩'
  },
  {
    id: 'aws-foundations-bundle',
    title: 'Cloud Foundations, Generative AI Foundations, Machine Learning Foundations (3 courses)',
    issuer: 'AWS Academy',
    date: '2026-07',
    icon: '🌩️'
  },
  {
    id: 'eci-frontend-program',
    title: 'Frontend Development Technologies Program (AT&T, Google, GitHub)',
    issuer: 'Escuela Colombiana de Ingeniería Julio Garavito',
    date: '2025-12',
    icon: '🖥️'
  },
  {
    id: 'google-cloud',
    title: 'Google Cloud Computing Foundations',
    issuer: 'Google Cloud',
    date: '2025-07',
    icon: '☁️'
  },
  {
    id: 'microsoft-genai-abc',
    title: 'AI Generation: The ABC of Generative AI',
    issuer: 'Microsoft',
    date: '2025-07',
    icon: '🧠'
  },
  {
    id: 'aws-architecting',
    title: 'AWS Academy Graduate – AWS Academy Cloud Architecting',
    issuer: 'AWS Academy',
    date: '2025-05',
    icon: '🏗️'
  },
  {
    id: 'edx-databases',
    title: 'Modeling and Theory, Relational Databases and SQL, Advanced Topics in SQL, Semistructured Data (4 courses)',
    issuer: 'edX',
    date: '2024-07',
    icon: '🗄️'
  },
  {
    id: 'edx-python',
    title: 'Python for Computer Science',
    issuer: 'edX',
    date: '2024-07',
    icon: '🐍'
  },
  {
    id: 'cet-excel-intermediate',
    title: 'Intermediate Excel and Analytical Capabilities Development',
    issuer: 'Colsubsidio Educación Tecnológica (CET)',
    date: '2024-06',
    icon: '📗'
  },
  {
    id: 'mintic-data-science',
    title: 'Data Science',
    issuer: 'MinTIC',
    date: '2024-05',
    icon: '📊'
  }
];
