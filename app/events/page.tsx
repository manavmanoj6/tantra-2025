import { getEvents } from "@/lib/events"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CTAButton } from "@/components/cta-button"

export default function EventsIndexPage() {
  const events = getEvents()
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">All Events</h1>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((e) => (
          <Card
            key={e.id}
            className="panel-glass transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_0_1rem_var(--color-primary)]"
          >
            <CardHeader>
              <CardTitle className="text-lg">{e.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="overflow-hidden rounded-md border border-border/50">
                <img
                  src={e.thumbnailUrl || "/placeholder.svg"}
                  alt={`${e.title} thumbnail`}
                  width={440}
                  height={220}
                  className="h-auto w-full"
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
                  className="text-sm font-medium underline-offset-4 hover:underline"
                  aria-label={`View details for ${e.title}`}
                >
                  View Details
                </a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  )
}
