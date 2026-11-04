export type ProjectType = "opensource" | "school";

export type Project = {
  id: number;
  title: string;
  description: string;
  type: ProjectType;
  technologies: string[];
};

const projects: Project[] = [
  {
    id: 1,
    title: "WDD 430 Portfolio",
    description:
      "Next.js App Router portfolio with layouts, navigation, and API routes.",
    type: "opensource",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: 2,
    title: "React DOM Practice",
    description:
      "Compared direct DOM updates with React components using Babel standalone.",
    type: "opensource",
    technologies: ["React", "JavaScript", "Babel"],
  },
  {
    id: 3,
    title: "Stripe Tech Stack Research",
    description:
      "Week 01 forum research on Stripe Dashboard frontend, backend, and data layers.",
    type: "school",
    technologies: ["Technical Writing", "Architecture"],
  },
  {
    id: 4,
    title: "CampusShelf Proposal",
    description:
      "Team project proposal for a campus textbook marketplace MVP.",
    type: "school",
    technologies: ["Product Planning", "Full-Stack Requirements"],
  },
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectsByType(type: string): Project[] {
  return projects.filter((project) => project.type === type);
}

export function getProjectById(id: number): Project | undefined {
  return projects.find((project) => project.id === id);
}
