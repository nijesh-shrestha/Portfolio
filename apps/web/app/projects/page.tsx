import { ProjectCard } from "@/components/project-card";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

interface Project {
  id: string;
  title: string;
  tagline: string;
  tech_stack: Record<string, string[]>;
  architecture: string;
  highlights: string[];
  links: {
    github: string;
    live_demo: string;
    architecture_diagram?: string;
  };
}

async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch(`${API_URL}/api/v1/projects`, {
      next: { revalidate: 60 }, // revalidate every 60s
    });
    if (!res.ok) throw new Error("Failed to fetch projects");
    return res.json();
  } catch {
    // Return empty array if backend is unreachable during build/dev
    return [];
  }
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="max-w-4xl mx-auto px-6 pt-28 pb-24">
      {/* Page header */}
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-[#f5f5f5]">Projects</h1>
        <p className="text-[#888] mt-2 text-sm">
          A selection of production-grade projects spanning AI, full-stack web,
          and DevOps infrastructure.
        </p>
      </div>

      {/* Project list */}
      {projects.length === 0 ? (
        <div className="rounded-lg border border-white/8 bg-[#111] p-12 text-center">
          <p className="text-[#888] text-sm">
            Backend is offline. Start the API to load projects.
          </p>
          <p className="text-xs text-[#555] mt-1 font-mono">
            docker compose up
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
