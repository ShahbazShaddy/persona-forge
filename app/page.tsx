"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-50 bg-background/80 backdrop-blur">
        <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          PersonaForge
        </div>
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost">Dashboard</Button>
          </Link>
          <Link href="/auth/sign-up">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <Badge className="inline-block bg-primary/20 text-primary border-primary/50">AI Personality Design</Badge>

          <h1 className="text-5xl md:text-6xl font-bold text-balance leading-tight">
            Create AI Personalities That Think, Remember, and Act
          </h1>

          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            PersonaForge lets you design, train, and deploy fully autonomous AI identities — all from a single prompt.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/auth/sign-up">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary">
                Create Your First Persona
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                size="lg"
                variant="outline"
                className="border-accent text-accent hover:bg-accent/10 bg-transparent"
              >
                Explore Personas
              </Button>
            </Link>
          </div>

          {/* Floating Card Visuals */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-12">
            <Card className="bg-card border-border p-6 space-y-4 hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <span className="text-xl">✨</span>
              </div>
              <h3 className="text-lg font-semibold text-balance">Personality Studio</h3>
              <p className="text-sm text-muted-foreground">
                Fine-tune tone, humor, empathy, and behavior with intuitive sliders
              </p>
            </Card>

            <Card className="bg-card border-border p-6 space-y-4 hover:border-accent/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
                <span className="text-xl">🧠</span>
              </div>
              <h3 className="text-lg font-semibold text-balance">Long-term Memory</h3>
              <p className="text-sm text-muted-foreground">
                Build rich backstories and persistent knowledge for authentic interactions
              </p>
            </Card>

            <Card className="bg-card border-border p-6 space-y-4 hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <span className="text-xl">🚀</span>
              </div>
              <h3 className="text-lg font-semibold text-balance">Deploy Anywhere</h3>
              <p className="text-sm text-muted-foreground">
                Share, embed, or monetize your AI personalities across platforms
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="px-6 py-20 border-t border-border bg-card/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">How It Works</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: 1, title: "Create", desc: "Write a prompt to seed an identity" },
              { step: 2, title: "Train", desc: "Refine behavior, memory, and voice" },
              { step: 3, title: "Deploy", desc: "Share, embed, or monetize" },
            ].map((item) => (
              <div key={item.step} className="text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto text-lg font-bold text-primary-foreground">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">Built for Creators</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "Writers & Roleplayers",
              "Educators & Coaches",
              "Content Creators",
              "Therapy & Reflection",
              "Businesses & Startups",
              "Game Developers",
            ].map((useCase) => (
              <Card
                key={useCase}
                className="bg-card border-border p-6 hover:border-primary/50 transition-colors cursor-pointer"
              >
                <p className="text-lg font-medium">{useCase}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-gradient-to-r from-primary/10 to-accent/10 border-t border-border">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <h2 className="text-3xl font-bold">Start Forging Personalities Today</h2>
          <p className="text-muted-foreground text-lg">Join creators building the future of AI personalities</p>
          <Link href="/auth/sign-up">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary">
              Create Your First Persona
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-12 text-center text-muted-foreground">
        <p>PersonaForge © 2025 • Character Design Evolved</p>
      </footer>
    </div>
  )
}
