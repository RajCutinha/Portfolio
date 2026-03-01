import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import { ProcessStep } from "@/components/ProcessStep"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Process — Raj Cutinha",
  description:
    "How I work: from kickoff to production. A transparent, step-by-step process covering discovery, specification, design, development, CI/CD and go-live.",
}

const steps = [
  {
    number: "01",
    phase: "Discovery",
    title: "Kickoff & Besprechung",
    description:
      "Every project starts with an honest conversation. I listen to understand the real goals behind the requirements — not just the surface-level brief, but the underlying business need, the target audience, and what success truly looks like.",
    details: [
      "Stakeholder interviews to align on goals and constraints",
      "Competitive analysis and existing solution audit",
      "Technical feasibility assessment",
      "Timeline and budget scoping",
      "Definition of done and success metrics",
    ],
    tools: ["Miro", "Notion", "Google Meet", "Loom"],
  },
  {
    number: "02",
    phase: "Planning",
    title: "Tickets & Backlog",
    description:
      "I break work into well-defined, atomic tasks. Clear ticket descriptions prevent rework and enable asynchronous collaboration. Every issue gets a clear acceptance criterion so there's no ambiguity about when something is done.",
    details: [
      "Epic and story mapping from discovery findings",
      "Acceptance criteria written for every ticket",
      "Estimation (story points or t-shirt sizing)",
      "Sprint planning and priority ordering",
      "Definition of ready checks before development starts",
    ],
    tools: ["Jira", "Linear", "GitHub Issues", "Notion"],
  },
  {
    number: "03",
    phase: "Specification",
    title: "Lastenheft & Pflichtenheft",
    description:
      "Before a single line of code is written, I document what the system must do (Lastenheft) and how it will do it (Pflichtenheft). This prevents scope creep, protects all parties, and gives engineers a reliable source of truth.",
    details: [
      "Functional requirements documented from the client's perspective",
      "Technical specification with implementation approach",
      "API contracts and data model definitions",
      "Edge cases and error states explicitly listed",
      "Sign-off process before moving to design",
    ],
    tools: ["Confluence", "Notion", "Markdown", "OpenAPI"],
  },
  {
    number: "04",
    phase: "Design",
    title: "Wireframes & Mockups",
    description:
      "I design in Figma with component thinking from the start. Low-fidelity wireframes validate structure quickly, then high-fidelity mockups nail the visual language. Prototypes let stakeholders feel the product before any code is written.",
    details: [
      "Lo-fi wireframes for layout validation",
      "Component-based design system setup",
      "Hi-fi mockups for all key screens and states",
      "Interactive Figma prototype for stakeholder review",
      "Responsive behavior documented at all breakpoints",
      "Accessibility considerations built in from day one",
    ],
    tools: ["Figma", "FigJam", "Zeroheight"],
  },
  {
    number: "05",
    phase: "Development",
    title: "Dev Server & Preview",
    description:
      "I develop feature-by-feature on short-lived branches with a live preview URL per pull request. This keeps the main branch always deployable and gives stakeholders early, frequent visibility into progress.",
    details: [
      "Feature branches per ticket, never directly to main",
      "Preview deployment for every pull request",
      "Component-driven development with Storybook",
      "Code review as a quality and knowledge-sharing tool",
      "Automated testing for critical paths",
      "Performance budgets monitored from the start",
    ],
    tools: ["Next.js", "React", "TypeScript", "Vercel", "Storybook", "Vitest"],
  },
  {
    number: "06",
    phase: "Automation",
    title: "CI/CD Pipeline",
    description:
      "I set up pipelines that make deployment boring — and boring deployments are good deployments. Automated tests, linting, type-checking and staged environments mean issues are caught before they reach users.",
    details: [
      "Automated linting and type-checking on every commit",
      "Unit and integration test runs in CI",
      "Staged environments: dev → staging → production",
      "Deployment previews linked directly from pull requests",
      "Rollback strategy defined before go-live",
      "Monitoring and alerting configured from day one",
    ],
    tools: ["GitHub Actions", "Vercel", "Docker", "Sentry", "Playwright"],
  },
  {
    number: "07",
    phase: "Go-Live",
    title: "Production & Handover",
    description:
      "Launch is a milestone, not an ending. I perform pre-launch checklists, monitor the first hours closely, and document everything so the team is self-sufficient. Post-launch retros ensure learnings feed into the next project.",
    details: [
      "Pre-launch checklist: SEO, performance, accessibility audit",
      "Staged rollout or feature flags for risk mitigation",
      "Real-user monitoring and error tracking from first visit",
      "Documentation handover: codebase, architecture, runbooks",
      "Team onboarding and knowledge transfer sessions",
      "Post-launch retrospective and improvement backlog",
    ],
    tools: ["Vercel Analytics", "Sentry", "Lighthouse", "Notion", "Loom"],
  },
]

export default function ProcessPage() {
  return (
    <>
      <Nav />
      <main className="pt-14">
        <div className="max-w-5xl mx-auto px-6 pt-24 pb-20">
          {/* Header */}
          <div className="mb-20 max-w-2xl">
            <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest mb-6">
              How I work
            </p>
            <h1 className="font-display text-4xl md:text-5xl text-foreground leading-tight mb-6 text-balance">
              From first conversation{" "}
              <em className="not-italic text-ember">to production</em>
            </h1>
            <p className="text-muted-foreground font-sans leading-relaxed text-lg">
              A transparent, structured process that reduces surprises, builds
              trust, and ships software that lasts. Seven steps, every time.
            </p>
          </div>

          {/* Timeline bar */}
          <div className="hidden md:flex items-center gap-0 mb-20 overflow-x-auto pb-2">
            {steps.map((step, i) => (
              <div key={step.number} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full border border-ember flex items-center justify-center">
                    <span className="text-ember text-xs font-mono">{step.number}</span>
                  </div>
                  <span className="text-muted-foreground text-xs font-mono mt-1 whitespace-nowrap">
                    {step.title}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-12 h-px bg-border mx-1 shrink-0" />
                )}
              </div>
            ))}
          </div>

          {/* Steps */}
          <div>
            {steps.map((step, i) => (
              <ProcessStep key={step.number} step={step} index={i} />
            ))}
          </div>

          {/* CTA */}
          <div className="mt-20 border-t border-border pt-16">
            <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest mb-4">
              Ready to start?
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-foreground mb-6">
              {"Let's build something great"}
            </h2>
            <a
              href="mailto:rajath.cutinha@protonmail.com"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-ember text-foreground text-sm font-sans font-medium hover:opacity-90 transition-opacity rounded"
            >
              Get in touch
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
