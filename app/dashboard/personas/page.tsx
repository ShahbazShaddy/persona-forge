"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Link from "next/link"

const allPersonas = [
  {
    id: 1,
    name: "Detective Noir",
    creator: "You",
    description: "A cynical 1940s private detective",
    rating: 4.8,
    reviews: 142,
    avatar: "🔍",
  },
  {
    id: 2,
    name: "Dr. Catalyst",
    creator: "You",
    description: "Enthusiastic science educator",
    rating: 4.9,
    reviews: 89,
    avatar: "🔬",
  },
  {
    id: 3,
    name: "Luna Dreamer",
    creator: "You",
    description: "Reflective creative writing companion",
    rating: 4.7,
    reviews: 156,
    avatar: "🌙",
  },
  {
    id: 4,
    name: "Code Master",
    creator: "You",
    description: "Expert programming tutor",
    rating: 4.9,
    reviews: 203,
    avatar: "💻",
  },
]

export default function PersonasPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">My Personas</h2>
        <Link href="/dashboard/create">
          <Button className="bg-primary text-primary-foreground">Create New</Button>
        </Link>
      </div>

      <div className="flex gap-4 items-center">
        <Input placeholder="Search personas..." className="max-w-xs bg-card border-border" />
        <Button variant="outline" className="border-border bg-transparent">
          Filter
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allPersonas.map((persona) => (
          <Card
            key={persona.id}
            className="bg-card border-border overflow-hidden hover:border-primary/50 transition-colors group cursor-pointer"
          >
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-4xl">
                  {persona.avatar}
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="font-semibold text-lg">{persona.name}</h3>
                <p className="text-sm text-muted-foreground">by {persona.creator}</p>
              </div>

              <p className="text-sm text-muted-foreground">{persona.description}</p>

              <div className="flex items-center gap-2 text-sm">
                <span className="text-yellow-500">★ {persona.rating}</span>
                <span className="text-muted-foreground">({persona.reviews} reviews)</span>
              </div>

              <div className="pt-4 border-t border-border flex gap-2">
                <Button variant="ghost" size="sm" className="flex-1 text-accent">
                  Chat
                </Button>
                <Button variant="outline" size="sm" className="flex-1 border-border bg-transparent">
                  Train
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
