import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Raj Cutinha — Frontend Developer, Berlin",
  description:
    "Senior Frontend Developer based in Berlin. I build fast, accessible, and well-crafted web applications with React, Next.js and TypeScript.",
  keywords: [
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Berlin",
    "Web Developer",
    "Raj Cutinha",
  ],
  authors: [{ name: "Raj Cutinha" }],
  robots: "index,follow",
  verification: {
    google: "6EFAPzTME_E1jfX1Qrt7-cJgv56C8iDvWPOUodKvRCU",
  },
  openGraph: {
    title: "Raj Cutinha — Frontend Developer, Berlin",
    description:
      "Senior Frontend Developer based in Berlin. I build fast, accessible, and well-crafted web applications.",
    type: "website",
    locale: "en_US",
  },
}

export const viewport: Viewport = {
  themeColor: "#0e0e0e",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  )
}
