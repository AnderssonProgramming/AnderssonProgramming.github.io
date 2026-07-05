export interface Certification {
  id: string;
  title: { en: string; es: string };
  issuer: string;
  date: string;
  icon: string;
}

export const certifications: Certification[] = [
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
      en: 'Databases (4 courses)',
      es: 'Bases de Datos (4 cursos)'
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
  }
];
