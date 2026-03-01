import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import Link from "next/link"
import { ArrowRight, Github, Linkedin, Mail, MapPin } from "lucide-react"

const techStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "GraphQL",
  "PostgreSQL",
  "Docker",
]

const recentWork = [
  {
    title: "E-Commerce Platform",
    tech: ["Next.js", "TypeScript", "Stripe"],
    year: "2024",
    description: "Full-stack e-commerce solution with custom checkout flow.",
  },
  {
    title: "Design System",
    tech: ["React", "Storybook", "CSS Modules"],
    year: "2023",
    description: "Component library serving multiple product teams.",
  },
  {
    title: "Analytics Dashboard",
    tech: ["React", "D3.js", "GraphQL"],
    year: "2023",
    description: "Real-time data visualization for business metrics.",
  },
]

export default function HomePage() {
  return (
    <>
      <Nav />
      <main className="pt-14">
        {/* Hero */}
        <section className="max-w-5xl mx-auto px-6 pt-24 pb-20">
          <div className="flex items-center gap-2 mb-8">
            <MapPin size={14} className="text-ember" />
            <span className="text-muted-foreground text-sm font-mono">
              Berlin, Germany
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 ml-2 animate-pulse" aria-label="Available for work" />
            <span className="text-muted-foreground text-xs">Available</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground leading-[0.95] tracking-tight text-balance mb-8">
            Raj{" "}
            <em className="not-italic text-ember">Cutinha</em>
          </h1>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <p className="text-muted-foreground text-lg md:text-xl font-sans leading-relaxed max-w-lg">
              Senior Frontend Developer building fast, accessible, and
              well-crafted web applications. I care about the details that
              make the difference between good and great.
            </p>

            <div className="flex items-center gap-4 shrink-0">
              <a
                href="https://github.com/RajCutinha"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/rajcutinha/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:rajath.cutinha@protonmail.com"
                aria-label="Send email"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mb-16">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-ember text-foreground text-sm font-sans font-medium hover:opacity-90 transition-opacity rounded"
            >
              View Projects <ArrowRight size={15} />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-foreground text-sm font-sans hover:border-muted-foreground transition-colors rounded"
            >
              About Me
            </Link>
          </div>

          {/* Divider */}
          <div className="border-t border-border" />
        </section>

        {/* Stack */}
        <section className="max-w-5xl mx-auto px-6 py-16">
          <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest mb-6">
            Tech I work with
          </p>
          <div className="flex flex-wrap gap-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-sm font-mono text-muted-foreground border border-border hover:border-muted-foreground hover:text-foreground transition-colors rounded cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Recent Work */}
        <section className="max-w-5xl mx-auto px-6 py-16 border-t border-border">
          <div className="flex items-baseline justify-between mb-10">
            <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest">
              Selected work
            </p>
            <Link
              href="/projects"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors font-sans flex items-center gap-1"
            >
              All projects <ArrowRight size={13} />
            </Link>
          </div>

          <div className="divide-y divide-border">
            {recentWork.map((project, i) => (
              <div
                key={project.title}
                className="group py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-muted-foreground text-xs font-mono w-8 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-foreground font-sans font-medium group-hover:text-ember transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-0.5">
                      {project.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 ml-12 md:ml-0 shrink-0">
                  <div className="flex gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">
                    {project.year}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Process teaser */}
        <section className="max-w-5xl mx-auto px-6 py-16 border-t border-border">
          <div className="bg-card border border-border rounded p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest mb-3">
                How I work
              </p>
              <h2 className="font-display text-3xl md:text-4xl text-foreground mb-3">
                From kickoff to production
              </h2>
              <p className="text-muted-foreground text-sm font-sans leading-relaxed max-w-md">
                A structured, transparent process: discovery, specification,
                design, development, CI/CD and handover.
              </p>
            </div>
            <Link
              href="/process"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 border border-ember text-ember text-sm font-sans hover:bg-ember hover:text-foreground transition-colors rounded"
            >
              See my process <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
