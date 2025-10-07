import { getEventById } from "@/lib/events"
import { notFound } from "next/navigation"
import { CTAButton } from "@/components/cta-button"
import { Section } from "@/components/section"
import { MotionImage } from "@/components/motion-image"

export default function EventPage({ params }: { params: { id: string } }) {
  const event = getEventById(params.id)
  if (!event) return notFound()

  return (
    <main>
      <header className="relative">
        <div className="relative h-[46vh] w-full overflow-hidden rounded-none">
          {/* Cinematic hero background */}
          <img
            src={event.heroUrl || "/placeholder.svg"}
            alt={`${event.title} hero background`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.6),transparent_40%)]" />
        </div>
        <div className="mx-auto -mt-20 max-w-5xl px-6">
          <div className="panel-glass rounded-xl p-6">
            <h1 className="text-balance text-3xl font-bold">{event.title}</h1>
            <p className="mt-2 text-muted-foreground">{event.blurb}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <CTAButton asChild>
                <a href={`/events/${event.id}/register`} aria-label={`Register for ${event.title}`}>
                  Register • ₹{event.priceINR}
                </a>
              </CTAButton>
              <a
                href="#details"
                className="text-sm font-medium underline-offset-4 hover:underline"
                aria-label="Jump to details"
              >
                View Details
              </a>
            </div>
          </div>
        </div>
      </header>

      <Section id="details" className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
          <div className="md:col-span-3">
            <h2 className="text-2xl font-semibold">Overview</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{event.description}</p>

            <div className="mt-8 space-y-6">
              <h3 className="text-xl font-semibold">Cinematic Backdrops</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {event.backdropUrls.map((src, i) => (
                  <MotionImage
                    key={i}
                    src={src}
                    alt={`${event.title} backdrop ${i + 1}`}
                    width={800}
                    height={400}
                    className="overflow-hidden rounded-lg"
                  />
                ))}
              </div>
            </div>
          </div>
          <aside className="md:col-span-2">
            <h3 className="text-xl font-semibold">Characters</h3>
            <p className="mt-2 text-sm text-muted-foreground">Stylized character art to amplify the visual vibe.</p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {event.characterUrls.map((src, i) => (
                <MotionImage
                  key={i}
                  src={src}
                  alt={`${event.title} character ${i + 1}`}
                  width={300}
                  height={420}
                  className="overflow-hidden rounded-lg border border-border/50"
                  intensity={4}
                />
              ))}
            </div>

            <div className="mt-8 rounded-lg border border-border/50 p-4">
              <p className="text-sm text-muted-foreground">Entry Fee</p>
              <p className="text-xl font-semibold">₹{event.priceINR}</p>
              <CTAButton asChild className="mt-4 w-full">
                <a href={`/events/${event.id}/register`}>Register Now</a>
              </CTAButton>
            </div>
          </aside>
        </div>
      </Section>
    </main>
  )
}
