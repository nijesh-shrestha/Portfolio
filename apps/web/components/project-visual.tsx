import { BadgeCheck, CalendarCheck, GitPullRequest, ImageIcon, Network, ScanLine, Search } from "lucide-react";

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

  if (projectId === "visionx") {
    return (
      <div className="project-visual project-visual-vision" aria-label="Illustration of the VisionX media analysis workflow">
        <div className="visual-window-bar"><span /><span /><span /><small>visionx / analysis</small></div>
        <div className="vision-visual">
          <div className="vision-frame"><ImageIcon size={28} /><span>media input</span><i /></div>
          <div className="vision-scan"><span /><span /><span /></div>
          <div className="vision-result"><ScanLine size={16} /><span>signals</span><strong>?</strong></div>
        </div>
        <div className="visual-caption mono">input → inspect → explain</div>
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
