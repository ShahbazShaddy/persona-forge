"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for trying PersonaForge",
    features: [
      "Create up to 3 personas",
      "Limited training & memory",
      "Basic personality controls",
      "Community marketplace access",
      "Standard support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Creator Pro",
    price: "$15",
    period: "/month",
    description: "For serious persona creators",
    features: [
      "Unlimited personas",
      "Advanced training & memory",
      "Full personality customization",
      "Monetization features",
      "Analytics & insights",
      "Priority support",
      "Custom branding",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organizations & teams",
    features: [
      "Everything in Creator Pro",
      "Team collaboration",
      "Private deployments",
      "White-label solutions",
      "Advanced security & RLS",
      "Dedicated support",
      "Custom integrations",
    ],
    cta: "Contact Sales",
    popular: false,
  },
]

export default function PricingPage() {
  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-50 bg-background/80 backdrop-blur">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-bold text-white">
            P
          </div>
          <span className="text-xl font-bold">PersonaForge</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost">Home</Button>
          </Link>
          <Link href="/auth/sign-up">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 px-6 py-20">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Simple, Transparent Pricing</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that fits your needs. Always flexible, always fair.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan) => (
              <Card
                key={plan.name}
                className={`border-border p-8 space-y-6 flex flex-col relative ${
                  plan.popular ? "ring-2 ring-primary bg-card" : "bg-card"
                }`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                    Most Popular
                  </Badge>
                )}

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm">{plan.description}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                  </div>
                </div>

                <Button
                  size="lg"
                  className={
                    plan.popular
                      ? "w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-primary"
                      : "w-full bg-transparent border border-border text-foreground hover:bg-card"
                  }
                >
                  {plan.cta}
                </Button>

                <div className="border-t border-border" />

                <ul className="space-y-3 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <span className="text-primary mt-0.5">✓</span>
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="bg-card border border-border rounded-lg p-12 space-y-8 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-center">Frequently Asked Questions</h2>

            <div className="space-y-6">
              {[
                {
                  q: "Can I switch plans anytime?",
                  a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.",
                },
                {
                  q: "Do you offer refunds?",
                  a: "We offer a 30-day money-back guarantee if you're not satisfied with Creator Pro.",
                },
                {
                  q: "What's included in Enterprise?",
                  a: "Enterprise includes white-label solutions, team collaboration, advanced security, and dedicated support.",
                },
              ].map((faq) => (
                <div key={faq.q} className="space-y-2">
                  <h4 className="font-semibold">{faq.q}</h4>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-12 text-center text-muted-foreground">
        <p>PersonaForge © 2025 • Character Design Evolved</p>
      </footer>
    </div>
  )
}
