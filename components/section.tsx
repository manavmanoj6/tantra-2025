"use client"

import { type PropsWithChildren, useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import type { JSX } from "react/jsx-runtime" // Import JSX to fix the undeclared variable error

type SectionProps = PropsWithChildren<{
  id?: string
  className?: string
  as?: keyof JSX.IntrinsicElements
  delay?: number
}>

export function Section({ id, className, children, as: Tag = "section", delay = 0 }: SectionProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) {
      setVisible(true)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => setVisible(true), delay)
            io.disconnect()
          }
        })
      },
      { threshold: 0.2 },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [delay])

  return (
    <Tag
      id={id}
      ref={ref as any}
      className={cn(
        "relative",
        "transition-all duration-700 ease-out",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
        className,
      )}
    >
      {children}
    </Tag>
  )
}
