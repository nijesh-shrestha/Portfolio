# Portfolio Website Specification — Full-Stack, AI & DevOps Engineering Lab

> **Purpose:** Give this document to Claude as the implementation brief for building my personal developer portfolio.
>
> **Important:** Treat this as the product specification. Make sensible implementation decisions where details are missing, but do not invent project achievements, benchmark results, credentials, employment, publications, or other achievements. Use clearly labeled placeholders where factual information is not provided.

---

## 1. Project Goal

Build a polished, responsive personal portfolio for an IT bachelor’s student in Nepal who is focused on:

- Full-stack product development
- Backend engineering and system design
- AI-powered applications and integrations
- DevOps, CI/CD, containers, and cloud deployment
- Performance, reliability, and observability

The portfolio has two equally important audiences:

1. **International software engineering recruiters** — they should quickly understand what I can build, how I think, and how to inspect working demos and source code.
2. **Master’s admissions committees** — they should be able to understand my technical foundations, projects, problem-solving approach, and academic direction.

The site should feel like an **engineering workspace**, not a generic student portfolio or a flashy agency landing page.

### Core positioning

**Primary headline:**

> I build intelligent products and engineer the systems behind them.

**Supporting statement:**

> I’m an IT student focused on full-stack software development, AI-powered applications, and reliable backend systems. I enjoy turning practical problems into software and understanding how architecture, performance, and deployment decisions affect real-world systems.

**Brand principle:**

> Build useful products. Understand the systems behind them. Measure what makes them better.

These are draft copy suggestions. Keep the writing concise, natural, credible, and easy to update.

---

## 2. Design Direction

### Visual concept: Dark Engineering Lab

The interface should feel like a clean technical workstation: calm, precise, confident, and readable. Use a dark neutral base, lime accents, thin borders, restrained motion, and occasional monospace labels.

### Suggested design tokens

Use CSS variables or the framework’s theme system so the palette can be changed centrally.

| Token | Suggested value | Purpose |
|---|---|---|
| Obsidian | `#101310` | Main page background |
| Graphite | `#191E19` | Cards and elevated surfaces |
| Acid lime | `#C5F36A` | Primary accent and active states |
| Warm white | `#F1F3ED` | Main text |
| Muted sage | `#A2ABA0` | Secondary text |
| Border gray | `#303830` | Borders and dividers |

Use a high-contrast lime only for meaningful emphasis. Do not make every element bright green.

### Typography

- Primary: Geist Sans or Inter
- Code and technical labels: JetBrains Mono
- Use a clear type scale, comfortable line lengths, and readable body text.
- Avoid excessive uppercase text, giant headings on every section, and overly dense paragraphs.

### Layout and interaction

- Responsive from small mobile screens to large desktop screens.
- Use a centered content container with a sensible maximum width.
- Keep spacing consistent and give content room to breathe.
- Prefer simple, purposeful animations over constant movement.
- Support reduced-motion preferences.
- Use visible focus states and semantic HTML.
- Make links and buttons distinguishable without relying on color alone.
- Avoid fake terminal animations, decorative loading screens, cursor-following effects, and unnecessary 3D effects.

---

## 3. Recommended Technology Stack

Use current stable versions compatible with each other at implementation time.

- **Framework:** Next.js with App Router
- **Language:** TypeScript with strict type checking
- **Styling:** Tailwind CSS
- **UI:** Small reusable React components; do not install a large component library without a clear need
- **Architecture diagrams:** React Flow (`@xyflow/react`)
- **Charts:** Recharts or another lightweight accessible charting option
- **Project content:** MDX or typed data files for case studies and technical notes
- **Validation:** Zod where validation is useful
- **Testing:** Vitest for unit/component logic and Playwright for important end-to-end flows
- **CI:** GitHub Actions
- **Deployment:** Vercel or another compatible platform

Do not add a backend, database, authentication, or CMS to the first version. This is primarily a content-driven portfolio. Use local typed data and MDX initially.

Before implementing, check package compatibility and follow the current official documentation. Avoid unnecessary dependencies.

---

## 4. Information Architecture

Build the following pages and routes.

| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Positioning, featured projects, key strengths, calls to action |
| `/projects` | Projects | Searchable/filterable project overview |
| `/projects/securepipeline` | SecurePipeline case study | Architecture, workflows, trade-offs, evidence |
| `/projects/visionx` | VisionX case study | AI/media analysis workflow, limitations, evaluation |
| `/projects/performance-lab` | Performance & Reliability Lab | Benchmark methodology and reproducible experiments |
| `/engineering-lab` | Engineering Lab | Backend, performance, reliability, and architecture work |
| `/engineering-lab/architecture` | Architecture Explorer | Interactive architecture diagrams |
| `/engineering-lab/performance` | Performance Lab | Interactive demo and measured benchmark results |
| `/about` | About | Background, working style, learning direction |
| `/resume` | Résumé | Engineering résumé and academic CV links/placeholders |
| `/contact` | Contact | Professional links and contact method |

If a separate route creates unnecessary complexity, keep the content on a well-structured page and preserve the core experience. Do not create empty pages just to satisfy the route list.

### Global navigation

- Home
- Projects
- Engineering Lab
- About
- Résumé

Include a clear contact link or button. On mobile, provide an accessible navigation menu with keyboard support.

---

## 5. Homepage Requirements

The homepage should communicate the portfolio’s value within the first screen.

### Section A — Hero

Include:

- Small eyebrow: `FULL-STACK · AI · BACKEND · DEVOPS`
- Main headline: **I build intelligent products and engineer the systems behind them.**
- A short supporting paragraph.
- Primary CTA: **Explore my work**
- Secondary CTA: **View résumé**
- Small metadata line: `IT Student · Nepal · Open to international opportunities`

Do not claim that I am available for employment unless I confirm it. Make the location and opportunity status easy to edit.

Optional subtle visual: a small architecture-node motif or system status panel. It must not distract from the headline.

### Section B — Featured projects

Show three primary project cards:

1. **SecurePipeline** — AI-assisted PR review / DevSecOps workflow.
2. **VisionX** — AI-assisted media and digital-trust analysis.
3. **Performance & Reliability Lab** — a proposed engineering project for repeatable performance and failure experiments.

The Performance & Reliability Lab is a **planned project until I provide completed implementation and results**. Mark it as “In progress” or “Planned” accurately.

Each card should have:

- Project title
- One-sentence problem statement
- Role / contribution field (placeholder until confirmed)
- Tech stack tags
- Current status
- Links for live demo, source repository, and case study, shown only when real URLs are configured

Do not invent GitHub URLs or demo URLs. If no link exists, hide the link or use a clearly labeled placeholder in development only.

### Section C — What I work on

Create three compact areas:

- **Build products:** full-stack applications and useful user-facing workflows.
- **Engineer backends:** APIs, databases, queues, caching, and system design.
- **Improve reliability:** testing, deployment, performance measurement, and operational visibility.

### Section D — Engineering evidence

Feature evidence over claims. Potential metrics include:

- Request throughput
- p50 / p95 / p99 latency
- Error rate
- CPU and memory use
- Database query time
- Cache hit ratio
- Queue wait time and job failure rate

Only display values backed by real measurements. If results are not yet available, show a clear “Experiments coming soon” state or a clearly labeled simulated demo.

### Section E — Engineering principles

Briefly show the principles that guide my work:

- Build useful products around real problems.
- Make architecture and trade-offs understandable.
- Measure performance rather than making unsupported claims.
- Design for reliability, security, and maintainability.

### Section F — Footer

Include configured links for GitHub, LinkedIn, résumé, and email. Do not invent accounts or contact information. Hide unavailable links until configured.

---

## 6. Projects and Case Studies

The case studies are the most important part of the portfolio. They should demonstrate engineering judgment rather than simply list technologies.

### Shared case-study structure

Every project page should use this structure:

1. **Overview**
   - What the project does
   - Who it is for
   - The problem being addressed
   - My role and contribution (editable placeholder until confirmed)

2. **Problem**
   - Explain the practical problem and why it matters.
   - Avoid vague claims such as “revolutionary” or “industry-leading.”

3. **Solution**
   - Describe the workflow and major design choices.

4. **Architecture**
   - Interactive diagram where useful.
   - A readable static explanation must remain available if the interactive diagram fails or is disabled.

5. **Request or data flow**
   - Show a concrete example from input to output.

6. **Engineering decisions**
   - Explain why a technology was chosen.
   - Include alternatives considered and trade-offs when known.

7. **Reliability and security**
   - Error handling, validation, authentication/authorization where applicable, secrets management, retries, idempotency, rate limits, and failure modes as relevant.
   - Clearly distinguish implemented controls from future work.

8. **Testing and evaluation**
   - Test types and coverage only when verified.
   - Include evaluation methodology and limitations.

9. **Results and evidence**
   - Real measurements, screenshots, test results, demo links, or reproducible steps.
   - Never fabricate metrics, usage, users, model accuracy, or impact.

10. **Limitations and next steps**
    - State what is incomplete and what I would improve.

11. **Links**
    - Repository, live demo, documentation, and relevant write-up when available.

### Project 1 — SecurePipeline

**Working description:** An AI-assisted PR-review / DevSecOps application that combines a web interface, gateway, AI agent, Redis-based coordination, PostgreSQL, and deployment infrastructure.

Known technical context to use as an initial draft, then verify against the actual repository:

- Next.js frontend (port 3000 in the current development setup)
- Express.js / Socket.IO gateway (port 4000)
- FastAPI agent service (port 8000)
- Redis for basic queues/events
- PostgreSQL with pgvector
- Gemini embeddings / AI integration
- Kubernetes and Helm deployment
- Helm release currently referred to as `securepipeline` in namespace `devsecops`

Do not assume all these components are currently active, production-ready, or implemented exactly as listed. Check the repository and ask me for clarification where necessary.

Show the architecture and explain:

- How a user submits or reviews a pull request (only describe actual functionality)
- Which service receives the request
- How the gateway communicates with the agent
- What Redis does and does not do
- Where PostgreSQL/pgvector is used
- How results return to the interface
- What happens when a service, job, or model request fails
- Which security and observability controls are implemented versus planned

Do not claim that the product catches all vulnerabilities or replaces professional security review.

### Project 2 — VisionX

**Working description:** An AI-assisted digital-trust project for analyzing images, videos, and news-related material.

Known technical context to verify:

- Next.js frontend
- FastAPI backend
- Supabase
- Media-processing components/tools that may include FFmpeg, MediaPipe, Whisper, or DeepFakeBench
- Gemini-based report generation

Describe only the media-processing pipeline and models that are actually implemented. Explain:

- Input and processing workflow
- What each model/tool contributes
- How evidence is combined into a report
- How uncertainty and limitations are communicated
- The risk of false positives and false negatives
- What evaluation is available and what still needs testing

Never present an AI-generated authenticity judgment as certain proof that content is real or fake.

### Project 3 — Performance & Reliability Lab

This is a planned or in-progress project until real implementation is verified. The aim is to build a reproducible engineering lab using Node.js, PostgreSQL, Redis, and Autocannon.

Possible experiments:

1. Direct database reads versus cache-assisted reads.
2. Different cache hit ratios and their impact on latency.
3. Synchronous processing versus queue-based asynchronous processing.
4. Different concurrency levels and the effect on throughput and p95/p99 latency.
5. Database connection pool size and saturation.
6. Retry strategies, timeouts, and backoff under simulated failures.

For each experiment, document:

- Question and hypothesis
- Hardware/runtime/environment
- Dataset and workload
- Baseline implementation
- Changed variable
- Number of runs and warm-up approach
- Throughput, p50, p95, p99, error rate, and resource use where measurable
- Results and graphs
- Interpretation
- Limitations and reproducibility steps

Use a benchmark script and store results in a structured format such as JSON or CSV. Make it possible to reproduce the results with documented commands.

**Important:** Do not assume Redis always improves performance. Include cache misses, stale data, memory usage, invalidation, network overhead, and operational complexity in the discussion.

---

## 7. Interactive Architecture Explorer

Build an architecture page using React Flow.

### Required behavior

- Render nodes for frontend, gateway/API, agent/worker, Redis, database, external AI provider, and deployment infrastructure as appropriate to the selected project.
- Draw labeled edges showing actual communication paths.
- Let users click a node.
- Show a detail panel with:
  - Responsibility
  - Inputs and outputs
  - Dependencies
  - Potential failure modes
  - Relevant security/reliability considerations
- Add simple controls such as “Show request flow” and “Show failure scenario” only if they work.
- Provide a reset or clear-selection control.
- Make the diagram usable on mobile; provide a static or list-based fallback for narrow screens and assistive technologies.
- Include a visible legend for node categories.
- Use accurate diagrams based on verified project architecture.

### Example request flow

Use a simplified flow only if it matches the real implementation:

`Browser → Gateway/API → Agent or Worker → AI Provider / Database → Gateway/API → Browser`

For queued work, show Redis only in the role it actually performs. Do not depict Redis as the database of record if PostgreSQL owns persistent application data.

### Example failure scenarios

- AI provider timeout
- Redis unavailable
- Database connection failure
- Invalid request
- Worker/job failure

For each, explain the actual current behavior and the intended improvement separately. Never imply a recovery mechanism exists unless it is implemented.

---

## 8. Interactive Performance Demo

Create a performance page with two clearly separated modes:

### Mode A — Illustrative demo

If real benchmark data is not yet available, use a **simulated dataset** to demonstrate how charts and comparisons work.

- Label it prominently: `SIMULATED DATA — NOT A REAL BENCHMARK`
- Explain that values are illustrative.
- Never present simulated results as project results.
- Use controls to compare scenarios such as direct DB access versus caching or synchronous versus asynchronous work.
- Show latency and throughput charts only when the underlying data supports them.
- Make the selected scenario and units obvious.

### Mode B — Measured results

When real benchmark files are supplied, load those results and label:

- Date measured
- Commit or version
- Hardware/runtime details
- Workload and concurrency
- Number of runs
- Metric definitions
- Any known limitations

Include p50, p95, and p99 latency wherever possible; average latency alone is insufficient. Include throughput and error rate so users do not interpret lower latency in isolation.

### Suggested interactions

- Scenario selector
- Concurrency selector for the illustrative demo
- Metric selector
- Baseline-versus-variant comparison
- Explanation panel for why the outcome may change

All controls must update the visualization. Do not add decorative, non-functional controls.

---

## 9. Engineering Lab and Technical Notes

The Engineering Lab should communicate how I reason about systems.

### Suggested topics

- Redis as a cache versus Redis as a queue
- Why PATCH requests can take longer than GET requests
- Connection pooling and database saturation
- Retries, exponential backoff, jitter, and idempotency
- API timeouts and third-party service failures
- Docker image layers and build caching
- CI/CD pipeline design
- Observability: logs, metrics, and traces
- p95/p99 latency and load testing
- AI system uncertainty and evaluation

These are suggested topics, not claims that completed articles already exist.

### Technical-note format

Each note should contain:

- A clear question/title
- Short answer
- Explanation
- Small architecture diagram or code example where useful
- Trade-offs and common mistakes
- Sources when factual claims depend on external references
- Date last updated

Prefer original explanations, examples, and experiments. Do not copy large passages from documentation.

---

## 11. About, Résumé, and Contact

### About page

Use a straightforward, human tone. Explain my interest in building software, backend systems, AI applications, and deployment. Avoid exaggerated self-promotion.

Create editable fields for:

- Short biography
- Education and expected graduation date
- Current learning focus
- Professional interests
- GitHub and LinkedIn
- Location and opportunity preferences

Do not invent my full education details, GPA, dates, awards, employment history, or personal story.

### Résumé page

Support separate links for:

- **Engineering résumé** — projects, technical skills, implementation, and experience.
- **Academic CV** — education, relevant coursework, projects, and academic achievements where applicable.

If I have not supplied PDFs, provide an elegant placeholder and tell me which files/URLs to add. Do not generate fictional credentials.

### Contact page

Use configured contact details only. If a contact form is included, it must either work through a configured provider/API or clearly be marked as a non-functional preview during development. Do not pretend that a message was sent.

---

## 12. Content and Data Model

Keep project content out of large page components. Use typed data files or MDX.

A project record should support fields like:

```ts
type ProjectStatus = "completed" | "in-progress" | "planned";

type Project = {
  slug: string;
  title: string;
  summary: string;
  category: string[];
  status: ProjectStatus;
  featured: boolean;
  technologies: string[];
  role?: string;
  problem: string;
  solution: string;
  architecture?: string;
  repositoryUrl?: string;
  demoUrl?: string;
  documentationUrl?: string;
  evidence?: {
    label: string;
    value: string;
    source: string;
  }[];
  limitations: string[];
  nextSteps: string[];
};
```

Adapt the type if needed. Validate external URLs and avoid rendering links when the URL is absent. Treat the `evidence` field as measured/verified data only; simulated data must have a separate explicit type or label.

Store site-wide links and personal details in one easy-to-edit configuration file. Do not scatter placeholders through many components.

---

## 13. Accessibility, Responsiveness, and Performance

Requirements:

- Semantic landmarks and heading hierarchy.
- Keyboard-accessible navigation, diagrams, menus, and controls.
- Visible focus indicators.
- Accessible labels for form fields and icon-only buttons.
- Sufficient text and control contrast.
- Reduced-motion support.
- Alt text for meaningful images; decorative images should be ignored by screen readers.
- Charts should include a textual summary or accessible data representation.
- Architecture diagrams must have an understandable text alternative.
- Avoid horizontal overflow on mobile.
- Optimize images and avoid shipping large unnecessary assets.
- Avoid client-side JavaScript for content that can be rendered statically.
- Keep animations lightweight.
- Include loading, empty, and error states where applicable.

Use WCAG guidance as a target and check the finished implementation; do not claim full compliance without testing.

---

## 14. SEO and Metadata

Add:

- Page-specific titles and descriptions
- Open Graph metadata
- A consistent site name and favicon placeholder
- Canonical URLs only after the real production domain is known
- Sitemap and robots configuration
- Descriptive link text
- Appropriate structured metadata only where accurate

Do not invent a production domain or social profile URLs.

---

## 15. Testing and Quality

At minimum:

- TypeScript strict mode with no avoidable type errors
- Lint and formatting scripts
- Build succeeds
- Responsive navigation works
- Project filters and links work
- Architecture node selection and controls work
- Performance demo controls update the charts
- Simulated and measured datasets are visibly distinguished
- Missing optional URLs do not produce broken links
- Keyboard navigation and focus states work
- Important pages have basic end-to-end tests

Add GitHub Actions for lint, type-check, tests, and build if practical.

Do not leave placeholder buttons that look functional. Either implement them or render them as clearly unavailable.

---

## 16. Suggested Folder Structure

Adapt this to the current Next.js version and your implementation choices.

```text
src/
  app/
    layout.tsx
    page.tsx
    projects/
      page.tsx
      [slug]/
        page.tsx
    engineering-lab/
      page.tsx
      architecture/
        page.tsx
      performance/
        page.tsx
    about/
      page.tsx
    resume/
      page.tsx
    contact/
      page.tsx
    globals.css
  components/
    layout/
      site-header.tsx
      site-footer.tsx
      mobile-nav.tsx
    home/
      hero.tsx
      featured-projects.tsx
      capability-grid.tsx
    projects/
      project-card.tsx
      project-filters.tsx
      case-study-section.tsx
    architecture/
      architecture-explorer.tsx
      architecture-node.tsx
      node-detail-panel.tsx
    performance/
      performance-demo.tsx
      benchmark-chart.tsx
      metric-card.tsx
    ui/
      button.tsx
      badge.tsx
      section-heading.tsx
  content/
    projects/
      securepipeline.mdx
      visionx.mdx
      performance-lab.mdx
    notes/
  data/
    site.ts
    projects.ts
    architectures.ts
    benchmark-demo.ts
  lib/
    validation.ts
    utils.ts
  types/
    project.ts
public/
  images/
  documents/
  favicon.ico
```

If a simpler structure is more maintainable, prefer simplicity over following this tree mechanically.

---

## 17. Implementation Plan

Build in phases. Make the project runnable at the end of each phase.

### Phase 1 — Foundation and homepage

- [ ] Inspect the repository and existing project setup.
- [ ] Initialize or configure Next.js, TypeScript, Tailwind, and linting.
- [ ] Set up theme tokens and typography.
- [ ] Build header, footer, mobile navigation, and shared layout.
- [ ] Build the homepage and featured project cards.
- [ ] Create centralized site/project data.
- [ ] Add metadata and responsive states.
- [ ] Run lint, type-check, and build.

### Phase 2 — Projects and case studies

- [ ] Build the projects index and filters.
- [ ] Build SecurePipeline case study.
- [ ] Build VisionX case study.
- [ ] Build the planned Performance & Reliability Lab page.
- [ ] Use accurate status labels and placeholders.
- [ ] Add links only when verified.

### Phase 3 — Interactive Engineering Lab

- [ ] Build the React Flow architecture explorer.
- [ ] Add node details and request-flow selection.
- [ ] Add failure scenarios with clear implemented-versus-planned labels.
- [ ] Build the performance demo.
- [ ] Add simulated data with a prominent disclaimer.
- [ ] Prepare a separate path for loading measured benchmark results.
- [ ] Add text alternatives for diagrams and charts.

### Phase 4 — Résumé and polish

- [ ] Build About, Résumé, and Contact pages.
- [ ] Add technical-note templates.
- [ ] Add final accessibility and mobile checks.
- [ ] Add tests and GitHub Actions.
- [ ] Verify metadata, links, empty states, and production build.
- [ ] Write README setup/deployment instructions.

---

## 18. Instructions to Claude While Building

1. **Start by inspecting the existing repository.** Do not overwrite existing work before understanding it. If there is no project, initialize a clean one.
2. **Implement in small, working increments.** Do not generate the entire site as one enormous component.
3. **Before major implementation, summarize the plan and note any assumptions.** Continue with reasonable defaults rather than asking me about every small design decision.
4. **Ask questions only when a missing fact blocks a correct implementation**, such as actual repository URLs, résumé files, contact details, or whether a described feature is truly implemented.
5. **Do not invent facts.** No fabricated benchmarks, academic results, users, ratings, credentials, publications, company experience, or URLs.
6. **Use placeholders centrally.** Make it easy for me to add personal details, GitHub links, demos, screenshots, and résumé PDFs later.
7. **Build real interactions.** Every visible control must work or be clearly marked unavailable.
8. **Prefer readable, maintainable code.** Use small components, clear types, meaningful names, and comments for non-obvious decisions.
9. **Avoid unnecessary complexity.** No database, authentication, or custom API unless there is a demonstrated need.
10. **Verify your work.** Run available lint, type-check, tests, and production build. Fix errors rather than merely listing them.
11. **Document setup and editing.** Update the README with install, dev, test, build, deploy, and content-editing instructions.
12. **Keep the design consistent.** Dark engineering-lab aesthetic, lime accents, restrained motion, strong readability, and excellent responsive behavior.
13. **Preserve credibility.** Clearly distinguish completed work, work in progress, plans, simulations, and measured results.
14. **At the end, report:** what was built, routes created, important files, commands run and their outcomes, remaining placeholders, and how I can add my real project URLs and résumé.

---

## 19. Definition of Done

The first complete version is ready when:

- [ ] The site has a cohesive dark engineering-lab design with lime accents.
- [ ] The homepage immediately explains my focus and links to meaningful work.
- [ ] Project pages explain problems, architecture, trade-offs, evidence, limitations, and next steps.
- [ ] The architecture explorer has working interactions and a text alternative.
- [ ] The performance demo works and never misrepresents simulated values as measured results.
- [ ] No invented credentials, statistics, links, or achievements appear.
- [ ] The site works on mobile and desktop.
- [ ] Core accessibility requirements are addressed.
- [ ] Lint, type-check, tests (where configured), and production build pass.
- [ ] The README explains how to run, edit, test, and deploy the site.
- [ ] The remaining personal placeholders are listed clearly for me to fill in.

**Final instruction:** Build this as a credible engineering portfolio that demonstrates how I think and what I can prove—not just a visually attractive landing page.
