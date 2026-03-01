import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog — Raj Cutinha",
  description:
    "Thoughts on frontend development, the web platform, tooling, and the craft of building software.",
}

const posts = [
  {
    slug: "why-i-switched-to-nextjs",
    title: "Why I switched every project to Next.js",
    excerpt:
      "After years of Vite and CRA, the App Router changed how I think about data fetching, caching and routing. Here's what finally convinced me.",
    date: "2025-02-10",
    readTime: "6 min",
    tags: ["Next.js", "React", "Performance"],
  },
  {
    slug: "accessible-components-from-scratch",
    title: "Building accessible components without a UI library",
    excerpt:
      "ARIA roles, focus management and keyboard navigation — the fundamentals that most component libraries abstract away, and why you should understand them anyway.",
    date: "2025-01-18",
    readTime: "8 min",
    tags: ["Accessibility", "React", "HTML"],
  },
  {
    slug: "ci-cd-for-frontend-teams",
    title: "CI/CD for frontend teams that actually works",
    excerpt:
      "A practical guide to GitHub Actions + Vercel: preview deployments, automated testing, and the deploy pipeline I use on every project.",
    date: "2024-12-05",
    readTime: "10 min",
    tags: ["CI/CD", "DevOps", "GitHub Actions"],
  },
  {
    slug: "typescript-patterns-2024",
    title: "TypeScript patterns I use every day in 2024",
    excerpt:
      "Discriminated unions, branded types, const assertions and satisfies — the handful of TS features that transformed how I model data.",
    date: "2024-11-12",
    readTime: "7 min",
    tags: ["TypeScript", "React", "Patterns"],
  },
  {
    slug: "design-to-code-figma",
    title: "From Figma to production: bridging the design-dev gap",
    excerpt:
      "Working directly with designers changed how I read specs. Tokens, component naming and handoff conventions that saved my last three projects.",
    date: "2024-10-01",
    readTime: "5 min",
    tags: ["Design", "Figma", "Process"],
  },
]

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export default function BlogPage() {
  return (
    <>
      <Nav />
      <main className="pt-14">
        <div className="max-w-5xl mx-auto px-6 pt-24 pb-20">
          {/* Header */}
          <div className="mb-16">
            <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest mb-6">
              Writing
            </p>
            <h1 className="font-display text-4xl md:text-5xl text-foreground leading-tight mb-6 text-balance">
              Thoughts on{" "}
              <em className="not-italic text-ember">the craft</em>
            </h1>
            <p className="text-muted-foreground font-sans leading-relaxed max-w-xl">
              I write about frontend development, process, tooling, and the
              details that make software feel well-made. Infrequent but
              intentional.
            </p>
          </div>

          {/* Featured post */}
          <div className="mb-12">
            <Link
              href={`/blog/${posts[0].slug}`}
              className="group block bg-card border border-border rounded p-8 hover:border-muted-foreground transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-mono text-ember bg-ember-dim px-2 py-0.5 rounded">
                  Latest
                </span>
                <span className="text-xs font-mono text-muted-foreground">
                  {formatDate(posts[0].date)}
                </span>
                <span className="text-xs font-mono text-muted-foreground">
                  {posts[0].readTime} read
                </span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl text-foreground mb-3 group-hover:text-ember transition-colors text-balance">
                {posts[0].title}
              </h2>
              <p className="text-muted-foreground font-sans leading-relaxed mb-6">
                {posts[0].excerpt}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {posts[0].tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="text-ember text-sm font-mono flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          </div>

          {/* Post list */}
          <div className="divide-y divide-border">
            {posts.slice(1).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col md:flex-row md:items-center justify-between gap-4 py-6 hover:pl-1 transition-all duration-200"
              >
                <div className="flex-1 min-w-0">
                  <h2 className="text-foreground font-sans font-medium group-hover:text-ember transition-colors mb-1">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground text-sm font-sans line-clamp-1">
                    {post.excerpt}
                  </p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <div className="flex gap-2">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded hidden md:inline"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">
                    {formatDate(post.date)}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground whitespace-nowrap hidden md:inline">
                    {post.readTime}
                  </span>
                  <ArrowRight
                    size={14}
                    className="text-muted-foreground group-hover:text-ember transition-colors"
                  />
                </div>
              </Link>
            ))}
          </div>

          {/* Coming soon note */}
          <div className="mt-16 border-t border-border pt-12">
            <p className="text-muted-foreground text-sm font-sans">
              More posts coming soon.{" "}
              <a
                href="mailto:rajath.cutinha@protonmail.com"
                className="text-ember hover:underline"
              >
                Get in touch
              </a>{" "}
              if there's a topic you'd like me to cover.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
