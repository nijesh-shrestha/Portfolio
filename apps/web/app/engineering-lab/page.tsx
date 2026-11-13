import Link from "next/link";
import { ArrowRight, ArrowUpRight, Gauge, Network, ShieldCheck } from "lucide-react";
import { MotionGroup, MotionLink } from "@/components/motion-elements";

const labHighlights = [
  {
    title: "Architecture explorer",
    description: "Trace how user requests move through the review workflow, retrieval layer, and operational infrastructure.",
    href: "/engineering-lab/architecture",
    icon: Network,
  },
  {
    title: "Performance lab",
    description: "Explore a simulated benchmark view for throughput, latency, and resilience without overstating real-world measurements.",
    href: "/engineering-lab/performance",
    icon: Gauge,
  },
  {
    title: "Reliability posture",
    description: "Check which safeguards are in place, which remain planned, and how the system is expected to fail gracefully.",
    href: "/engineering-lab/architecture",
    icon: ShieldCheck,
  },
];

export default function EngineeringLabPage() {
  return (
    <div className="portfolio-shell">
      <main className="portfolio-page section-container lab-page">
        <Link href="/" className="back-link"><ArrowRight size={14} /> Back to home</Link>

        <header className="lab-header">
          <div>
            <p className="eyebrow">ENGINEERING LAB / SYSTEMS</p>
            <h1>How the work is designed to hold together.</h1>
          </div>
          <span className="simulated-tag">Conceptual / wip</span>
        </header>

        <p className="page-lede">
          This area explains the system behind the product: request flow, architecture boundaries, operational posture, and the kinds of measurements that matter when a platform is still evolving.
        </p>

        <MotionGroup className="lab-grid">
          {labHighlights.map(({ title, description, href, icon: Icon }) => (
            <MotionLink href={href} key={title} className="lab-card">
              <div className="lab-card-top">
                <span className="lab-icon"><Icon size={16} /></span>
                <span className="mono">lab / {title.toLowerCase().replace(/\s+/g, "-")}</span>
              </div>
              <h2>{title}</h2>
              <p>{description}</p>
              <span className="read-more">Open section <ArrowUpRight size={14} /></span>
            </MotionLink>
          ))}
        </MotionGroup>

        <section className="lab-summary">
          <div>
            <p className="section-label"><span aria-hidden="true">/</span> Operating view</p>
            <h2>Think in layers, not magic.</h2>
          </div>
          <ul className="lab-summary-list">
            <li>Requests flow through a clear gateway boundary instead of relying on hidden business logic.</li>
            <li>AI behavior is treated as a component with explicit dependencies and failure modes.</li>
            <li>Performance and reliability are treated as design artifacts, not marketing copy.</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
