import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CTAButton } from "./cta-button"
import Image from "next/image"
import { getEvents } from "@/lib/events"

type Event = {
  id: string
  title: string
  blurb: string
  imgAlt: string
  thumbnailUrl?: string
  priceINR?: number
}

export function EventsGrid() {
  const data = getEvents()
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((e) => (
        <Card
          key={e.id}
          className="panel-glass transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_0_1rem_var(--color-primary)]"
        >
          <CardHeader>
            <CardTitle className="text-lg">{e.title}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-md border border-border/50">
              <Image
                src={e.thumbnailUrl || "/placeholder.svg"}
                width={440}
                height={220}
                alt={`${e.title} thumbnail`}
                className="h-auto w-full"
                priority={false}
              />
            </div>
            <p className="text-sm text-muted-foreground">{e.blurb}</p>
            <div className="mt-1 flex items-center gap-3">
              <CTAButton asChild className="px-4 py-2 text-sm">
                <a href={`/events/${e.id}/register`} aria-label={`Register for ${e.title}`}>
                  Register • ₹{e.priceINR}
                </a>
              </CTAButton>
              <a
                href={`/events/${e.id}`}
                className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
                aria-label={`View details for ${e.title}`}
              >
                View Details
              </a>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
