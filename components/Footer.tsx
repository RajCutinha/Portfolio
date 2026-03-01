import Link from "next/link"
import { Github, Linkedin, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-foreground text-lg">Raj Cutinha</p>
          <p className="text-muted-foreground text-sm mt-1 font-sans">
            Frontend Developer — Berlin
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/RajCutinha"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/rajcutinha/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:rajath.cutinha@protonmail.com"
            aria-label="Email"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Mail size={18} />
          </a>
        </div>

        <p className="text-muted-foreground text-xs font-mono">
          &copy; {new Date().getFullYear()} Raj Cutinha
        </p>
      </div>
    </footer>
  )
}
