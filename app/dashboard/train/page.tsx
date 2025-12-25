"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

export default function TrainPersonaPage() {
  const [messages, setMessages] = useState([
    { role: "persona", text: "Detective Noir here. What brings you to my office?" },
  ])
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, { role: "user", text: input }])
      setInput("")

      // Simulate persona response
      setTimeout(() => {
        setMessages((prev) => [...prev, { role: "persona", text: "That's interesting. Tell me more about that..." }])
      }, 500)
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">Train Detective Noir</h2>
        <p className="text-muted-foreground">Chat with your persona and refine its behavior</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Window */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="bg-card border-border p-6 h-96 overflow-y-auto space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                    msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </Card>

          <div className="flex gap-2">
            <Textarea
              placeholder="Say something to refine the persona's behavior..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
              className="min-h-12 resize-none bg-card border-border"
            />
            <Button onClick={handleSend} className="bg-primary text-primary-foreground hover:bg-primary/90 self-end">
              Send
            </Button>
          </div>
        </div>

        {/* Training Panel */}
        <div className="space-y-4">
          <Card className="bg-card border-border p-6 space-y-4">
            <h3 className="font-semibold">Training Tools</h3>

            <Button variant="outline" size="sm" className="w-full border-border bg-transparent text-accent">
              Correct Response
            </Button>
            <Button variant="outline" size="sm" className="w-full border-border bg-transparent">
              Reinforce Behavior
            </Button>
            <Button variant="outline" size="sm" className="w-full border-border bg-transparent">
              Edit Constitution
            </Button>
          </Card>

          <Card className="bg-accent/10 border-accent/30 p-6 space-y-3">
            <h4 className="font-semibold text-sm">Training Tips</h4>
            <ul className="text-xs text-muted-foreground space-y-2 list-disc list-inside">
              <li>Provide clear feedback on responses</li>
              <li>Use examples for consistency</li>
              <li>Train on edge cases</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  )
}
