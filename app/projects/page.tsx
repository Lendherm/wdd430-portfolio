import { getBaseUrl } from "@/lib/get-base-url";
import type { Project } from "@/lib/projects-db";

export const dynamic = "force-dynamic";

async function getProjects(): Promise<Project[]> {
  const res = await fetch(`${getBaseUrl()}/api/projects`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch projects");
  }

  return res.json();
}

export default async function ProjectsOverview() {
  const projects = await getProjects();

  return (
    <main>
      <h1 className="text-3xl font-bold mb-4 text-gray-900">Projects Overview</h1>
      <p className="text-lg text-gray-700 mb-6">
        Data loaded from <code className="text-sm">/api/projects</code>. Use the
        links above to filter by category.
      </p>
      <ul className="space-y-4">
        {projects.map((project) => (
          <li
            key={project.id}
            className="rounded border-l-4 border-blue-600 bg-gray-50 p-4"
          >
            <h2 className="text-xl font-bold text-gray-900">{project.title}</h2>
            <p className="text-gray-700 mt-1">{project.description}</p>
            <p className="text-sm text-gray-600 mt-2">
              <strong>Type:</strong> {project.type} ·{" "}
              <strong>Tech:</strong> {project.technologies.join(", ")}
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
