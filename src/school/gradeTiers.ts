export type GradeTier = "junior" | "decider" | "senior";
export const tierConfig = {
  junior: {
    title: "Junior Skill Explorer",
    tabs: [
      { path: "dashboard", label: "My Skill Lab" },
      { path: "interests", label: "6 Interest Zones" },
      { path: "games", label: "Brain-Breaker Games" },
      { path: "badges", label: "Skill Badges" },
    ],
  },
  decider: {
    title: "Stream & Career Decider",
    tabs: [
      { path: "dashboard", label: "Skill Lab" },
      { path: "report", label: "Stream Fit Report" },
      { path: "careers", label: "Career Explorer" },
      { path: "games", label: "Brain-Breaker Games" },
    ],
  },
  senior: {
    title: "Exam & College Launchpad",
    tabs: [
      { path: "dashboard", label: "Exam Command" },
      { path: "notebook", label: "Auto-Error Notebook" },
      { path: "revision", label: "Revision Vault" },
      { path: "parallel", label: "Parallel Careers" },
      { path: "bridge", label: "Verified College Bridge" },
    ],
  },
};
export function getGradeTier(grade: number): GradeTier {
  return grade <= 8 ? "junior" : grade <= 10 ? "decider" : "senior";
}
export function canAccessSchoolPage(grade: number, page: string): boolean {
  if (!Number.isInteger(grade) || grade < 6 || grade > 12) return false;
  if (page === "lab" || page === "portfolio") return true;
  if (page === "practice") return grade <= 10;
  return tierConfig[getGradeTier(grade)].tabs.some((tab) => tab.path === page);
}
