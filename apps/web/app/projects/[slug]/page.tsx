import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Circle } from "lucide-react";
import { notFound } from "next/navigation";
import { portfolioProjects } from "../../content";
import { ProjectVisual } from "@/components/project-visual";
import { MotionSection } from "@/components/motion-section";

const caseStudySections = [
  ["Problem", "The practical problem and why it matters will be documented here."],
  ["Solution", "The workflow, system boundaries, and major design choices will be added as they are verified."],
  ["Architecture", "A readable architecture explanation and interactive diagram will be added when the implementation evidence is ready."],
  ["Reliability and security", "Implemented controls, failure modes, and future work will be recorded here without overstating coverage."],
  ["Testing and evaluation", "Test methods, evaluation criteria, and limitations are not documented yet."],
  ["Results and next steps", "Evidence, measurements, and next steps will be added when reproducible results are available."],
];

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({ slug: project.id }));
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = portfolioProjects.find((item) => item.id === slug);

  if (!project) notFound();

  return (
    <div className="portfolio-shell">
      <main className="portfolio-page section-container case-study-page">
        <Link href="/#projects" className="back-link"><ArrowLeft size={14} /> Back to projects</Link>
        <div className="case-study-header">
          <div>
            <p className="eyebrow">CASE STUDY / {project.id.toUpperCase()}</p>
            <h1>{project.title}</h1>
            <p className="page-lede">{project.summary}</p>
          </div>
          <span className={`project-status ${project.status === "Planned" ? "project-status-muted" : ""}`}>
            <Circle size={7} fill="currentColor" /> {project.status}
          </span>
        </div>
        <ProjectVisual projectId={project.id} />

        <div className="case-study-actions">
          <span className="case-study-action is-disabled">GitHub coming soon <ArrowUpRight size={14} /></span>
          <span className="case-study-action is-disabled">Live demo coming soon <ArrowUpRight size={14} /></span>
        </div>

        <div className="case-study-overview">
          <div><span className="detail-label">Contribution</span><p>{project.role}</p></div>
          <div><span className="detail-label">System flow</span><p className="mono">{project.architecture}</p></div>
          <div><span className="detail-label">Technology</span><div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
        </div>

        <div className="case-study-sections">
          {caseStudySections.map(([title, description], index) => (
            <MotionSection className="case-study-section" key={title}>
              <span className="mono case-study-number">0{index + 1}</span>
              <div><h2>{title}</h2><p>{description}</p></div>
            </MotionSection>
          ))}
        </div>
      </main>
      <footer className="site-footer section-container"><span>© {new Date().getFullYear()} Nijesh Shrestha</span><span className="mono">built with care / no unsupported claims</span></footer>
    </div>
  );
}
