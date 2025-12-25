"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function SettingsPage() {
  return (
    <div className="max-w-3xl space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">Settings</h2>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      {/* Profile Settings */}
      <Card className="bg-card border-border p-8 space-y-6">
        <h3 className="text-xl font-semibold">Profile</h3>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              placeholder="Your username"
              defaultValue="john_creator"
              className="bg-background border-border"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              defaultValue="john@example.com"
              className="bg-background border-border"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Input
              id="bio"
              placeholder="Write a short bio"
              defaultValue="AI personality designer and creator"
              className="bg-background border-border"
            />
          </div>
        </div>

        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Save Changes</Button>
      </Card>

      {/* Preferences */}
      <Card className="bg-card border-border p-8 space-y-6">
        <h3 className="text-xl font-semibold">Preferences</h3>

        <div className="space-y-4">
          {[
            { label: "Email Notifications", enabled: true },
            { label: "Marketing Emails", enabled: false },
            { label: "Show Public Profile", enabled: true },
            { label: "Allow Reviews", enabled: true },
          ].map((pref) => (
            <div key={pref.label} className="flex items-center justify-between p-4 rounded-lg bg-background">
              <span className="font-medium">{pref.label}</span>
              <input
                type="checkbox"
                defaultChecked={pref.enabled}
                className="w-5 h-5 rounded accent-primary cursor-pointer"
              />
            </div>
          ))}
        </div>
      </Card>

      {/* Billing */}
      <Card className="bg-card border-border p-8 space-y-6">
        <h3 className="text-xl font-semibold">Billing</h3>

        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-background">
            <p className="text-sm text-muted-foreground">Current Plan</p>
            <p className="text-lg font-semibold mt-2">Creator Pro</p>
            <p className="text-sm text-muted-foreground mt-1">$15/month, renews on Jan 15, 2026</p>
          </div>

          <Button variant="outline" className="border-border bg-transparent">
            Manage Billing
          </Button>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="bg-destructive/10 border-destructive/30 p-8 space-y-6">
        <h3 className="text-xl font-semibold text-destructive">Danger Zone</h3>

        <Button variant="outline" className="border-destructive bg-transparent text-destructive">
          Delete Account
        </Button>
      </Card>
    </div>
  )
}
