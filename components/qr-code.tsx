"use client"

import { useEffect, useState } from "react"
import QRCode from "qrcode"

type QRProps = {
  value: string
  size?: number
  alt?: string
  className?: string
}

export function QRCodeImage({ value, size = 240, alt = "Payment QR", className }: QRProps) {
  const [src, setSrc] = useState<string>("")

  useEffect(() => {
    let mounted = true
    async function make() {
      try {
        const url = await QRCode.toDataURL(value, {
          width: size,
          margin: 1,
          color: { dark: "#000000", light: "#ffffff" },
        })
        if (mounted) setSrc(url)
      } catch (e) {
        console.log("[v0] QR generation error:", (e as Error).message)
      }
    }
    make()
    return () => {
      mounted = false
    }
  }, [value, size])

  return (
    <img
      src={src || "/placeholder.svg?height=240&width=240&query=QR%20code%20placeholder"}
      width={size}
      height={size}
      alt={alt}
      className={className}
    />
  )
}
