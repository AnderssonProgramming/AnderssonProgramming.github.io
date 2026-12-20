import profile from '../content/profile.json';

/** Timeline entries come from profile.json, shared with the athlete site. */
export type ExperienceEntry = (typeof profile.experience)[number];

export const experience: ExperienceEntry[] = profile.experience;

// Dates are formatted per language by formatMonth in src/i18n.
