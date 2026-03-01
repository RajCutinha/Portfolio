import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import { Github, Linkedin, Mail, Twitter, MapPin } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About — Raj Cutinha",
  description:
    "Senior Frontend Developer based in Berlin. Learn about my background, skills, and how I build web applications.",
}

const skills = {
  "Frontend Core": ["HTML5", "CSS3", "JavaScript (ES2024)", "TypeScript"],
  "Frameworks & Libraries": ["React", "Next.js", "Remix", "Astro"],
  "Styling": ["Tailwind CSS", "CSS Modules", "SCSS", "Framer Motion"],
  "Backend & APIs": ["Node.js", "Express", "REST", "GraphQL", "tRPC"],
  "Databases": ["PostgreSQL", "MongoDB", "Prisma", "Supabase"],
  "Tooling & DevOps": ["Git", "Docker", "CI/CD", "Vite", "Webpack", "Linux"],
  "Design & Process": ["Figma", "Storybook", "Agile", "Jira", "Confluence"],
}

const languages = [
  { lang: "German", level: "Fluent" },
  { lang: "English", level: "Fluent" },
  { lang: "Hindi", level: "Native" },
]

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="pt-14">
        <div className="max-w-5xl mx-auto px-6 pt-24 pb-20">
          {/* Header */}
          <div className="grid md:grid-cols-[1fr_auto] gap-12 mb-20">
            <div>
              <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest mb-6">
                About
              </p>
              <h1 className="font-display text-4xl md:text-5xl text-foreground leading-tight mb-8 text-balance">
                Building the web,{" "}
                <em className="not-italic text-ember">one component</em> at a time.
              </h1>
              <div className="space-y-4 text-muted-foreground font-sans leading-relaxed max-w-xl">
                <p>
                  I'm a Senior Frontend Developer based in Berlin with a passion
                  for crafting interfaces that are not only visually precise, but
                  also fast, accessible, and maintainable at scale.
                </p>
                <p>
                  Over the years I've grown from pure HTML/CSS/JS into a
                  full-stack developer comfortable with the entire delivery
                  pipeline — from discovery and design to deployment and CI/CD.
                  I believe the best developers own the full picture.
                </p>
                <p>
                  When I'm not writing code, you'll find me cooking, playing
                  sports, or experimenting with new technologies. Based in
                  Berlin, open to remote and on-site opportunities.
                </p>
              </div>
            </div>

            <div className="space-y-8 md:w-56">
              <div>
                <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest mb-3">
                  Location
                </p>
                <div className="flex items-center gap-1.5 text-foreground text-sm font-sans">
                  <MapPin size={13} className="text-ember shrink-0" />
                  Berlin, Germany
                </div>
              </div>

              <div>
                <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest mb-3">
                  Languages
                </p>
                <div className="space-y-1.5">
                  {languages.map(({ lang, level }) => (
                    <div key={lang} className="flex items-center justify-between text-sm font-sans">
                      <span className="text-foreground">{lang}</span>
                      <span className="text-muted-foreground font-mono text-xs">{level}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest mb-3">
                  Links
                </p>
                <div className="space-y-2">
                  <a
                    href="https://github.com/RajCutinha"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-sans text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Github size={14} />
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/rajcutinha/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-sans text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Linkedin size={14} />
                    LinkedIn
                  </a>
                  <a
                    href="https://twitter.com/CutinhaRaj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-sans text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Twitter size={14} />
                    Twitter
                  </a>
                  <a
                    href="mailto:rajath.cutinha@protonmail.com"
                    className="flex items-center gap-2 text-sm font-sans text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Mail size={14} />
                    Email
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Skills — replaced bars with grouped tags */}
          <div className="border-t border-border pt-16">
            <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest mb-10">
              Skills & Technologies
            </p>
            <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category}>
                  <h3 className="text-foreground text-sm font-sans font-medium mb-3">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-mono text-muted-foreground bg-muted border border-border px-2.5 py-1 rounded hover:border-muted-foreground hover:text-foreground transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hobbies */}
          <div className="border-t border-border pt-16 mt-16">
            <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest mb-6">
              Beyond code
            </p>
            <div className="grid grid-cols-3 gap-4 max-w-md">
              {["Cooking", "Sports", "Coding for fun"].map((hobby) => (
                <div
                  key={hobby}
                  className="bg-card border border-border rounded p-4 text-center"
                >
                  <p className="text-foreground text-sm font-sans">{hobby}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
