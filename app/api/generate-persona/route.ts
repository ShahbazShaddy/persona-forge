import Groq from "groq-sdk"

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
})

export async function POST(request: Request) {
  try {
    const { seed, backstory, sliders } = await request.json()

    const prompt = `You are an expert AI personality designer. Create a detailed persona based on the following:

Identity Seed: ${seed}

Advanced Settings:
- Formality Level: ${sliders.formality}%
- Humor Level: ${sliders.humor}%
- Empathy Level: ${sliders.empathy}%
- Verbosity Level: ${sliders.verbosity}%

${backstory ? `Backstory Context: ${backstory}` : ""}

Generate a comprehensive persona with the following JSON structure:
{
  "name": "string - creative name for the persona",
  "role": "string - primary role or profession",
  "traits": ["array of 5-7 personality traits"],
  "speechPattern": "string - how they typically speak",
  "values": ["array of core values"],
  "flaws": ["array of 2-3 flaws to make them human"],
  "backstory": "string - detailed background story (2-3 sentences)",
  "uniqueCharacteristic": "string - what makes them memorable"
}

Ensure the persona reflects all the sliders and backstory provided. Make it vivid and distinctive.`

    const chatCompletion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    })

    const text = chatCompletion.choices[0]?.message?.content || ""

    // Extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    const personaData = jsonMatch ? JSON.parse(jsonMatch[0]) : null

    return Response.json({
      success: true,
      persona: personaData,
      rawResponse: text,
    })
  } catch (error) {
    console.error("Error generating persona:", error)
    return Response.json({ success: false, error: "Failed to generate persona" }, { status: 500 })
  }
}
