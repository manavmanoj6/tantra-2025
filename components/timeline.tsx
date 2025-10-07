"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

function DayTimeline({ items }: { items: { time: string; label: string }[] }) {
  return (
    <ol className="relative space-y-6 pl-6">
      {/* animated path line */}
      <div
        className="absolute left-[9px] top-0 h-full w-px"
        style={{
          background:
            "linear-gradient(to bottom, color-mix(in oklch, var(--color-primary) 60%, transparent), transparent)",
        }}
      />
      {items.map((it, i) => (
        <li key={i} className="relative">
          <div
            className="absolute left-[-3px] top-1 size-3 rounded-full ring-2 ring-primary"
            style={{ background: "var(--color-accent)" }}
            aria-hidden
          />
          <div className="ml-4">
            <div className="text-sm text-muted-foreground">{it.time}</div>
            <div className="text-base font-semibold">{it.label}</div>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function Timeline() {
  return (
    <Tabs defaultValue="day1" className="w-full">
      <TabsList className="panel-glass">
        <TabsTrigger value="day1">Day 1</TabsTrigger>
        <TabsTrigger value="day2">Day 2</TabsTrigger>
        <TabsTrigger value="day3">Day 3</TabsTrigger>
      </TabsList>
      <div className="panel-glass mt-4 rounded-lg p-6">
        <TabsContent value="day1">
          <DayTimeline
            items={[
              { time: "09:00", label: "Inauguration & Keynote" },
              { time: "11:00", label: "Workshop: AI Foundations" },
              { time: "14:00", label: "Hackathon Kickoff" },
              { time: "18:00", label: "Lightning Talks" },
            ]}
          />
        </TabsContent>
        <TabsContent value="day2">
          <DayTimeline
            items={[
              { time: "10:00", label: "Panel: Future of Robotics" },
              { time: "13:00", label: "CTF Qualifiers" },
              { time: "16:00", label: "Design Sprint Finals" },
              { time: "19:00", label: "Live Demos" },
            ]}
          />
        </TabsContent>
        <TabsContent value="day3">
          <DayTimeline
            items={[
              { time: "10:00", label: "Robo Wars Finals" },
              { time: "12:00", label: "Hackathon Judging" },
              { time: "15:00", label: "Awards & Closing" },
            ]}
          />
        </TabsContent>
      </div>
    </Tabs>
  )
}
