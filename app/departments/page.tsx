import { getAllDepartments } from "@/lib/departments"
import { Section } from "@/components/section"
import { CTAButton } from "@/components/cta-button"

export default function DepartmentsPage() {
  const depts = getAllDepartments()
  return (
    <main>
      <Section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-primary text-glow">Choose a Department</h1>
          <p className="mt-2 text-muted-foreground">Explore events curated by each branch.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {depts.map((d) => (
            <a
              key={d.id}
              href={`/departments/${d.id}`}
              className="group panel-glass relative overflow-hidden rounded-xl"
              aria-label={`Open ${d.name}`}
            >
              <div className="relative h-40 w-full">
                <img
                  src={d.tileUrl || "/placeholder.svg"}
                  alt={`${d.name} tile image`}
                  className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.5),transparent_50%)]" />
              </div>
              <div className="p-5">
                <h2 className="text-lg font-semibold">{d.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{d.blurb}</p>
                <CTAButton className="mt-4">View Events</CTAButton>
              </div>
            </a>
          ))}
        </div>
      </Section>
    </main>
  )
}
