import Link from "next/link";
import { ArrowRight, Server, Brain, Cloud, Mail, MapPin, User, Code2, Rocket } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { ProjectCard } from "@/components/project-card";
import { Playground } from "@/components/playground";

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
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error("Failed to fetch projects");
    return res.json();
  } catch {
    return [];
  }
}

const features = [
  {
    icon: Server,
    title: "Full-Stack Web",
    description: "End-to-end applications with Next.js, FastAPI, and PostgreSQL. Type-safe from database schema to UI.",
    tags: ["Next.js", "FastAPI", "PostgreSQL"],
    color: "cyan"
  },
  {
    icon: Brain,
    title: "AI & Agents",
    description: "Production RAG pipelines, autonomous agent loops, and vector search with pgvector and LangGraph.",
    tags: ["RAG", "pgvector", "LangGraph"],
    color: "purple"
  },
  {
    icon: Cloud,
    title: "DevOps & Cloud",
    description: "Zero-downtime deployments with Kubernetes, Helm, and GitHub Actions CI/CD on Azure infrastructure.",
    tags: ["Docker", "Kubernetes", "CI/CD"],
    color: "cyan"
  },
];

export default async function HomePage() {
  const projects = await getProjects();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section id="home" className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center overflow-hidden">
        {/* Landscape Placeholder */}
        <div className="absolute inset-0 z-0 opacity-40 bg-[url('/Gemini_Generated_Image_umpi2eumpi2eumpi.jpeg')] bg-cover bg-center"></div>
        <div className="absolute inset-0 z-0 opacity-20 bg-gradient-to-b from-background/50 via-background/20 to-background"></div>

        <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl">
          <StatusBadge />
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-tight text-foreground font-heading">
            Full-Stack{" "}
            <span className="text-primary">AI & DevOps</span>
            <br />
            Engineer
          </h1>
          <p className="text-foreground/80 text-lg sm:text-xl max-w-xl leading-relaxed">
            Building production-ready AI agents, scalable RAG platforms, and
            cloud infrastructure.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
            <Link
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              View Projects
              <ArrowRight size={14} />
            </Link>
            <Link
              href="#playground"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-sm font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
            >
              Try the Playground
            </Link>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-4xl mx-auto px-6 py-24 scroll-mt-14">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-foreground flex items-center gap-3 font-heading">
            <Rocket className="text-primary" /> Featured Projects
          </h2>
          <p className="text-foreground/70 mt-2 text-sm">
            A selection of production-grade projects spanning AI, full-stack web, and DevOps infrastructure.
          </p>
        </div>
        {projects.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-12 text-center">
            <p className="text-foreground/70 text-sm">Backend is offline. Start the API to load projects.</p>
            <p className="text-xs text-foreground/50 mt-1 font-mono">docker compose up</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>

      {/* Skills Section */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-24 scroll-mt-14">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-foreground flex items-center justify-center gap-3 font-heading">
            <Code2 className="text-primary" /> Technical Expertise
          </h2>
          <p className="text-foreground/70 mt-2 text-sm max-w-2xl mx-auto">
            Specialized in building robust, scalable systems at the intersection of AI development and cloud operations.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-3xl p-8 bg-card flex flex-col gap-4 border border-border shadow-[0_4px_12px_rgba(93,74,65,0.05)] hover:shadow-[0_12px_24px_rgba(255,158,71,0.15)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-primary/30"
              >
                <div className="w-14 h-14 rounded-3xl bg-primary/10 flex items-center justify-center transform hover:rotate-12 transition-transform duration-300">
                  <Icon size={28} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                  {feature.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-full border border-border text-foreground/60 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Playground Section */}
      <section id="playground" className="py-24 bg-card border-y border-border scroll-mt-14">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <h2 className="text-3xl font-bold text-foreground flex items-center gap-3 font-heading">
            <Brain className="text-primary" /> AI Playground
          </h2>
          <p className="text-foreground/70 mt-2 text-sm">
            Interact with my portfolio through an AI assistant powered by a RAG pipeline.
          </p>
        </div>
        <Playground />
      </section>

      {/* About Section */}
      <section id="about" className="max-w-4xl mx-auto px-6 py-24 scroll-mt-14">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-foreground flex items-center gap-3 font-heading">
            <User className="text-primary" /> About Me
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-foreground/70 leading-relaxed">
            <p>
              I am a Full-Stack AI & DevOps Engineer dedicated to building intelligent systems that scale. My journey started at the intersection of web development and system architecture, which naturally evolved into a passion for production-grade AI applications.
            </p>
            <p>
              Whether it&apos;s architecting a complex RAG pipeline with LangGraph or optimizing a Kubernetes cluster for high availability, I thrive on solving difficult technical challenges that bridge the gap between AI research and production reality.
            </p>
            <div className="flex items-center gap-4 text-primary pt-4">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">3+</span>
                <span className="text-xs uppercase tracking-wider">Years Experience</span>
              </div>
              <div className="w-px h-10 bg-border mx-2" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-foreground">15+</span>
                <span className="text-xs uppercase tracking-wider">Projects Shipped</span>
              </div>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-[2rem] blur-xl transition duration-1000 group-hover:bg-primary/40"></div>
            <div className="relative aspect-square rounded-[2rem] bg-card border-2 border-border flex items-center justify-center overflow-hidden shadow-inner p-2">
               <div className="w-full h-full rounded-[1.5rem] border-2 border-dashed border-primary/20 flex items-center justify-center">
                 {/* Placeholder for Profile Image */}
                 <User size={80} className="text-primary/20" />
               </div>
               <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-background/90 backdrop-blur-md border border-border/50">
                 <p className="text-xs font-mono text-primary truncate">nijesh_shrestha.init()</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-4xl mx-auto px-6 py-24 mb-24 scroll-mt-14">
        <div className="rounded-3xl bg-card border border-border p-8 md:p-16 text-center relative overflow-hidden">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-heading">Let&apos;s build something great</h2>
          <p className="text-foreground/70 max-w-xl mx-auto mb-10">
            Currently open to new opportunities and collaborations on AI, Cloud, and full-stack projects.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="mailto:your.email@example.com"
              className="flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/20 text-foreground hover:bg-primary/20 transition-colors"
            >
              <Mail size={18} className="text-primary" />
              <span>Email Me</span>
            </a>
            <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-secondary/10 border border-secondary/20 text-foreground">
              <MapPin size={18} className="text-secondary" />
              <span>Remote / Worldwide</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
