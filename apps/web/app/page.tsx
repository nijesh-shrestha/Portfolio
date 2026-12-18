import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { ProjectVisual } from "@/components/project-visual";
import { SectionLink } from "@/components/section-link";
import { MotionSurface } from "@/components/motion-surface";
import { MotionSection } from "@/components/motion-section";
import { MotionArticle, MotionGroup } from "@/components/motion-elements";
import { portfolioProjects, principles } from "./content";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="section-label"><span aria-hidden="true">/</span> {children}</p>;
}

const socialLinks = [
  { label: "GitHub", icon: "github", href: "https://github.com/nijesh-shrestha" },
  { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/nijesh-shrestha-0a36a641b/" },
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/nijeshstha_123/" },
  { label: "X", icon: "twitter", href: "https://x.com/nijesh_shrestha" },
] as const;

export default function HomePage() {
  return (
    <div className="portfolio-shell">
      <main>
        <aside className="social-rail" aria-label="Social profiles">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              className="social-placeholder"
              href={social.href}
              target="_blank"
              rel="noreferrer"
              title={`Visit ${social.label} profile`}
              aria-label={`Visit ${social.label} profile`}
            >
              <Image src={`/social/${social.icon}.svg`} alt="" width={20} height={20} />
            </a>
          ))}
          <span className="rail-rule" aria-hidden="true" />
        </aside>
        <aside className="email-rail" aria-label="Email contact">
          <a
            href="mailto:nijeshstha123@gmail.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Email nijeshstha123@gmail.com"
          >
            nijeshstha123@gmail.com
          </a>
          <span className="rail-rule" aria-hidden="true" />
        </aside>
        <MotionSection id="home" className="hero section-container">
          <div className="hero-copy">
            <p className="hero-greeting">Hi, my name is</p>
            <h1 className="hero-name">Nijesh Shrestha</h1>
            <h1 className="hero-description">
              I build modern digital products with a systems-first mindset.
            </h1>
            <p className="hero-description">
              I&apos;m an IT student focused on full-stack software development, AI-powered applications, and reliable backend systems. I enjoy turning practical problems into software and understanding how architecture, performance, and deployment decisions affect real-world systems.
            </p>
            <div className="hero-actions">
              <SectionLink href="/#projects" className="button button-primary">Explore my work <ArrowUpRight size={16} /></SectionLink>
              <SectionLink href="/#about" className="button button-quiet">Learn more</SectionLink>
            </div>
            <p className="hero-meta">IT Student <span>·</span> Nepal <span>·</span> Building in public, one system at a time</p>
          </div>
        </MotionSection>

        <MotionSection id="about" className="section-container content-section inline-about-section">
          <div className="inline-about-layout">
            <div className="inline-about-copy">
              <div className="inline-about-intro">
                <div className="about-intro-block">
                  <SectionLabel>About Me</SectionLabel>
                  <p className="about-kicker">full-stack • ai • devops</p>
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

            <div className="about-visual-stack">
              <div className="about-photo-card" aria-label="Profile photo placeholder">
                <div className="portrait-frame">
                  <div className="portrait-silhouette">
                    <span>NS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        <MotionSection id="projects" className="section-container content-section">
          <SectionLabel>Selected work</SectionLabel>
          <div className="section-heading-row">
            <div><h2>Some things I&apos;ve built.</h2></div>
          </div>
          <MotionGroup className="project-showcase">
            {portfolioProjects.map((project, index) => (
              <MotionArticle className={`project-showcase-item ${index % 2 === 1 ? "project-showcase-item-reverse" : ""}`} key={project.id} id={project.id}>
                <Link href={project.href} className="project-showcase-visual"><MotionSurface><ProjectVisual projectId={project.id} /></MotionSurface></Link>
                <div className="project-showcase-content">
                  <p className="project-showcase-kicker">Featured project / 0{index + 1}</p>
                  <div className="project-title-line"><h3><Link href={project.href}>{project.title}</Link></h3><span className={`project-status ${project.status === "Planned" ? "project-status-muted" : ""}`}>{project.status}</span></div>
                  <p>{project.summary}</p>
                  <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>

                  <div className="project-actions">
                    <Link href={project.href} className="case-study-action">View case study <ArrowUpRight size={14} /></Link>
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
                </div>
              </MotionArticle>
            ))}
          </MotionGroup>
        </MotionSection>

        <MotionSection id="principles" className="section-container content-section about-section">
          <div><SectionLabel>Working principles</SectionLabel><h2>Make the architecture understandable.</h2></div>
          <ul className="principle-list">{principles.map((principle) => <li key={principle}><Check size={16} />{principle}</li>)}</ul>
        </MotionSection>

        <MotionSection id="contact" className="section-container content-section get-in-touch">
          <SectionLabel>Get in touch</SectionLabel>
          <div className="get-in-touch-content">
            <div><h2>Let&apos;s build something useful.</h2><p>Project links, résumé, and contact details will be added as they are configured and verified.</p></div>
            <Link href="contact" className="button button-primary contact-action">Get in touch <ArrowUpRight size={16} /></Link>
          </div>
        </MotionSection>

      </main>
      <footer className="site-footer section-container"><span>© {new Date().getFullYear()} Nijesh Shrestha</span><span className="mono">built with care / no unsupported claims</span></footer>
    </div>
  );
}
