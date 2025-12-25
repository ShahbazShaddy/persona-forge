"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function PersonaProfilePage({ params }: { params: { id: string } }) {
  // Mock data - in a real app, fetch by params.id
  const persona = {
    name: "Detective Noir",
    creator: "You",
    avatar: "🔍",
    rating: 4.8,
    reviews: 342,
    followers: 1240,
    chats: 5678,
    price: "Free",
    category: "Roleplay",
    description:
      "A cynical private detective from 1940s Los Angeles. Speaks in noir metaphors, remembers every detail, and solves mysteries with sardonic humor.",
    personality: {
      formality: 35,
      humor: 75,
      empathy: 45,
      verbosity: 65,
    },
    tags: ["Roleplay", "Mystery", "Detective", "Noir", "1940s", "Interactive"],
  }

  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* Navigation */}
      <nav className="border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-50 bg-background/80 backdrop-blur">
        <Link
          href="/"
          className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
        >
          PersonaForge
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost">Dashboard</Button>
          </Link>
          <Link href="/pricing">
            <Button variant="ghost">Pricing</Button>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-12 space-y-8">
        {/* Header Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Persona Info */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-6xl">
                {persona.avatar}
              </div>

              <div className="flex-1 space-y-3">
                <div className="space-y-1">
                  <h1 className="text-4xl font-bold">{persona.name}</h1>
                  <p className="text-muted-foreground">by {persona.creator}</p>
                </div>

                <div className="flex gap-2 flex-wrap">
                  <Badge className="bg-primary text-primary-foreground">{persona.category}</Badge>
                  <Badge variant="outline" className="border-border bg-transparent">
                    {persona.price}
                  </Badge>
                </div>

                <div className="flex gap-6 text-sm">
                  <div>
                    <p className="text-muted-foreground">Rating</p>
                    <p className="font-semibold">
                      {persona.rating} <span className="text-yellow-500">★</span>
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Reviews</p>
                    <p className="font-semibold">{persona.reviews}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Followers</p>
                    <p className="font-semibold">{persona.followers}</p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">{persona.description}</p>

            {/* Personality Traits */}
            <Card className="bg-card border-border p-6 space-y-4">
              <h3 className="font-semibold">Personality Traits</h3>
              <div className="space-y-3">
                {Object.entries(persona.personality).map(([key, value]) => (
                  <div key={key} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="capitalize text-muted-foreground">{key}</span>
                      <span className="font-semibold">{value}%</span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary to-accent" style={{ width: `${value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Tags */}
            <div className="space-y-3">
              <h3 className="font-semibold">Tags</h3>
              <div className="flex gap-2 flex-wrap">
                {persona.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="border-border bg-transparent">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar CTA */}
          <div className="space-y-4">
            <Card className="bg-gradient-to-b from-primary/20 to-accent/20 border-primary/30 p-6 space-y-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Total Interactions</p>
                <p className="text-3xl font-bold">{persona.chats.toLocaleString()}</p>
              </div>

              <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-primary">
                Chat Now
              </Button>

              <Button variant="outline" size="lg" className="w-full border-border bg-transparent">
                Subscribe
              </Button>

              <Button variant="ghost" size="lg" className="w-full text-accent">
                Follow Creator
              </Button>

              <div className="pt-4 border-t border-border">
                <Button variant="ghost" size="sm" className="w-full text-accent text-xs">
                  Tip Creator
                </Button>
              </div>
            </Card>

            <Card className="bg-card border-border p-6 space-y-3">
              <h4 className="font-semibold text-sm">About Creator</h4>
              <p className="text-sm text-muted-foreground">
                Experienced in creating immersive AI personalities with deep character development.
              </p>
            </Card>
          </div>
        </div>

        {/* Reviews Section */}
        <Card className="bg-card border-border p-8 space-y-6">
          <h2 className="text-2xl font-bold">Reviews</h2>

          <div className="space-y-4">
            {[
              { author: "Sarah M.", rating: 5, text: "Amazing personality! So immersive and fun." },
              { author: "John D.", rating: 4, text: "Great character, very entertaining." },
              { author: "Alex K.", rating: 5, text: "Best mystery persona I've used." },
            ].map((review) => (
              <div key={review.author} className="border-b border-border pb-4 last:border-0 last:pb-0 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{review.author}</span>
                  <span className="text-yellow-500">
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </span>
                </div>
                <p className="text-muted-foreground">{review.text}</p>
              </div>
            ))}
          </div>

          <Button variant="outline" className="w-full border-border bg-transparent">
            View All Reviews
          </Button>
        </Card>
      </main>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-12 text-center text-muted-foreground mt-12">
        <p>PersonaForge © 2025 • Character Design Evolved</p>
      </footer>
    </div>
  )
}
