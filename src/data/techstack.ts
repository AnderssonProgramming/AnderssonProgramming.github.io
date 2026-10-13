export interface Technology {
  name: string;
  icon: string;
  category: 'language' | 'framework' | 'database' | 'cloud' | 'devops' | 'tool' | 'ml';
}

export const technologies: Technology[] = [
  // Languages
  { name: 'Java', icon: '☕', category: 'language' },
  { name: 'Python', icon: '🐍', category: 'language' },
  { name: 'TypeScript', icon: '📘', category: 'language' },
  { name: 'JavaScript', icon: '⚡', category: 'language' },
  { name: 'Kotlin', icon: '🎯', category: 'language' },
  { name: 'C', icon: '🔧', category: 'language' },
  { name: 'Bash/Shell', icon: '💻', category: 'language' },

  // Web Frameworks
  { name: 'React', icon: '⚛️', category: 'framework' },
  { name: 'Next.js', icon: '▲', category: 'framework' },
  { name: 'Spring Boot', icon: '🍃', category: 'framework' },
  { name: 'NestJS', icon: '🐦', category: 'framework' },
  { name: 'FastAPI', icon: '⚡', category: 'framework' },
  { name: 'Vue.js', icon: '💚', category: 'framework' },
  { name: 'Angular', icon: '🅰️', category: 'framework' },
  { name: 'gRPC', icon: '📡', category: 'framework' },

  // Data Visualization & 3D
  { name: 'Three.js', icon: '🎮', category: 'framework' },
  { name: 'D3.js', icon: '📊', category: 'framework' },

  // Databases
  { name: 'PostgreSQL', icon: '🐘', category: 'database' },
  { name: 'MongoDB', icon: '🍃', category: 'database' },
  { name: 'Oracle SQL', icon: '🏢', category: 'database' },
  { name: 'DynamoDB', icon: '🗂️', category: 'database' },
  { name: 'Supabase', icon: '🔐', category: 'database' },
  { name: 'Redis', icon: '🟥', category: 'database' },

  // Cloud & DevOps
  { name: 'AWS', icon: '🔶', category: 'cloud' },
  { name: 'Azure', icon: '☁️', category: 'cloud' },
  { name: 'Google Cloud', icon: '🌐', category: 'cloud' },
  { name: 'Docker', icon: '🐳', category: 'devops' },
  { name: 'Kubernetes', icon: '☸️', category: 'devops' },
  { name: 'Terraform', icon: '🏗️', category: 'devops' },
  { name: 'GitHub Actions', icon: '⚙️', category: 'devops' },
  { name: 'Jenkins', icon: '🔄', category: 'devops' },
  { name: 'Apache Kafka', icon: '📨', category: 'devops' },

  // ML/AI
  { name: 'TensorFlow', icon: '🤖', category: 'ml' },
  { name: 'Scikit-learn', icon: '📈', category: 'ml' },
  { name: 'XGBoost', icon: '🎯', category: 'ml' },
  { name: 'HuggingFace', icon: '🤗', category: 'ml' },
  { name: 'LangChain', icon: '🔗', category: 'ml' },
  { name: 'Pinecone', icon: '📍', category: 'ml' },
  { name: 'LangGraph', icon: '🕸️', category: 'ml' },
  { name: 'Claude API', icon: '✳️', category: 'ml' },
  { name: 'Ollama', icon: '🦙', category: 'ml' },
  { name: 'NumPy', icon: '🔢', category: 'ml' },
  { name: 'Pandas', icon: '🐼', category: 'ml' },

  // QA & Security
  { name: 'Bonita BPM', icon: '🔀', category: 'tool' },
  { name: 'CAP', icon: '🧩', category: 'tool' },
  { name: 'JUnit', icon: '✅', category: 'tool' },
  { name: 'Vitest', icon: '🧪', category: 'tool' },
  { name: 'Semgrep', icon: '🔎', category: 'tool' },
  { name: 'Trivy', icon: '🛡️', category: 'tool' },
  { name: 'OWASP ZAP', icon: '⚡', category: 'tool' },

  // Tools & Infrastructure
  { name: 'Git', icon: '📚', category: 'tool' },
  { name: 'VS Code', icon: '💻', category: 'tool' },
  { name: 'Figma', icon: '🎨', category: 'tool' },
  { name: 'Auth0', icon: '🔑', category: 'tool' },
  { name: 'JWT', icon: '🔐', category: 'tool' },
  { name: 'Prometheus', icon: '📊', category: 'tool' },
  { name: 'Grafana', icon: '📉', category: 'tool' },
  { name: 'Linux', icon: '🐧', category: 'tool' },
  { name: 'SCRUM', icon: '🏃', category: 'tool' }
];
