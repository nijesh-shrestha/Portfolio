import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ArchitectureExplorer } from "@/components/architecture-explorer";

export default function EngineeringLabArchitecturePage() {
  return (
    <div className="portfolio-shell">
      <main className="portfolio-page section-container lab-page">
        <Link href="/engineering-lab" className="back-link"><ArrowLeft size={14} /> Back to Engineering Lab</Link>

        <header className="lab-header">
          <div>
            <p className="eyebrow">ENGINEERING LAB / ARCHITECTURE</p>
            <h1>System architecture and failure boundaries.</h1>
          </div>
          <span className="simulated-tag">Conceptual model</span>
        </header>

        <p className="page-lede">
          This view illustrates the expected architecture for a secure review or analysis workflow: browser → gateway → agent → retrieval and model layers, with operational concerns tracked separately.
        </p>

        <ArchitectureExplorer />
      </main>
    </div>
  );
}
