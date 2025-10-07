"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

type MotionImageProps = {
  src: string
  alt: string
  width: number
  height: number
  className?: string
  intensity?: number // pixels of float amplitude
}

export function MotionImage({ src, alt, width, height, className, intensity = 6 }: MotionImageProps) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    let raf = 0
    let t = 0
    function tick() {
      t += 0.015
      const y = Math.sin(t) * intensity
      el.style.transform = `translateY(${y}px)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [intensity])

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      <Image src={src || "/placeholder.svg"} alt={alt} width={width} height={height} className="rounded-md" />
    </div>
  )
}
