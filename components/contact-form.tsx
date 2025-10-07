"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { CTAButton } from "./cta-button"
import { useState } from "react"

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done">("idle")

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("submitting")
    // placeholder: wire to server action or API route later
    await new Promise((r) => setTimeout(r, 800))
    setStatus("done")
    setTimeout(() => setStatus("idle"), 2000)
  }

  return (
    <Card className="panel-glass">
      <CardHeader>
        <CardTitle>Register / Contact</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="md:col-span-1">
            <label className="mb-1 block text-sm">Full Name</label>
            <Input required placeholder="Your name" className="bg-secondary/30" />
          </div>
          <div className="md:col-span-1">
            <label className="mb-1 block text-sm">Email</label>
            <Input required type="email" placeholder="you@example.com" className="bg-secondary/30" />
          </div>
          <div className="md:col-span-1">
            <label className="mb-1 block text-sm">Phone</label>
            <Input required type="tel" placeholder="+91 99999 99999" className="bg-secondary/30" />
          </div>
          <div className="md:col-span-1">
            <label className="mb-1 block text-sm">Event Interest</label>
            <Input placeholder="Hackathon, CTF, ..." className="bg-secondary/30" />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-sm">Message</label>
            <Textarea placeholder="Tell us more..." className="min-h-28 bg-secondary/30" />
          </div>
          <div className="md:col-span-2 flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              We’ll get back to you with registration details and updates.
            </p>
            <CTAButton type="submit" disabled={status !== "idle"}>
              {status === "submitting" ? "Submitting..." : status === "done" ? "Submitted!" : "Send"}
            </CTAButton>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
