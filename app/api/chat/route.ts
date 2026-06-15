import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages format" }, { status: 400 });
    }

    // Convert messages to Gemini format: model/user
    const rawGeminiMessages = messages.map(msg => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content || "" }]
    }));

    // Filter and sanitize the message list for the Gemini API:
    // 1. Must start with a "user" role
    // 2. Roles must strictly alternate between "user" and "model"
    const cleanedMessages: typeof rawGeminiMessages = [];
    for (const msg of rawGeminiMessages) {
      if (cleanedMessages.length === 0) {
        // Find the first user message to open the conversation
        if (msg.role === "user" && msg.parts[0].text.trim()) {
          cleanedMessages.push(msg);
        }
      } else {
        const lastMsg = cleanedMessages[cleanedMessages.length - 1];
        if (lastMsg.role === msg.role) {
          // Merge consecutive same-role messages to maintain alternating flow
          lastMsg.parts[0].text += "\n" + (msg.parts[0].text || "");
        } else if (msg.parts[0].text.trim()) {
          cleanedMessages.push(msg);
        }
      }
    }

    // fallback if no actual user message was found
    if (cleanedMessages.length === 0) {
      return NextResponse.json({ text: "Hello! I am your AI Career Advisor. Please ask me any question to kick off our session!" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: cleanedMessages,
      config: {
        systemInstruction: "You are an expert IT and Tech Career Advisor. Your goal is to guide aspiring professionals about various tech careers, both technical (like software engineering, data science, cybersecurity, cloud ops) and non-technical (like product management, UX UI design, technical writing, scrum master, devrel, product marketing, tech recruiting, sales). Provide high-quality, practical, and highly realistic advice containing specific resources, training paths, and sub-specialties. Use bullet points and paragraphs styled in clean markdown for readability. Highlight whether roles require intensive coding, visual creativity, leadership, or business strategy, so the user can easily evaluate fits.",
        temperature: 0.7,
      }
    });

    return NextResponse.json({ text: response.text || "I was unable to formulate a response. Please ask me a different question about tech careers!" });
  } catch (error: any) {
    console.error("AI chat error:", error);
    return NextResponse.json(
      { error: error?.message || "An error occurred with the AI Career Advisor. Please check your config and try again." }, 
      { status: 500 }
    );
  }
}
