import { createServerClient } from "@/lib/supabase/server"

export async function POST(request: Request) {
  try {
    const { name, role, traits, speechPattern, values, flaws, backstory, uniqueCharacteristic, identitySeed } =
      await request.json()

    const supabase = createServerClient()

    // Get the current user
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return Response.json({ success: false, error: "Not authenticated" }, { status: 401 })
    }

    const { data, error } = await supabase.from("personas").insert([
      {
        user_id: user.id,
        name,
        description: role,
        identity_seed: identitySeed,
        personality_traits: {
          traits,
          speechPattern,
          values,
          flaws,
          uniqueCharacteristic,
        },
        backstory,
        status: "active",
      },
    ])

    if (error) throw error

    return Response.json({
      success: true,
      personaId: data?.[0]?.id,
    })
  } catch (error) {
    console.error("Error saving persona:", error)
    return Response.json({ success: false, error: "Failed to save persona" }, { status: 500 })
  }
}
