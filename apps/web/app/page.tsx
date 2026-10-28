import Link from "next/link";
import { ArrowUpRight, Check, ChevronRight, Circle } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { portfolioProjects, principles, workAreas } from "./content";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="section-label"><span aria-hidden="true">/</span> {children}</p>;
}

export default function HomePage() {
  return (
    <div className="portfolio-shell">
      <main>
        <section id="home" className="hero section-container">
          <div className="hero-copy">
            <StatusBadge />
            <p className="eyebrow">FULL-STACK <span>·</span> AI <span>·</span> BACKEND <span>·</span> DEVOPS</p>
            <h1>I build intelligent products and engineer the systems behind them.</h1>
            <p className="hero-description">
              I&apos;m an IT student focused on full-stack software development, AI-powered applications, and reliable backend systems. I enjoy turning practical problems into software and understanding how architecture, performance, and deployment decisions affect real-world systems.
            </p>
            <div className="hero-actions">
              <Link href="#projects" className="button button-primary">Explore my work <ArrowUpRight size={16} /></Link>
              <span className="button button-quiet" aria-label="Résumé link is not configured">Résumé coming soon</span>
            </div>
            <p className="hero-meta">IT Student <span>·</span> Nepal <span>·</span> Building in public, one system at a time</p>
          </div>
          <div className="system-card" aria-label="Engineering workspace overview">
            <div className="system-card-header"><span>workspace / overview</span><span className="live-indicator"><Circle size={7} fill="currentColor" /> live</span></div>
            <div className="system-map">
              <div className="map-line map-line-one" />
              <div className="map-line map-line-two" />
              <div className="map-node map-node-main"><span className="node-pulse" /> product</div>
              <div className="map-node map-node-api">API</div>
              <div className="map-node map-node-ai">AI</div>
              <div className="map-node map-node-infra">infra</div>
            </div>
            <div className="system-card-footer"><span>systems thinking</span><span className="mono">v0.1 / evolving</span></div>
          </div>
        </section>

        <section id="projects" className="section-container content-section">
          <SectionLabel>Selected work</SectionLabel>
          <div className="section-heading-row">
            <div><h2>Projects with a point of view.</h2><p>Early-stage work and experiments built around useful problems, clear boundaries, and honest evidence.</p></div>
            <span className="mono section-count">03 / featured</span>
          </div>
          <div className="project-list">
            {portfolioProjects.map((project, index) => (
              <article className="project-row" key={project.id} id={project.id}>
                <span className="project-index">0{index + 1}</span>
                <div className="project-main">
                  <div className="project-title-line"><h3>{project.title}</h3><span className={`project-status ${project.status === "Planned" ? "project-status-muted" : ""}`}>{project.status}</span></div>
                  <p>{project.summary}</p>
                  <p className="project-role">{project.role}</p>
                  <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <p className="project-architecture"><span>flow</span> {project.architecture}</p>
                </div>
                <Link href={project.href} className="project-link" aria-label={`View ${project.title} details`}><ChevronRight size={20} /></Link>
              </article>
            ))}
          </div>
        </section>

        <section id="lab" className="section-container content-section lab-section">
          <SectionLabel>What I work on</SectionLabel>
          <div className="work-grid">
            {workAreas.map((area) => <article className="work-card" key={area.index}><span className="mono work-index">{area.index}</span><h3>{area.title}</h3><p>{area.description}</p></article>)}
          </div>
          <div className="evidence-panel">
            <div><SectionLabel>Engineering evidence</SectionLabel><h2>Measure the system, not the story.</h2><p>Throughput, latency, error rate, resource use, and failure behavior will live here when experiments are ready to reproduce.</p></div>
            <div className="evidence-empty"><span className="evidence-icon"><Circle size={10} /></span><span>Experiments coming soon</span><span className="mono">no fabricated metrics</span></div>
          </div>
        </section>

        <section id="about" className="section-container content-section about-section">
          <div><SectionLabel>Working principles</SectionLabel><h2>Build useful products. Understand the systems behind them.</h2></div>
          <ul className="principle-list">{principles.map((principle) => <li key={principle}><Check size={16} />{principle}</li>)}</ul>
        </section>

        <section id="contact" className="section-container contact-section">
          <SectionLabel>Next signal</SectionLabel>
          <h2>More details are coming as the work becomes ready to share.</h2>
          <p>Project links, résumé, and contact details will be added when they are configured and verified.</p>
          <span className="contact-placeholder">Contact details coming soon</span>
        </section>
      </main>
      <footer className="site-footer section-container"><span>© {new Date().getFullYear()} Nijesh Shrestha</span><span className="mono">built with care / no unsupported claims</span></footer>
    </div>
  );
}
