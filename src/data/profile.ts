import data from "./profile.json";

export type SkillGroup = {
  label: string;
  items: string[];
};

export const profile = data as {
  name: string;
  displayName: string;
  initials: string;
  role: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  githubHandle: string;
  portfolio: string;
  cvPath: string;
  seoDescription: string;
  summary: string;
  stack: string[];
  skills: SkillGroup[];
  featuredSkills: Record<string, string>;
};

/** The verified core stack, in the order it should be shown. */
export const coreStack = profile.stack;

/** Skills shown as cards on the homepage, in the order defined by the data file. */
export const featuredSkills = Object.entries(profile.featuredSkills).map(
  ([name, note]) => ({ name, note }),
);
