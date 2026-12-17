import content from '../content/case-studies.json';
import { projects, type Project } from './projects';

export interface FlowStep {
  label: string;
  note?: string;
}

export interface FlowLane {
  label?: string;
  steps: FlowStep[];
}

export interface Diagram {
  title: string;
  lanes: FlowLane[];
  note?: string;
}

export interface Media {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  credit: string;
}

export interface CaseStudy {
  id: string;
  summary: string;
  context: string;
  role?: string;
  status: string;
  problem: string;
  approach: string[];
  diagram: Diagram;
  decisions: { title: string; body: string }[];
  outcome: string[];
  video?: { youtubeId: string; title: string };
  media: Media[];
  /** The project's shared facts (title, tags, links) from profile.json */
  project: Project;
}

/** Case studies in reading order, each joined with its project's facts. */
export const caseStudies: CaseStudy[] = (content.caseStudies as Omit<CaseStudy, 'project'>[]).map((cs) => {
  const project = projects.find((p) => p.id === cs.id);
  if (!project) throw new Error(`case-studies.json: no project "${cs.id}" in profile.json`);
  return { ...cs, project };
});

export const caseStudyById = (id: string | undefined) => caseStudies.find((cs) => cs.id === id);

export const caseStudyPath = (id: string) => `/projects/${id}/`;

/** Shared by the project card and the case-study page, so the browser morphs one into the other. */
export const coverTransitionName = (id: string) => `cover-${id}`;

/** "Compass | Agentic Onboarding Assistant" → ["Compass", "Agentic Onboarding Assistant"] */
export const splitTitle = (title: string) => {
  const [name, ...rest] = title.split(' | ');
  return { name, subtitle: rest.join(' | ') || undefined };
};
