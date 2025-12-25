"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">Analytics</h2>
        <p className="text-muted-foreground">Track your persona performance and engagement</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Chats", value: "12,453", change: "+12%" },
          { label: "Active Users", value: "342", change: "+8%" },
          { label: "Avg Rating", value: "4.8", change: "+0.2" },
          { label: "Revenue", value: "$2,145", change: "+24%" },
        ].map((metric) => (
          <Card key={metric.label} className="bg-card border-border p-6">
            <p className="text-sm text-muted-foreground">{metric.label}</p>
            <p className="text-3xl font-bold mt-2">{metric.value}</p>
            <p className="text-sm text-accent mt-2">{metric.change}</p>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border p-6 space-y-4">
          <h3 className="font-semibold">Chat Activity (Last 7 Days)</h3>
          <div className="space-y-4">
            {[
              { day: "Mon", value: 340, max: 400 },
              { day: "Tue", value: 380, max: 400 },
              { day: "Wed", value: 320, max: 400 },
              { day: "Thu", value: 395, max: 400 },
              { day: "Fri", value: 425, max: 400 },
              { day: "Sat", value: 450, max: 400 },
              { day: "Sun", value: 410, max: 400 },
            ].map((item) => (
              <div key={item.day} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span>{item.day}</span>
                  <span className="font-semibold">{item.value}</span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent"
                    style={{ width: `${(item.value / item.max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-card border-border p-6 space-y-4">
          <h3 className="font-semibold">Top Personas</h3>
          <div className="space-y-3">
            {[
              { name: "Detective Noir", chats: 5678, trend: "↑" },
              { name: "Dr. Catalyst", chats: 3245, trend: "↑" },
              { name: "Luna Dreamer", chats: 2890, trend: "↓" },
            ].map((persona) => (
              <div key={persona.name} className="flex items-center justify-between p-3 rounded-lg bg-background">
                <div className="space-y-1">
                  <p className="font-semibold text-sm">{persona.name}</p>
                  <p className="text-xs text-muted-foreground">{persona.chats} chats</p>
                </div>
                <Badge
                  className={persona.trend === "↑" ? "bg-accent/20 text-accent" : "bg-destructive/20 text-destructive"}
                >
                  {persona.trend}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* User Feedback */}
      <Card className="bg-card border-border p-6 space-y-4">
        <h3 className="font-semibold">Recent Feedback</h3>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {[
            {
              author: "User #342",
              feedback: "Love the personality! Very authentic.",
              rating: 5,
            },
            { author: "User #521", feedback: "Interesting but needs more depth", rating: 3 },
            {
              author: "User #189",
              feedback: "Best experience I've had!",
              rating: 5,
            },
          ].map((item) => (
            <div key={item.author} className="border-b border-border pb-3 last:border-0 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-sm">{item.author}</span>
                <span className="text-yellow-500">{"★".repeat(item.rating)}</span>
              </div>
              <p className="text-sm text-muted-foreground">{item.feedback}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
