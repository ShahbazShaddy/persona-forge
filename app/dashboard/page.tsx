"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

const mockPersonas = [
  {
    id: 1,
    name: "Detective Noir",
    description: "A cynical 1940s private detective with sharp wit",
    status: "Active",
    avatar: "🔍",
    chats: 342,
  },
  {
    id: 2,
    name: "Dr. Catalyst",
    description: "Enthusiastic science educator for all ages",
    status: "Training",
    avatar: "🔬",
    chats: 189,
  },
  {
    id: 3,
    name: "Luna Dreamer",
    description: "Reflective AI for creative writing inspiration",
    status: "Active",
    avatar: "🌙",
    chats: 567,
  },
]

export default function DashboardHome() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-8 space-y-4">
        <h2 className="text-2xl font-bold">Welcome back to PersonaForge</h2>
        <p className="text-muted-foreground">
          You have 3 active personas. Start creating or training new personalities.
        </p>
        <Link href="/dashboard/create">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary">
            Create New Persona
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Active Personas", value: "3", icon: "🎭" },
          { label: "Total Chats", value: "1.2K", icon: "💬" },
          { label: "Followers", value: "485", icon: "👥" },
          { label: "Earnings", value: "$234", icon: "💰" },
        ].map((stat) => (
          <Card key={stat.label} className="bg-card border-border p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-3xl font-bold mt-2">{stat.value}</p>
              </div>
              <span className="text-3xl">{stat.icon}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* My Personas Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold">My Personas</h3>
          <Link href="/dashboard/personas">
            <Button variant="ghost">View All</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockPersonas.map((persona) => (
            <Card
              key={persona.id}
              className="bg-card border-border overflow-hidden group hover:border-primary/50 transition-colors"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-2xl">
                    {persona.avatar}
                  </div>
                  <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-primary/20 text-primary">
                    {persona.status}
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground">{persona.name}</h4>
                  <p className="text-sm text-muted-foreground">{persona.description}</p>
                </div>

                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-4">{persona.chats} conversations</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost" className="flex-1 text-accent">
                      Chat
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 border-border bg-transparent">
                      Edit
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
