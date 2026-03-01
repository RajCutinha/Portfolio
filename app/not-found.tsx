import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="pt-14 min-h-screen flex flex-col">
        <div className="max-w-5xl mx-auto px-6 flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="font-mono text-7xl md:text-9xl text-border font-bold mb-6">404</p>
            <h1 className="font-display text-2xl text-foreground mb-4">
              Page not found
            </h1>
            <p className="text-muted-foreground text-sm font-sans mb-8">
              The page you're looking for doesn't exist or has been moved.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-mono text-ember hover:underline"
            >
              <ArrowLeft size={13} />
              Back home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
