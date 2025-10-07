"use client"

import { CTAButton } from "./cta-button"
import { AnimatedBackground } from "./animated-background"

export function Hero() {
  return (
    <header className="relative min-h-[92vh] overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 pt-32 text-center md:pt-40">
        <span className="rounded-full border border-border/50 bg-secondary/40 px-3 py-1 text-xs tracking-wide text-secondary-foreground">
          Vimal Jyothi Engineering College
        </span>
        <h1
          className="text-balance text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl text-primary"
          style={{ textShadow: "0 0 0.75rem var(--color-primary)" }}
        >
          TANTRA 2025
        </h1>
        <p className="text-pretty max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          The flagship tech fest bringing together innovation, talent, and cutting-edge experiences.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
          <CTAButton asChild>
            <a href="/departments" aria-label="Browse Departments">
              Browse Departments
            </a>
          </CTAButton>
          <a
            href="/departments"
            className="text-sm font-semibold text-foreground underline-offset-4 hover:underline"
            aria-label="View Departments"
          >
            View Departments
          </a>
        </div>
      </div>

      {/* subtle bottom gradient to help contrast with next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-[linear-gradient(to_top,oklch(0.13_0_0),transparent)]" />
    </header>
  )
}
