import Link from "next/link";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { MotionSection } from "@/components/motion-section";

const resumeSections = [
  {
    label: "Education",
    title: "IT student",
    description: "Institution, program, dates, and academic focus will be added when confirmed.",
  },
  {
    label: "Experience",
    title: "Engineering experience",
    description: "Verified roles, responsibilities, and dates will be added here.",
  },
  {
    label: "Technical toolkit",
    title: "Tools I work with",
    description: "TypeScript · React · Next.js · FastAPI · PostgreSQL · Redis · Docker · Kubernetes · AI workflows",
  },
];

export default function ResumePage() {
  return (
    <div className="portfolio-shell">
      <main className="portfolio-page section-container resume-page">
        <Link href="/" className="back-link"><ArrowLeft size={14} /> Back home</Link>
        <div className="resume-header">
          <div>
            <p className="eyebrow">RÉSUMÉ / 2026</p>
            <h1>A concise record of the work.</h1>
            <p className="page-lede">This page is ready for verified education, experience, and project evidence. It will stay incomplete rather than fill gaps with assumptions.</p>
          </div>
          <span className="resume-download-placeholder"><Download size={15} /> PDF coming soon</span>
        </div>

        <div className="resume-meta">
          <span><FileText size={14} /> Nijesh Shrestha</span>
          <span className="mono">IT student · Nepal</span>
        </div>

        <div className="resume-sections">
          {resumeSections.map((section, index) => (
            <MotionSection className="resume-row" key={section.label}>
              <span className="resume-number mono">0{index + 1}</span>
              <div><p className="section-label">{section.label}</p><h2>{section.title}</h2><p>{section.description}</p></div>
              <span className="resume-status mono">To be verified</span>
            </MotionSection>
          ))}
        </div>

        <div className="resume-note"><p className="section-label"><span aria-hidden="true">/</span> Document status</p><p>Résumé download and professional links will appear once the source details are configured.</p></div>
      </main>
      <footer className="site-footer section-container"><span>© {new Date().getFullYear()} Nijesh Shrestha</span><span className="mono">built with care / no unsupported claims</span></footer>
    </div>
  );
}
