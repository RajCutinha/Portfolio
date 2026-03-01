"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/process", label: "Process" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
]

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link
          href="/"
          className="font-display text-foreground text-lg tracking-tight hover:text-ember transition-colors"
          aria-label="Raj Cutinha — Home"
        >
          RC
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
          {links.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 text-sm font-sans transition-colors rounded ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            )
          })}
          <a
            href="mailto:rajath.cutinha@protonmail.com"
            className="ml-4 px-4 py-1.5 text-sm font-sans border border-ember text-ember hover:bg-ember hover:text-foreground transition-colors rounded"
          >
            Contact
          </a>
        </nav>

        {/* Mobile burger */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-background border-b border-border px-6 pb-6 pt-2"
        >
          {links.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block py-3 text-sm font-sans border-b border-border last:border-0 transition-colors ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            )
          })}
          <a
            href="mailto:rajath.cutinha@protonmail.com"
            className="mt-4 block text-sm text-ember hover:underline"
            onClick={() => setOpen(false)}
          >
            rajath.cutinha@protonmail.com
          </a>
        </nav>
      )}
    </header>
  )
}
