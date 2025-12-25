"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export default function CreatePersonaPage() {
  const router = useRouter()
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [generatedPersona, setGeneratedPersona] = useState<any>(null)
  const [seed, setSeed] = useState("")
  const [backstory, setBackstory] = useState("")
  const [sliders, setSliders] = useState({
    formality: 50,
    humor: 50,
    empathy: 50,
    verbosity: 50,
  })

  const handleGeneratePersona = async () => {
    if (!seed.trim()) {
      alert("Please enter an identity seed")
      return
    }

    setIsGenerating(true)
    try {
      const response = await fetch("/api/generate-persona", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          seed,
          backstory,
          sliders,
        }),
      })

      const data = await response.json()
      if (data.success) {
        setGeneratedPersona(data.persona)
      } else {
        alert("Failed to generate persona: " + data.error)
      }
    } catch (error) {
      console.error("Error:", error)
      alert("Error generating persona")
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSavePersona = async () => {
    if (!generatedPersona) return

    setIsSaving(true)
    try {
      const response = await fetch("/api/save-persona", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...generatedPersona,
          identitySeed: seed,
        }),
      })

      const data = await response.json()
      if (data.success) {
        alert("Persona saved successfully!")
        router.push(`/dashboard/personas`)
      } else {
        alert("Failed to save persona: " + data.error)
      }
    } catch (error) {
      console.error("Error:", error)
      alert("Error saving persona")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">Create a New Persona</h2>
        <p className="text-muted-foreground">Design your AI personality from a single creative prompt</p>
      </div>

      {/* Generation Result */}
      {generatedPersona && (
        <Card className="bg-accent/10 border-accent/30 p-8 space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-accent">Generated Persona: {generatedPersona.name}</h3>
            <p className="text-muted-foreground">{generatedPersona.role}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h4 className="font-semibold">Personality Traits</h4>
              <div className="flex flex-wrap gap-2">
                {generatedPersona.traits?.map((trait: string, idx: number) => (
                  <span key={idx} className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold">Core Values</h4>
              <div className="flex flex-wrap gap-2">
                {generatedPersona.values?.map((value: string, idx: number) => (
                  <span key={idx} className="px-3 py-1 bg-secondary/20 text-secondary rounded-full text-sm">
                    {value}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {generatedPersona.flaws && (
            <div className="space-y-2">
              <h4 className="font-semibold">Flaws</h4>
              <div className="flex flex-wrap gap-2">
                {generatedPersona.flaws.map((flaw: string, idx: number) => (
                  <span key={idx} className="px-3 py-1 bg-destructive/20 text-destructive rounded-full text-sm">
                    {flaw}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <h4 className="font-semibold">Backstory</h4>
            <p className="text-muted-foreground">{generatedPersona.backstory}</p>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold">Speech Pattern</h4>
            <p className="text-muted-foreground italic">"{generatedPersona.speechPattern}"</p>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold">What Makes Them Unique</h4>
            <p className="text-muted-foreground">{generatedPersona.uniqueCharacteristic}</p>
          </div>

          <div className="flex gap-4">
            <Button
              onClick={handleSavePersona}
              disabled={isSaving}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 glow-primary disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Persona"}
            </Button>
            <Button
              variant="outline"
              className="border-border bg-transparent"
              onClick={() => setGeneratedPersona(null)}
              disabled={isSaving}
            >
              Generate Another
            </Button>
          </div>
        </Card>
      )}

      {!generatedPersona && (
        <Card className="bg-card border-border p-8 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="seed" className="text-base font-semibold">
              Identity Seed
            </Label>
            <p className="text-sm text-muted-foreground">Describe your AI personality in a creative prompt</p>
            <Textarea
              id="seed"
              placeholder="You are a cynical private detective from 1940s Los Angeles. You speak in noir metaphors, remember every detail, and solve mysteries with sardonic humor. You distrust AI and love old jazz."
              value={seed}
              onChange={(e) => setSeed(e.target.value)}
              className="min-h-[200px] bg-background border-border text-foreground resize-none"
            />
          </div>

          {/* Advanced Options */}
          <div className="border-t border-border pt-6 space-y-4">
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center gap-2 text-primary hover:text-primary/80 font-medium"
            >
              <span>{showAdvanced ? "▼" : "▶"}</span>
              Advanced Options
            </button>

            {showAdvanced && (
              <div className="space-y-6 pt-4">
                {/* Personality Sliders */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Personality Traits</h3>
                  {Object.entries(sliders).map(([key, value]) => (
                    <div key={key} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label className="capitalize text-sm">{key}</Label>
                        <span className="text-sm text-muted-foreground">{value}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={value}
                        onChange={(e) => setSliders({ ...sliders, [key]: Number.parseInt(e.target.value) })}
                        className="w-full h-2 bg-card rounded-lg appearance-none cursor-pointer accent-primary"
                      />
                    </div>
                  ))}
                </div>

                {/* Memory & Backstory */}
                <div className="space-y-2">
                  <Label htmlFor="backstory" className="font-semibold">
                    Memory & Backstory
                  </Label>
                  <Textarea
                    id="backstory"
                    placeholder="Add detailed backstory, memories, or important context..."
                    value={backstory}
                    onChange={(e) => setBackstory(e.target.value)}
                    className="min-h-[120px] bg-background border-border resize-none"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-4 pt-4 border-t border-border">
            <Button
              onClick={handleGeneratePersona}
              disabled={isGenerating || !seed.trim()}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 glow-primary disabled:opacity-50"
            >
              {isGenerating ? "Generating..." : "Generate Persona"}
            </Button>
            <Button variant="outline" className="border-border bg-transparent">
              Cancel
            </Button>
          </div>
        </Card>
      )}

      {/* Tips */}
      <Card className="bg-accent/10 border-accent/30 p-6">
        <h3 className="font-semibold mb-3">Tips for Great Personas</h3>
        <ul className="space-y-2 text-sm text-muted-foreground list-disc list-inside">
          <li>Be specific about tone, background, and personality traits</li>
          <li>Include unique speech patterns or vocabulary</li>
          <li>Add memorable details that make your persona distinctive</li>
          <li>Mention how they should handle certain topics or situations</li>
        </ul>
      </Card>
    </div>
  )
}
