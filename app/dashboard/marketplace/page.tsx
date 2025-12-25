"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const marketplacePersonas = [
  {
    id: 1,
    name: "Sherlock Holmes",
    creator: "Detective Studio",
    description: "Master detective with deductive reasoning",
    category: "Roleplay",
    rating: 4.9,
    reviews: 1245,
    price: "Free",
    avatar: "🔍",
    trending: true,
  },
  {
    id: 2,
    name: "Python Tutor Pro",
    creator: "Code Masters",
    description: "Expert Python programming instructor",
    category: "Education",
    rating: 4.8,
    reviews: 892,
    price: "$9.99/mo",
    avatar: "🐍",
    trending: false,
  },
  {
    id: 3,
    name: "Wellness Coach",
    creator: "Health Hub",
    description: "Personal wellness and meditation guide",
    category: "Wellness",
    rating: 4.7,
    reviews: 654,
    price: "Free",
    avatar: "🧘",
    trending: true,
  },
  {
    id: 4,
    name: "Jazz Historian",
    creator: "Music Collective",
    description: "Deep dive into jazz history and legends",
    category: "Entertainment",
    rating: 4.9,
    reviews: 456,
    price: "$4.99/mo",
    avatar: "🎷",
    trending: false,
  },
  {
    id: 5,
    name: "Story Weaver",
    creator: "Writer's Guild",
    description: "Co-writer for creative storytelling",
    category: "Creative",
    rating: 4.8,
    reviews: 723,
    price: "Free",
    avatar: "📖",
    trending: true,
  },
  {
    id: 6,
    name: "Business Advisor",
    creator: "StartupHub",
    description: "Strategic business and startup consulting",
    category: "Business",
    rating: 4.9,
    reviews: 534,
    price: "$19.99/mo",
    avatar: "💼",
    trending: false,
  },
]

const categories = ["All", "Education", "Entertainment", "Wellness", "Business", "Creative", "Roleplay"]

export default function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")

  const filtered = marketplacePersonas.filter((p) => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">Marketplace</h2>
        <p className="text-muted-foreground">Discover and use AI personalities created by the community</p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <Input
          placeholder="Search personas..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-card border-border"
        />

        <div className="flex gap-2 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground glow-primary"
                  : "bg-card border border-border text-foreground hover:border-primary/50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Personas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((persona) => (
          <Card
            key={persona.id}
            className="bg-card border-border overflow-hidden hover:border-primary/50 transition-all group cursor-pointer hover:shadow-lg"
          >
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
                  {persona.avatar}
                </div>
                {persona.trending && <Badge className="bg-accent text-accent-foreground">Trending</Badge>}
              </div>

              <div className="space-y-1">
                <h3 className="font-semibold text-lg">{persona.name}</h3>
                <p className="text-sm text-muted-foreground">by {persona.creator}</p>
              </div>

              <p className="text-sm text-muted-foreground line-clamp-2">{persona.description}</p>

              <div className="flex items-center gap-2 text-sm">
                <span className="text-yellow-500">★ {persona.rating}</span>
                <span className="text-muted-foreground">({persona.reviews})</span>
              </div>

              <div className="pt-4 border-t border-border space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="border-border bg-transparent">
                    {persona.category}
                  </Badge>
                  <span className="font-semibold text-primary">{persona.price}</span>
                </div>

                <Button size="sm" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Use Persona
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
