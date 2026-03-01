import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import { ExternalLink, Github } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Projects — Raj Cutinha",
  description:
    "A selection of projects I've built: from e-commerce platforms to design systems and open source tools.",
}

const projects = [
  {
    title: "Beatmaker",
    description:
      "An in-browser drum machine with step sequencer, multiple kits, and BPM control. Built as a deep dive into the Web Audio API.",
    tech: ["React", "Web Audio API", "CSS Modules"],
    year: "2023",
    category: "Side Project",
    links: { github: "https://github.com/RajCutinha", demo: null },
  },
  {
    title: "MovieDB App",
    description:
      "A movie discovery app built on the TMDB API with filtering, search, and detailed movie pages. Focused on performant data fetching patterns.",
    tech: ["React", "React Query", "TMDB API", "TypeScript"],
    year: "2023",
    category: "Side Project",
    links: { github: "https://github.com/RajCutinha", demo: null },
  },
  {
    title: "Countries Explorer",
    description:
      "A REST Countries API integration with theme switching, search and region filtering. Built to explore accessible UI patterns.",
    tech: ["React", "REST API", "SCSS", "Accessible Theming"],
    year: "2022",
    category: "Frontend Challenge",
    links: { github: "https://github.com/RajCutinha", demo: null },
  },
  {
    title: "Travelly",
    description:
      "Travel agency landing page with animated components, responsive layout and modern CSS techniques.",
    tech: ["HTML5", "SCSS", "JavaScript", "GSAP"],
    year: "2022",
    category: "Frontend Challenge",
    links: { github: "https://github.com/RajCutinha", demo: null },
  },
  {
    title: "IP Address Tracker",
    description:
      "Live IP geolocation tracker using Leaflet.js and the IPify API. Explores third-party map integration patterns.",
    tech: ["JavaScript", "Leaflet.js", "IPify API", "CSS"],
    year: "2022",
    category: "Frontend Mentor",
    links: { github: "https://github.com/RajCutinha", demo: null },
  },
  {
    title: "Photon — Music Player",
    description:
      "A sleek, custom HTML5 audio player with playlist management, waveform visualization, and keyboard controls.",
    tech: ["React", "Web Audio API", "Canvas API"],
    year: "2022",
    category: "Side Project",
    links: { github: "https://github.com/RajCutinha", demo: null },
  },
  {
    title: "EasyBank Landing",
    description:
      "Pixel-perfect implementation of a multi-section fintech landing page with mobile navigation animations.",
    tech: ["HTML5", "SCSS", "JavaScript"],
    year: "2021",
    category: "Frontend Mentor",
    links: { github: "https://github.com/RajCutinha", demo: null },
  },
  {
    title: "Ignite — Game Discovery",
    description:
      "RAWG.io powered game discovery platform with search, genre filtering and animated page transitions using Framer Motion.",
    tech: ["React", "Redux", "Framer Motion", "RAWG API"],
    year: "2021",
    category: "Side Project",
    links: { github: "https://github.com/RajCutinha", demo: null },
  },
]

const categories = ["All", "Side Project", "Frontend Challenge", "Frontend Mentor"]

export default function ProjectsPage() {
  return (
    <>
      <Nav />
      <main className="pt-14">
        <div className="max-w-5xl mx-auto px-6 pt-24 pb-20">
          {/* Header */}
          <div className="mb-16">
            <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest mb-6">
              Work
            </p>
            <h1 className="font-display text-4xl md:text-5xl text-foreground leading-tight mb-6 text-balance">
              Things I've{" "}
              <em className="not-italic text-ember">built</em>
            </h1>
            <p className="text-muted-foreground font-sans leading-relaxed max-w-xl">
              A selection of projects across frontend challenges, side projects
              and experiments. Each one was an opportunity to learn something new.
            </p>
          </div>

          {/* Projects grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {projects.map((project, i) => (
              <article
                key={project.title}
                className="group bg-card border border-border rounded p-6 flex flex-col gap-4 hover:border-muted-foreground transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono text-muted-foreground">
                      {project.category}
                    </span>
                    <h2 className="text-foreground font-sans font-medium text-lg mt-0.5 group-hover:text-ember transition-colors">
                      {project.title}
                    </h2>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground shrink-0">
                    {project.year}
                  </span>
                </div>

                <p className="text-muted-foreground text-sm font-sans leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-border">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github size={13} />
                      Code
                    </a>
                  )}
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <ExternalLink size={13} />
                      Demo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
