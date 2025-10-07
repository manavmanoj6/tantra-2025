import { Hero } from "@/components/hero"
import { Section } from "@/components/section"
import { Timeline } from "@/components/timeline"
import { Speakers } from "@/components/speakers"
import { ContactForm } from "@/components/contact-form"

export default function Page() {
  return (
    <main>
      <Hero />

      <Section id="about" className="mx-auto max-w-5xl px-6 py-20">
        <div className="panel-glass rounded-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-primary text-glow">About</h2>
          <p className="mt-4 text-pretty text-muted-foreground leading-relaxed">
            Tantra 2025 is the annual technology festival of Vimal Jyothi Engineering College, uniting students,
            innovators, and industry leaders. Experience workshops, cutting-edge competitions, and inspiring talks that
            celebrate creativity and engineering excellence.
          </p>
        </div>
      </Section>

      <Section id="departments" className="mx-auto max-w-6xl px-6 py-20">
        <div className="panel-glass relative overflow-hidden rounded-xl p-8 md:p-12">
          <div className="pointer-events-none absolute inset-0 opacity-25">
            <img
              src={"/placeholder.svg?height=560&width=1280&query=department+collage+neon"}
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent,rgba(0,0,0,0.6))]" />
          </div>
          <div className="relative">
            <h2 className="text-3xl font-bold text-primary text-glow">Explore by Department</h2>
            <p className="mt-3 text-muted-foreground">
              Each branch hosts signature events. Pick your department to view competitions and workshops.
            </p>
            <div className="mt-6">
              <a
                href="/departments"
                className="inline-flex items-center rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-transform duration-300 motion-safe:hover:-translate-y-0.5"
              >
                Browse Departments
              </a>
            </div>
          </div>
        </div>
      </Section>

      <Section id="schedule" className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-3xl font-bold">Schedule</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Explore the day-wise timeline with key sessions and competitions.
        </p>
        <div className="mt-6">
          <Timeline />
        </div>
      </Section>

      <Section id="speakers" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold">Speakers & Guests</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Industry leaders and innovators sharing insights that inspire.
        </p>
        <div className="mt-6">
          <Speakers />
        </div>
      </Section>

      <Section id="register" className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
          <div className="md:col-span-3">
            <ContactForm />
          </div>
          <aside className="panel-glass rounded-xl p-6 md:col-span-2">
            <h3 className="text-xl font-semibold">Visit & Connect</h3>
            <p className="mt-2 text-sm text-muted-foreground">Vimal Jyothi Engineering College, Kannur, Kerala</p>
            <div
              className="mt-4 h-40 w-full rounded-md border border-border/50 bg-secondary/30"
              role="img"
              aria-label="Map placeholder"
            >
              {/* Map placeholder panel; replace with embedded map if needed */}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href="#" aria-label="Instagram" className="text-sm underline-offset-4 hover:underline">
                Instagram
              </a>
              <a href="#" aria-label="Twitter/X" className="text-sm underline-offset-4 hover:underline">
                X
              </a>
              <a href="#" aria-label="LinkedIn" className="text-sm underline-offset-4 hover:underline">
                LinkedIn
              </a>
            </div>
          </aside>
        </div>
      </Section>

      <footer className="mt-6 border-t border-border/50 bg-background/60">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-muted-foreground">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-center md:text-left">© 2025 Tantra • Vimal Jyothi Engineering College</p>
            <div className="flex items-center gap-4">
              <a href="#about" className="underline-offset-4 hover:underline">
                About
              </a>
              <a href="#departments" className="underline-offset-4 hover:underline">
                Departments
              </a>
              <a href="#schedule" className="underline-offset-4 hover:underline">
                Schedule
              </a>
              <a href="#speakers" className="underline-offset-4 hover:underline">
                Speakers
              </a>
              <a href="#register" className="underline-offset-4 hover:underline">
                Register
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
