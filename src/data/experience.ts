import profile from '../content/profile.json';

/** Timeline entries come from profile.json, shared with the athlete site. */
export type ExperienceEntry = (typeof profile.experience)[number];

export const experience: ExperienceEntry[] = profile.experience;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2026-07' → 'Jul 2026' */
export const formatMonth = (iso: string) => {
  const [year, month] = iso.split('-');
  return `${MONTHS[Number(month) - 1]} ${year}`;
};
