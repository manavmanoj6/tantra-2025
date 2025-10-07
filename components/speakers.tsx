import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"

type Speaker = {
  name: string
  title: string
}

const speakers: Speaker[] = [
  { name: "Dr. Ananya Rao", title: "AI Researcher, TechLabs" },
  { name: "Rahul Menon", title: "Security Architect, SafeNet" },
  { name: "Isha Kapoor", title: "Robotics Lead, MechaWorks" },
  { name: "Kiran Thomas", title: "Design Director, PixelCo" },
]

export function Speakers() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {speakers.map((s) => (
        <Card
          key={s.name}
          className="panel-glass transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_0_1rem_var(--color-accent)]"
        >
          <CardHeader>
            <CardTitle className="text-lg">{s.name}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-3">
            <div className="overflow-hidden rounded-full border border-border/50">
              <Image
                src={`/.jpg?height=160&width=160&query=${encodeURIComponent(
                  `${s.name} headshot`,
                )}`}
                width={160}
                height={160}
                alt={`${s.name} headshot`}
              />
            </div>
            <p className="text-center text-sm text-muted-foreground">{s.title}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
