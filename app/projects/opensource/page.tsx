import { getBaseUrl } from "@/lib/get-base-url";
import type { Project } from "@/lib/projects-db";

export const dynamic = "force-dynamic";

async function getOpenSourceProjects(): Promise<Project[]> {
  const res = await fetch(
    `${getBaseUrl()}/api/projects?type=opensource`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch open source projects");
  }

  return res.json();
}

export default async function OpenSourceProjects() {
  const projects = await getOpenSourceProjects();

  return (
    <main>
      <h1 className="text-3xl font-bold mb-4 text-gray-900">
        Open Source Projects
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        Filtered with <code className="text-sm">/api/projects?type=opensource</code>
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
              <strong>Tech:</strong> {project.technologies.join(", ")}
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
