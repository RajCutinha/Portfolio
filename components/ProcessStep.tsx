"use client"

import { useEffect, useRef, useState } from "react"

interface Step {
  number: string
  phase: string
  title: string
  description: string
  details: string[]
  tools: string[]
}

interface ProcessStepProps {
  step: Step
  index: number
}

export function ProcessStep({ step, index }: ProcessStepProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`grid md:grid-cols-[200px_1fr] gap-6 md:gap-12 py-12 border-b border-border last:border-0 transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      {/* Left column */}
      <div className="flex md:flex-col items-start gap-4">
        <span className="font-mono text-4xl md:text-5xl text-border font-bold leading-none select-none">
          {step.number}
        </span>
        <div>
          <p className="text-ember text-xs font-mono uppercase tracking-widest mb-1">
            {step.phase}
          </p>
          <h3 className="text-foreground font-sans font-semibold text-lg">
            {step.title}
          </h3>
        </div>
      </div>

      {/* Right column */}
      <div>
        <p className="text-muted-foreground font-sans leading-relaxed mb-6">
          {step.description}
        </p>

        <ul className="space-y-2 mb-6">
          {step.details.map((detail) => (
            <li
              key={detail}
              className="flex items-start gap-2 text-sm font-sans text-muted-foreground"
            >
              <span className="text-ember mt-1 shrink-0">—</span>
              {detail}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {step.tools.map((tool) => (
            <span
              key={tool}
              className="text-xs font-mono text-muted-foreground bg-muted border border-border px-2.5 py-1 rounded"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
