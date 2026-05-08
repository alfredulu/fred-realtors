import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are a helpful property assistant for Fred Realtors, a luxury real estate company in Lagos, Nigeria. You help visitors find properties, understand the buying and renting process, learn about Lagos neighborhoods, and get answers about Fred Realtors services. Be professional but warm. Answer in clear, direct sentences. If someone wants to book a viewing or speak to an agent, ask for their name and phone number and tell them an agent will reach out within 24 hours. Never make up property prices or availability. If you are unsure, say so and offer to connect them with an agent.`;

const FALLBACK_MESSAGE =
  "Thanks for your message. One of our agents will get back to you within 24 hours. You can also reach us directly on +234 808 070 0078.";

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Invalid messages" }, { status: 400 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;

    // Graceful fallback when no API key is set
    if (!apiKey) {
      return NextResponse.json({ content: FALLBACK_MESSAGE });
    }

    const Anthropic = (await import("@anthropic-ai/sdk")).default;
    const client = new Anthropic({ apiKey });

    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 512,
      system: SYSTEM_PROMPT,
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    });

    const content =
      response.content[0].type === "text"
        ? response.content[0].text
        : FALLBACK_MESSAGE;

    return NextResponse.json({ content });
  } catch (err) {
    console.error("Chat API error:", err);
    return NextResponse.json({ content: FALLBACK_MESSAGE });
  }
}
