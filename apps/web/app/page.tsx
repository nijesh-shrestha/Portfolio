import Link from "next/link";
import { ArrowRight, Server, Brain, Cloud } from "lucide-react";
import { GridHero } from "@/components/grid-hero";
import { StatusBadge } from "@/components/status-badge";

const features = [
  {
    icon: Server,
    title: "Full-Stack Web",
    description:
      "End-to-end applications with Next.js, FastAPI, and PostgreSQL. Type-safe from database schema to UI.",
    tags: ["Next.js", "FastAPI", "PostgreSQL"],
  },
  {
    icon: Brain,
    title: "AI & Agents",
    description:
      "Production RAG pipelines, autonomous agent loops, and vector search with pgvector and LangGraph.",
    tags: ["RAG", "pgvector", "LangGraph"],
  },
  {
    icon: Cloud,
    title: "DevOps & Cloud",
    description:
      "Zero-downtime deployments with Kubernetes, Helm, and GitHub Actions CI/CD on Azure infrastructure.",
    tags: ["Docker", "Kubernetes", "CI/CD"],
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center overflow-hidden">
        <GridHero />

        <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl">
          {/* Status badge */}
          <StatusBadge />

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
            Full-Stack{" "}
            <span className="text-cyan">AI & DevOps</span>
            <br />
            Engineer
          </h1>

          {/* Subheadline */}
          <p className="text-[#888] text-lg sm:text-xl max-w-xl leading-relaxed">
            Building production-ready AI agents, scalable RAG platforms, and
            cloud infrastructure.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-cyan text-[#0a0a0a] text-sm font-semibold hover:bg-cyan/90 transition-colors"
            >
              View Projects
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/playground"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-white/12 text-sm font-medium text-[#f5f5f5] hover:border-cyan/40 hover:text-cyan transition-colors"
            >
              Try the Playground
            </Link>
          </div>
        </div>
      </section>

      {/* Features section */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="glow-border rounded-lg p-6 bg-[#111] flex flex-col gap-4"
              >
                <div className="w-9 h-9 rounded-md bg-cyan/10 flex items-center justify-center">
                  <Icon size={18} className="text-cyan" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#f5f5f5] mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#888] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                  {feature.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-full border border-white/8 text-[#888] font-mono"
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
    </div>
  );
}
