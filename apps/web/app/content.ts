export type ProjectStatus = "In progress" | "Planned";

export interface CaseStudySection {
  title: string;
  description: string;
}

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
  caseStudy?: CaseStudySection[];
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
    githubUrl: "https://github.com/nijesh-shrestha/SecurePipeline",
  },
  {
    id: "rest2",
    title: "Rest2",
    status: "In progress",
    summary:
      "A QR-powered restaurant table management and ordering platform for guests, kitchen, waiters, cashiers, and admins.",
    role:
      "Built the full-stack platform: guest QR ordering, real-time kitchen and staff boards, table sessions, role-based access, and admin management.",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Express 5",
      "Prisma",
      "PostgreSQL",
      "Socket.IO",
      "Docker",
    ],
    architecture:
      "Guest QR scan → React client → Express API + Socket.IO → Prisma/PostgreSQL → live staff boards",
    href: "/projects/rest2",
    githubUrl: "https://github.com/nijesh-shrestha/rest2",
    caseStudy: [
      {
        title: "Problem",
        description:
          "Restaurants often run ordering and table service on paper tickets and memory, which makes it hard to know which table ordered what, keep kitchen and waiters in sync, and track payments and table status during busy service.",
      },
      {
        title: "Solution",
        description:
          "Rest2 lets guests scan a table QR to open that table's menu, order without an account, and follow progress from pending to served while paying online via eSewa or at the counter. Kitchen, waiter, cashier, and admin boards share the same live orders, with table sessions, role-based access, menu and category management, and printable QR codes.",
      },
      {
        title: "Architecture",
        description:
          "A React 19 and Vite client talks to an Express 5 API backed by Prisma and PostgreSQL. Socket.IO pushes order and session updates to customer, kitchen, waiter, and cashier screens in real time. JWT authentication with role-based guards protects staff routes, Cloudinary stores menu images, and node-cron closes expired table sessions.",
      },
      {
        title: "Reliability and security",
        description:
          "JWT authentication with role-based route guards for admin, kitchen, waiter, and cashier access, Zod request validation, Helmet headers, an optional restaurant Wi-Fi IP restriction middleware, table-session lifecycle handling, and Docker Compose deployment for the web and API services.",
      },
      {
        title: "Testing and evaluation",
        description:
          "The project does not have an automated test suite yet; verification so far is manual across the guest ordering flow, staff boards, and role-based access. Automated coverage is a planned next step.",
      },
      {
        title: "Results and next steps",
        description:
          "The guest ordering flow, live kitchen and staff boards, admin management, table sessions, and Docker setup are implemented. Next steps include automated tests, production deployment, and end-to-end verification of online payments.",
      },
    ],
  },
  {
    id: "houseservice",
    title: "HouseService",
    status: "In progress",
    summary:
      "A hybrid local-services marketplace connecting customers with verified individual professionals and businesses across Nepal.",
    role:
      "Designed and built the full-stack MVP: marketplace discovery, provider verification, booking and quotation workflows, payments, and admin operations.",
    stack: [
      "Next.js",
      "TypeScript",
      "Express",
      "PostgreSQL/PostGIS",
      "Prisma",
      "Redis",
      "Stripe",
      "Docker",
    ],
    architecture:
      "Next.js client → Express API → PostgreSQL/PostGIS + Redis → payments & notifications",
    href: "/projects/houseservice",
    demoUrl: "https://kaamsathi-web.onrender.com",
    githubUrl: "https://github.com/nijesh-shrestha/HouseService",
    caseStudy: [
      {
        title: "Problem",
        description:
          "Finding reliable local service professionals in Nepal is fragmented across informal referrals, phone calls, and unverified listings. Customers lack transparent pricing, availability, and accountability, while independent professionals and small businesses lack structured tools to publish services, manage bookings, and get paid.",
      },
      {
        title: "Solution",
        description:
          "HouseService is a hybrid marketplace supporting both instant bookings and quotation-based requests. Customers discover services by category and service area, compare providers, book or request quotes, track jobs, pay, and leave reviews. Providers and businesses manage services, availability, technicians, bookings, and payouts from role-specific workspaces.",
      },
      {
        title: "Architecture",
        description:
          "A Next.js frontend talks to an Express API organized as a modular monolith. PostgreSQL with PostGIS stores marketplace, location, and booking data through Prisma, Redis backs sessions and a BullMQ notification worker, and payment and messaging providers sit behind adapters. Role-based access control separates customer, provider, technician, business, and admin capabilities.",
      },
      {
        title: "Reliability and security",
        description:
          "Phone OTP authentication with session revocation, role-based authorization, provider document verification, audited admin actions, Stripe webhook signature and replay checks, startup environment validation, readiness checks, graceful shutdown, and retryable notification delivery with exponential backoff.",
      },
      {
        title: "Testing and evaluation",
        description:
          "Database-backed integration tests cover authentication, catalog, bookings, quotations, payments, reviews, messaging, technician assignment, business membership, and admin workflows. A separate security suite covers phone validation, webhook signatures, and gateway boundaries, and both run in CI against a migrated PostGIS schema.",
      },
      {
        title: "Results and next steps",
        description:
          "The backend MVP is implemented and tested, and the web client is integrated for the core customer and provider journeys. Next steps are the remaining admin surfaces, live Stripe onboarding and production webhooks, monitoring and backups, and staging verification of payment and notification providers.",
      },
    ],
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
