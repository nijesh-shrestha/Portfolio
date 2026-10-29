export type ProjectStatus = "In progress" | "Planned";

export interface PortfolioProject {
  id: string;
  title: string;
  status: ProjectStatus;
  summary: string;
  role: string;
  stack: string[];
  architecture: string;
  href: string;
  githubUrl?: string;
  demoUrl?: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "securepipeline",
    title: "SecurePipeline",
    status: "In progress",
    summary:
      "AI-assisted pull-request review and DevSecOps workflows designed to make software delivery safer and easier to inspect.",
    role: "Role and contribution details to be verified.",
    stack: ["Next.js", "FastAPI", "Redis", "PostgreSQL", "Kubernetes", "Helm"],
    architecture: "Web UI → gateway → AI agent → events, data, and deployment infrastructure",
    href: "/projects/securepipeline",
  },
  {
    id: "visionx",
    title: "VisionX",
    status: "In progress",
    summary:
      "AI-assisted media and digital-trust analysis exploring how useful signals can be extracted from visual inputs.",
    role: "Role and contribution details to be verified.",
    stack: ["AI workflows", "Media analysis", "FastAPI", "Evaluation"],
    architecture: "Media input → analysis workflow → interpretable findings",
    href: "/projects/visionx",
  },
  {
    id: "performance-lab",
    title: "Performance & Reliability Lab",
    status: "Planned",
    summary:
      "A reproducible workspace for measuring throughput, latency, resource use, and failure behavior in real systems.",
    role: "Planned project; implementation and results are not available yet.",
    stack: ["Benchmarks", "Observability", "Failure testing", "CI"],
    architecture: "Workload → instrumented service → measurements → repeatable report",
    href: "/projects/performance-lab",
  },
];

export const workAreas = [
  {
    index: "01",
    title: "Build useful products",
    description:
      "Full-stack applications and user-facing workflows that turn practical problems into clear software.",
  },
  {
    index: "02",
    title: "Engineer backends",
    description:
      "APIs, data models, queues, caching, and system boundaries designed to stay understandable as they grow.",
  },
  {
    index: "03",
    title: "Improve reliability",
    description:
      "Testing, deployment, performance measurement, and operational visibility grounded in evidence.",
  },
];

export const principles = [
  "Build useful products around real problems.",
  "Make architecture and trade-offs understandable.",
  "Measure performance rather than making unsupported claims.",
  "Design for reliability, security, and maintainability.",
];
