import { WORK_FEATURED, WORK_MORE, type WorkItem } from "../home/content";

export type NextStudy = WorkItem & { href: string; };

/** The study after `slug` in the Work section's order, looping back to the first. Undefined when there is nothing else to read. */
export const getNextStudy = (slug: string): NextStudy | undefined => {
  const studies = [...WORK_FEATURED, ...WORK_MORE].filter((item): item is NextStudy => item.href?.startsWith("/projects/") === true);
  const index = studies.findIndex(item => item.href === `/projects/${slug}`);
  if (index < 0 || studies.length < 2) return undefined;
  return studies[(index + 1) % studies.length];
};
