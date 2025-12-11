import { NextResponse } from "next/server";
const ai_key = process.env.NEXT_AI_KEY
const ai_model = process.env.NEXT_AI_MODEL

export async function POST(request: Request) {
  const { message } = await request.json();

  try {
    const response = await fetch("http://localhost:1234/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${ai_key}`,
        "HTTP-Referer": "http://localhost:3000", // Optional. Site URL for rankings on openrouter.ai.
        "X-Title": "", // Optional. Site title for rankings on openrouter.ai.
        "Content-Type": "application/json"
    },
      body: JSON.stringify({
        model: ai_model, // ton modèle LMStudio
        messages: [
          { role: "user", content: message }
        ]
      })
    });

    const data = await response.json();

    return NextResponse.json({
      answer: data.choices[0].message.content
    });

  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: "Erreur LMStudio" }, { status: 500 });
  }
}
