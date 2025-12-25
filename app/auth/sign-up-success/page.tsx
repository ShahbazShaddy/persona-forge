"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"

export default function SignUpSuccessPage() {
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    // Check if user is authenticated and redirect to dashboard
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        router.push("/dashboard")
      }
    }
    checkAuth()
  }, [router, supabase.auth])

  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="border-b border-border px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
        >
          PersonaForge
        </Link>
      </nav>

      {/* Success Message */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <Card className="bg-card border-border w-full max-w-md p-8 space-y-6 text-center">
          <div className="space-y-2">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-3xl">
              ✓
            </div>
            <h1 className="text-3xl font-bold">Account Created!</h1>
            <p className="text-muted-foreground">
              Your account has been successfully created. You can now start creating AI personalities.
            </p>
          </div>

          <div className="bg-accent/10 border border-accent/30 rounded-lg p-4 text-sm text-muted-foreground">
            <p>
              Redirecting you to the dashboard...
            </p>
          </div>

          <div className="space-y-2">
            <Link href="/dashboard" className="block">
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-primary">
                Go to Dashboard
              </Button>
            </Link>
            <Link href="/" className="block">
              <Button variant="outline" className="w-full border-border bg-transparent">
                Back to Home
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-8 text-center text-muted-foreground text-sm">
        <p>PersonaForge © 2025 • Character Design Evolved</p>
      </footer>
    </div>
  )
}
