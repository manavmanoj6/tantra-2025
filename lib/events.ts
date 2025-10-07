export type DepartmentId = "cse" | "ece" | "eee" | "mech" | "civil" | "aiml"

export type EventInfo = {
  id: string
  title: string
  blurb: string
  description: string
  priceINR: number
  // Fully hard-coded URLs for placeholders per guidelines (no string concatenation)
  thumbnailUrl: string
  heroUrl: string
  backdropUrls: string[]
  characterUrls: string[]
  paymentUrl: string // can be UPI deep link or https payment link
  department: DepartmentId // new field
}

export const events: EventInfo[] = [
  {
    id: "hackathon",
    title: "Hackathon",
    blurb: "24-hour coding sprint with prizes.",
    description:
      "Ship a prototype in 24 hours. Teams of 2–4. Judged on creativity, functionality, and polish. Bring your best ideas and the stamina to build them.",
    priceINR: 499,
    thumbnailUrl: "/hackathon-event-thumbnail-cyberpunk-neon.jpg",
    heroUrl: "/hackathon-hero-image-night-city-neon-rain.jpg",
    backdropUrls: ["/hackathon-code-screens-cinematic.jpg", "/developers-collaborating-neon-lab.jpg"],
    characterUrls: ["/cyberpunk-coder-character-portrait.jpg", "/tech-team-character-poster.jpg"],
    paymentUrl: "upi://pay?pa=tantra@upi&pn=Tantra%20Fest&am=499&tn=Hackathon%20Registration",
    department: "cse",
  },
  {
    id: "robo-wars",
    title: "Robo Wars",
    blurb: "Battle bots face off in the arena.",
    description:
      "Bring your custom-built robots to compete in a knockout arena. Power, control, and strategy define the winners.",
    priceINR: 699,
    thumbnailUrl: "/robo-wars-arena-thumbnail-sparks.jpg",
    heroUrl: "/robotics-arena-neon-steel-cinematic.jpg",
    backdropUrls: ["/robot-closeup-dramatic-lighting.jpg", "/arena-crowd-neon-smoke.jpg"],
    characterUrls: ["/robot-pilot-character-poster.jpg", "/mech-engineer-portrait.jpg"],
    paymentUrl: "upi://pay?pa=tantra@upi&pn=Tantra%20Fest&am=699&tn=Robo%20Wars%20Registration",
    department: "mech",
  },
  {
    id: "ctf",
    title: "CTF",
    blurb: "Capture the Flag cybersecurity challenge.",
    description:
      "Solve real-world security puzzles: web, crypto, forensics, pwn. Solo or duo. Points and leaderboard live.",
    priceINR: 399,
    thumbnailUrl: "/ctf-cybersecurity-grid-thumbnail.jpg",
    heroUrl: "/cybersecurity-terminal-green-matrix.jpg",
    backdropUrls: ["/hacker-lab-neon-glow.jpg", "/terminal-matrix.jpg"],
    characterUrls: ["/hacker-character-portrait.jpg"],
    paymentUrl: "upi://pay?pa=tantra@upi&pn=Tantra%20Fest&am=399&tn=CTF%20Registration",
    department: "cse",
  },
  {
    id: "design",
    title: "Design Sprint",
    blurb: "Rapid prototyping and UX mastery.",
    description:
      "From problem to prototype in one day. Collaborate with designers and product thinkers to craft delightful experiences.",
    priceINR: 299,
    thumbnailUrl: "/design-sketches-neon.jpg",
    heroUrl: "/ux-workshop-cinematic.jpg",
    backdropUrls: ["/wireframes-table.jpg", "/post-it-wall-neon.jpg"],
    characterUrls: ["/designer-portrait-neon.jpg"],
    paymentUrl: "upi://pay?pa=tantra@upi&pn=Tantra%20Fest&am=299&tn=Design%20Sprint%20Registration",
    department: "aiml",
  },
  {
    id: "workshops",
    title: "Workshops",
    blurb: "Hands-on tech sessions by experts.",
    description: "Deep dives into AI, robotics, web, and cloud. Limited seats for maximum hands-on learning.",
    priceINR: 199,
    thumbnailUrl: "/workshop-lab-neon.jpg",
    heroUrl: "/lab-session-cinematic.jpg",
    backdropUrls: ["/hands-on-coding.jpg"],
    characterUrls: ["/mentor-portrait.jpg"],
    paymentUrl: "upi://pay?pa=tantra@upi&pn=Tantra%20Fest&am=199&tn=Workshop%20Registration",
    department: "ece",
  },
  {
    id: "gaming",
    title: "Esports",
    blurb: "Competitive gaming tournaments.",
    description: "Show your skills in popular titles. Brackets, shoutcasters, and high-energy finals.",
    priceINR: 249,
    thumbnailUrl: "/esports-stage-neon.jpg",
    heroUrl: "/gaming-arena-cinematic.jpg",
    backdropUrls: ["/shoutcaster-booth.jpg", "/players-focus.jpg"],
    characterUrls: ["/esports-pro-portrait.jpg"],
    paymentUrl: "upi://pay?pa=tantra@upi&pn=Tantra%20Fest&am=249&tn=Esports%20Registration",
    department: "eee",
  },
]

export function getEvents() {
  return events
}

export function getEventById(id: string) {
  return events.find((e) => e.id === id)
}

export function getEventsByDepartment(dept: DepartmentId) {
  return events.filter((e) => e.department === dept)
}

export function getDepartments() {
  const set = new Set<DepartmentId>(events.map((e) => e.department))
  return Array.from(set)
}
