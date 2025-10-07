"use client"

import { useEffect, useRef } from "react"

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf = 0
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener("resize", onResize)

    // particles
    const count = Math.min(120, Math.floor((width * height) / 25000))
    const particles = Array.from({ length: count }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: Math.random() * 1.8 + 0.6,
    }))

    function step() {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)

      // use CSS variable colors for strokes/glow
      const style = getComputedStyle(document.documentElement)
      const primary = style.getPropertyValue("--color-primary") || style.getPropertyValue("--primary") || "#22d3ee" // fallback

      // draw connections
      ctx.lineWidth = 0.8
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const d2 = dx * dx + dy * dy
          if (d2 < 150 * 150) {
            const alpha = 1 - d2 / (150 * 150)
            ctx.strokeStyle = `color-mix(in oklch, ${primary.trim()} 70%, transparent)`
            ctx.globalAlpha = Math.max(0.05, alpha * 0.3)
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }
      }

      // draw particles
      for (const p of particles) {
        ctx.beginPath()
        ctx.fillStyle = primary.trim()
        ctx.shadowColor = primary.trim()
        ctx.shadowBlur = 8
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0

        if (!prefersReduced) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0 || p.x > width) p.vx *= -1
          if (p.y < 0 || p.y > height) p.vy *= -1
        }
      }

      raf = requestAnimationFrame(step)
    }

    if (!prefersReduced) {
      raf = requestAnimationFrame(step)
    } else {
      // static render
      step()
    }

    return () => {
      window.removeEventListener("resize", onResize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <canvas ref={canvasRef} className="h-full w-full opacity-60" />
      {/* soft radial overlay for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_50%,color-mix(in_oklch,var(--color-primary)_8%,transparent),transparent)]" />
    </div>
  )
}
