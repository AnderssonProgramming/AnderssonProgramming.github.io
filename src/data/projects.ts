import profile from '../content/profile.json';

export type ProjectCategory = 'featured' | 'ai-ml' | 'cloud-architecture' | 'security' | 'fullstack' | 'game';

export interface ProjectLink {
  name: string;
  url: string;
}

/** Projects come from profile.json, shared with the athlete site. */
export type Project = Omit<(typeof profile.projects)[number], 'category'> & { category: ProjectCategory };

export const projects = profile.projects as Project[];
