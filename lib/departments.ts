import type { DepartmentId } from "./events"

export type DepartmentInfo = {
  id: DepartmentId
  name: string
  blurb: string
  heroUrl: string
  tileUrl: string
}

export const departments: DepartmentInfo[] = [
  {
    id: "cse",
    name: "Computer Science",
    blurb: "Code, cyber, and cloud — future-ready tech.",
    heroUrl: "/placeholder.svg?height=560&width=1280",
    tileUrl: "/placeholder.svg?height=220&width=440",
  },
  {
    id: "ece",
    name: "Electronics & Comm.",
    blurb: "Signals, systems, and cutting-edge circuits.",
    heroUrl: "/placeholder.svg?height=560&width=1280",
    tileUrl: "/placeholder.svg?height=220&width=440",
  },
  {
    id: "eee",
    name: "Electrical",
    blurb: "Power, drives, and intelligent grids.",
    heroUrl: "/placeholder.svg?height=560&width=1280",
    tileUrl: "/placeholder.svg?height=220&width=440",
  },
  {
    id: "mech",
    name: "Mechanical",
    blurb: "Machines, robotics, and manufacturing.",
    heroUrl: "/placeholder.svg?height=560&width=1280",
    tileUrl: "/placeholder.svg?height=220&width=440",
  },
  {
    id: "civil",
    name: "Civil",
    blurb: "Structures, design, and sustainable cities.",
    heroUrl: "/placeholder.svg?height=560&width=1280",
    tileUrl: "/placeholder.svg?height=220&width=440",
  },
  {
    id: "aiml",
    name: "AI & ML",
    blurb: "Intelligence engineered — models to products.",
    heroUrl: "/placeholder.svg?height=560&width=1280",
    tileUrl: "/placeholder.svg?height=220&width=440",
  },
]

export function getAllDepartments() {
  return departments
}

export function getDepartmentById(id: DepartmentId) {
  return departments.find((d) => d.id === id)
}
