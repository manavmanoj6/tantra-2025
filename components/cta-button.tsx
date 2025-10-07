"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { forwardRef } from "react"

type CTAButtonProps = React.ComponentProps<typeof Button> & {
  glow?: boolean
}

export const CTAButton = forwardRef<HTMLButtonElement, CTAButtonProps>(function CTAButton(
  { className, glow = true, ...props },
  ref,
) {
  return (
    <Button
      ref={ref}
      className={cn(
        "px-6 py-5 text-base font-semibold",
        "bg-primary text-primary-foreground",
        "neon-ring",
        glow && "shadow-[0_0_1.25rem_var(--color-primary)]",
        "hover:brightness-110 hover:translate-y-[-1px] transition-transform",
        className,
      )}
      {...props}
    />
  )
})
