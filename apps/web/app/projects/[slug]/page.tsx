import { ArrowLeft, ArrowUpRight, Circle } from "lucide-react";
import { notFound } from "next/navigation";
import { portfolioProjects, type CaseStudySection } from "../../content";
import { ProjectVisual } from "@/components/project-visual";
import { SectionLink } from "@/components/section-link";
import { MotionSection } from "@/components/motion-section";

const fallbackCaseStudySections: CaseStudySection[] = [
  { title: "Problem", description: "The practical problem and why it matters will be documented here." },
  { title: "Solution", description: "The workflow, system boundaries, and major design choices will be added as they are verified." },
  { title: "Architecture", description: "A readable architecture explanation and interactive diagram will be added when the implementation evidence is ready." },
  { title: "Reliability and security", description: "Implemented controls, failure modes, and future work will be recorded here without overstating coverage." },
  { title: "Testing and evaluation", description: "Test methods, evaluation criteria, and limitations are not documented yet." },
  { title: "Results and next steps", description: "Evidence, measurements, and next steps will be added when reproducible results are available." },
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

  const caseStudySections = project.caseStudy ?? fallbackCaseStudySections;

  return (
    <div className="portfolio-shell">
      <main className="portfolio-page section-container case-study-page">
        <SectionLink href="/#projects" className="back-link"><ArrowLeft size={14} /> Back to projects</SectionLink>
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
          {project.githubUrl ? (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="case-study-action">GitHub <ArrowUpRight size={14} /></a>
          ) : (
            <span className="case-study-action is-disabled">GitHub coming soon <ArrowUpRight size={14} /></span>
          )}
          {project.demoUrl ? (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="case-study-action">Live demo <ArrowUpRight size={14} /></a>
          ) : (
            <span className="case-study-action is-disabled">Live demo coming soon <ArrowUpRight size={14} /></span>
          )}
        </div>

        <div className="case-study-overview">
          <div><span className="detail-label">Contribution</span><p>{project.role}</p></div>
          <div><span className="detail-label">System flow</span><p className="mono">{project.architecture}</p></div>
          <div><span className="detail-label">Technology</span><div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
        </div>

        <div className="case-study-sections">
          {caseStudySections.map((section, index) => (
            <MotionSection className="case-study-section" key={section.title}>
              <span className="mono case-study-number">0{index + 1}</span>
              <div><h2>{section.title}</h2><p>{section.description}</p></div>
            </MotionSection>
          ))}
        </div>
      </main>
      <footer className="site-footer section-container"><span>© {new Date().getFullYear()} Nijesh Shrestha</span><span className="mono">built with care / no unsupported claims</span></footer>
    </div>
  );
}
