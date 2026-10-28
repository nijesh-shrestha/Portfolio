import Link from "next/link";
import { ArrowUpRight, Check, ChevronRight, Circle } from "lucide-react";
import { StatusBadge } from "@/components/status-badge";
import { ProjectVisual } from "@/components/project-visual";
import { portfolioProjects, principles } from "./content";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="section-label"><span aria-hidden="true">/</span> {children}</p>;
}

const socialLinks = [
  { label: "LinkedIn", mark: "in" },
  { label: "Instagram", mark: "ig" },
  { label: "Facebook", mark: "f" },
  { label: "Twitter", mark: "x" },
  { label: "GitHub", mark: "gh" },
];

export default function HomePage() {
  return (
    <div className="portfolio-shell">
      <main>
        <aside className="social-rail" aria-label="Social profiles">
          {socialLinks.map((social) => (
            <span
              key={social.label}
              className="social-placeholder"
              title={`${social.label} link coming soon`}
              aria-label={`${social.label} link coming soon`}
            >
              {social.mark}
            </span>
          ))}
          <span className="rail-rule" aria-hidden="true" />
        </aside>
        <aside className="email-rail" aria-label="Email contact">
          <span>Email coming soon</span>
          <span className="rail-rule" aria-hidden="true" />
        </aside>
        <section id="home" className="hero section-container">
          <div className="hero-copy">
            <StatusBadge />
            <p className="hero-greeting">Hi, my name is</p>
            <h1>Nijesh Shrestha</h1>
            <p className="hero-tagline">Full-stack • AI • DevOps</p>
            <p className="hero-description">
              I build modern digital products with a systems-first mindset.
            </p>
            <p className="hero-description">
              I&apos;m an IT student focused on full-stack software development, AI-powered applications, and reliable backend systems. I enjoy turning practical problems into software and understanding how architecture, performance, and deployment decisions affect real-world systems.
            </p>
            <div className="hero-actions">
              <Link href="#projects" className="button button-primary">Explore my work <ArrowUpRight size={16} /></Link>
              <Link href="#about" className="button button-quiet">Learn more</Link>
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

        <section id="about" className="section-container content-section inline-about-section">
          <div className="inline-about-layout">
            <div className="inline-about-copy">
              <div className="inline-about-intro">
                <div className="about-intro-block">
                  <SectionLabel>About</SectionLabel>
                  <p className="about-kicker">full-stack • ai • systems</p>
                  <p className="about-lead">
                    I&apos;m Nijesh Shrestha, an IT student in Nepal building software
                    that sits at the intersection of product thinking, backend
                    engineering, and AI-enabled workflows.
                  </p>
                  <p className="about-support">
                    I enjoy turning practical problems into reliable systems — from
                    interfaces people can use to the architecture, performance, and
                    deployment choices that keep those products dependable over time.
                  </p>
                </div>
              </div>
            </div>

            <div className="about-visual-stack">
              <div className="about-photo-card" aria-label="Profile photo placeholder">
                <div className="portrait-frame">
                  <div className="portrait-silhouette">
                    <span>NS</span>
                  </div>
                </div>
              </div>

              <div className="techstack-panel">
                <p className="section-label"><span aria-hidden="true">/</span> Tech stack</p>
                <div className="techstack-list">
                  {[
                    "TypeScript",
                    "React",
                    "Next.js",
                    "Node.js",
                    "Python",
                    "FastAPI",
                    "PostgreSQL",
                    "Docker",
                    "GitHub Actions",
                    "AI workflows",
                  ].map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section-container content-section">
          <SectionLabel>Selected work</SectionLabel>
          <div className="section-heading-row">
            <div><h2>Projects with a point of view.</h2><p>Early-stage work and experiments built around useful problems, clear boundaries, and honest evidence.</p></div>
            <span className="mono section-count">03 / featured</span>
          </div>
          <div className="project-list project-feature-list">
            {portfolioProjects.map((project, index) => (
              <article className="project-row" key={project.id} id={project.id}>
                <Link href={project.href} className="project-feature-visual"><ProjectVisual projectId={project.id} /><span className="project-index">0{index + 1}</span></Link>
                <div className="project-main">
                  <div className="project-title-line"><h3><Link href={project.href}>{project.title}</Link></h3><span className={`project-status ${project.status === "Planned" ? "project-status-muted" : ""}`}>{project.status}</span></div>
                  <p>{project.summary}</p>
                  <p className="project-role">{project.role}</p>
                  <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <p className="project-architecture"><span>flow</span> {project.architecture}</p>
                  <div className="project-actions"><Link href={project.href} className="case-study-action">View case study <ArrowUpRight size={14} /></Link><span className="case-study-action is-disabled">GitHub coming soon <ArrowUpRight size={14} /></span><span className="case-study-action is-disabled">Live demo coming soon <ArrowUpRight size={14} /></span></div>
                </div>
                <Link href={project.href} className="project-link" aria-label={`View ${project.title} details`}><ChevronRight size={20} /></Link>
              </article>
            ))}
          </div>
        </section>

        <section id="principles" className="section-container content-section about-section">
          <div><SectionLabel>Working principles</SectionLabel><h2>Make the architecture understandable.</h2></div>
          <ul className="principle-list">{principles.map((principle) => <li key={principle}><Check size={16} />{principle}</li>)}</ul>
        </section>

        <section id="resume" className="section-container content-section resume-preview">
          <SectionLabel>Resume</SectionLabel>
          <div className="resume-preview-shell">
            <div className="resume-preview-copy">
              <h2>My background, in a concise view.</h2>
              <p>
                I&apos;m building practical software across product, backend systems, AI workflows, and deployment thinking. This résumé snapshot keeps the focus on what is real, useful, and ready to share.
              </p>
              <div className="hero-actions">
                <Link href="/resume" className="button button-primary">View résumé <ArrowUpRight size={16} /></Link>
                <span className="button button-quiet" aria-label="Resume PDF not available yet">PDF coming soon</span>
              </div>
            </div>

            <div className="resume-mini-grid">
              <div className="resume-mini-card">
                <span className="mono">Focus</span>
                <strong>Full-stack</strong>
                <small>Product + systems</small>
              </div>
              <div className="resume-mini-card">
                <span className="mono">Specialty</span>
                <strong>AI &amp; backend</strong>
                <small>Workflow design</small>
              </div>
              <div className="resume-mini-card">
                <span className="mono">Location</span>
                <strong>Nepal</strong>
                <small>Remote-friendly</small>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-container content-section get-in-touch">
          <SectionLabel>Get in touch</SectionLabel>
          <div className="get-in-touch-content">
            <div><h2>Let&apos;s build something useful.</h2><p>Project links, résumé, and contact details will be added as they are configured and verified.</p></div>
            <span className="contact-placeholder">Contact details coming soon</span>
          </div>
        </section>

      </main>
      <footer className="site-footer section-container"><span>© {new Date().getFullYear()} Nijesh Shrestha</span><span className="mono">built with care / no unsupported claims</span></footer>
    </div>
  );
}
