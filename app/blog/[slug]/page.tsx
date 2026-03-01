import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function BlogPostPage({
  params,
}: {
  params: { slug: string }
}) {
  return (
    <>
      <Nav />
      <main className="pt-14">
        <div className="max-w-2xl mx-auto px-6 pt-24 pb-20">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-mono text-muted-foreground hover:text-foreground transition-colors mb-12"
          >
            <ArrowLeft size={13} />
            Back to Blog
          </Link>

          <div className="border border-dashed border-border rounded p-12 text-center">
            <p className="text-muted-foreground text-xs font-mono uppercase tracking-widest mb-4">
              Coming soon
            </p>
            <h1 className="font-display text-2xl text-foreground mb-4">
              This post is being written
            </h1>
            <p className="text-muted-foreground text-sm font-sans">
              Full blog posts with MDX support are coming soon. Check back
              shortly or{" "}
              <a
                href="mailto:rajath.cutinha@protonmail.com"
                className="text-ember hover:underline"
              >
                reach out directly
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
