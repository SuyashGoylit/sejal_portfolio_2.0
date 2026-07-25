/**
 * Experience roles rendered by the Home page ExperienceList as a centered
 * side-by-side layout. Structured records (not prose), so they live as typed
 * data.
 *
 * Entries are ordered oldest → newest; that order drives the left → right
 * placement of the columns.
 */

export type Role = {
  company: string;
  /** Job title / position held at the company. */
  title: string;
  /** Employment period, shown above the company. */
  dates: string;
};

export const experience: Role[] = [
  {
    company: "Aimfortech",
    title: "Technical Content Writer",
    dates: "January 2023 – August 2024",
  },
  {
    company: "Chai Sutta Bar Pvt. Ltd.",
    title: "Content Writer & Project Co-ordinator",
    dates: "September 2024 – December 2025",
  },
  {
    company: "Blufig Digital",
    title: "Technical Content Writer",
    dates: "March 2026 – Present",
  },
];
