import { notFound } from "next/navigation"
import { getDepartmentById } from "@/lib/departments"
import { getEventsByDepartment } from "@/lib/events"
import { Section } from "@/components/section"
import { CTAButton } from "@/components/cta-button"

export default function DepartmentDetailPage({ params }: { params: { dept: string } }) {
  const dept = getDepartmentById(params.dept as any)
  if (!dept) return notFound()
  const events = getEventsByDepartment(dept.id)

  return (
    <main>
      <header className="relative">
        <div className="relative h-[40vh] w-full overflow-hidden">
          <img
            src={dept.heroUrl || "/placeholder.svg"}
            alt={`${dept.name} hero`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.55),transparent_40%)]" />
        </div>
        <div className="mx-auto -mt-20 max-w-6xl px-6">
          <div className="panel-glass rounded-xl p-6">
            <h1 className="text-3xl font-bold">{dept.name}</h1>
            <p className="mt-2 text-muted-foreground">{dept.blurb}</p>
            <div className="mt-4">
              <CTAButton asChild>
                <a href="/departments">All Departments</a>
              </CTAButton>
            </div>
          </div>
        </div>
      </header>

      <Section className="mx-auto max-w-6xl px-6 py-16">
        {events.length === 0 ? (
          <p className="text-muted-foreground">No events found for this department yet. Check back soon.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((e) => (
              <div
                key={e.id}
                className="panel-glass neon-ring overflow-hidden rounded-xl transition-transform duration-300 motion-safe:hover:-translate-y-1"
              >
                <div className="relative h-40 w-full">
                  <img
                    src={e.thumbnailUrl || "/placeholder.svg"}
                    alt={`${e.title} thumbnail`}
                    className="h-full w-full object-cover transition-transform duration-500 motion-safe:hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.4),transparent_50%)]" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold">{e.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{e.blurb}</p>
                  <div className="mt-4 flex items-center gap-3">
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
                      Details
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>
    </main>
  )
}
