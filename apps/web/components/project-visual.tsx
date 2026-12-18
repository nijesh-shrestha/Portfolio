import { BadgeCheck, CalendarCheck, GitPullRequest, Network, QrCode, ReceiptText, ScanLine, Search, UtensilsCrossed } from "lucide-react";

export function ProjectVisual({ projectId }: { projectId: string }) {
  if (projectId === "securepipeline") {
    return (
      <div className="project-visual project-visual-pipeline" aria-label="Illustration of the SecurePipeline review workflow">
        <div className="visual-window-bar"><span /><span /><span /><small>securepipeline / review-flow</small></div>
        <div className="pipeline-visual">
          <div className="visual-node visual-node-pr"><GitPullRequest size={16} /><span>pull request</span></div>
          <div className="visual-connector" />
          <div className="visual-node visual-node-agent"><Network size={16} /><span>AI review</span></div>
          <div className="visual-connector" />
          <div className="visual-node visual-node-check"><ScanLine size={16} /><span>checks</span></div>
        </div>
        <div className="visual-caption mono">validate → review → ship</div>
      </div>
    );
  }

  if (projectId === "tabletap") {
    return (
      <div className="project-visual project-visual-tabletap" aria-label="Illustration of the TableTap QR ordering workflow">
        <div className="visual-window-bar"><span /><span /><span /><small>tabletap / order-flow</small></div>
        <div className="pipeline-visual">
          <div className="visual-node"><QrCode size={16} /><span>scan qr</span></div>
          <div className="visual-connector" />
          <div className="visual-node"><UtensilsCrossed size={16} /><span>menu</span></div>
          <div className="visual-connector" />
          <div className="visual-node"><ReceiptText size={16} /><span>order</span></div>
        </div>
        <div className="visual-caption mono">scan → order → serve</div>
      </div>
    );
  }

  return (
    <div className="project-visual project-visual-marketplace" aria-label="Illustration of the KaamSathi booking workflow">
      <div className="visual-window-bar"><span /><span /><span /><small>kaamsathi / booking-flow</small></div>
      <div className="pipeline-visual">
        <div className="visual-node"><Search size={16} /><span>discover</span></div>
        <div className="visual-connector" />
        <div className="visual-node"><BadgeCheck size={16} /><span>verified pro</span></div>
        <div className="visual-connector" />
        <div className="visual-node"><CalendarCheck size={16} /><span>booking</span></div>
      </div>
      <div className="visual-caption mono">discover → book → review</div>
    </div>
  );
}
