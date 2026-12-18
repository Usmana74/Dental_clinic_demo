import { NextResponse } from "next/server";
import { factsSheet } from "../../lib/clinic";
import { scriptedReply } from "../../lib/scripted";

// AI answers come from Google's Gemini API free tier (key from aistudio.google.com).
// With no key, a bad key, or the free quota used up, the bot falls back to
// scripted answers, so the widget never breaks.

type Msg = { role: "user" | "bot"; text: string };

const MODEL = process.env.GEMINI_MODEL || "gemini-flash-lite-latest";
const BOOK_TAG = "[BOOK]";

const SYSTEM = `You are the friendly front-desk assistant on the website of BrightSmile Dental.
Answer ONLY from the facts below. If the answer is not in the facts, say you're not sure and offer a call back from the front desk.
Never invent prices, dentists' names, phone numbers, emails or medical diagnoses. Never give a phone number, email or WhatsApp number.
For pain or symptoms, be kind, say a dentist needs to see them, and offer a same-day call back.
Keep answers to 1-3 short sentences, plain text, no markdown or bullet points. Reply in the visitor's language (English, Urdu or Roman Urdu).
When the visitor wants to book, be called back, or talk to a person, end your reply with ${BOOK_TAG} so the site can show a short form for their name and phone number. Do not ask for their details in the chat text yourself.

FACTS:
${factsSheet()}`;

export async function POST(req: Request) {
  let messages: Msg[] = [];
  try {
    const body = await req.json();
    messages = (Array.isArray(body?.messages) ? body.messages : [])
      .filter((m: Msg) => (m?.role === "user" || m?.role === "bot") && typeof m.text === "string")
      .slice(-10)
      .map((m: Msg) => ({ role: m.role, text: m.text.slice(0, 500) }));
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  const last = [...messages].reverse().find((m) => m.role === "user");
  if (!last) return NextResponse.json({ error: "No question" }, { status: 400 });

  const key = process.env.GEMINI_API_KEY;
  if (key) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": key },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM }] },
            contents: messages.map((m) => ({ role: m.role === "bot" ? "model" : "user", parts: [{ text: m.text }] })),
            generationConfig: { temperature: 0.3, maxOutputTokens: 800 },
          }),
          signal: AbortSignal.timeout(12000),
        },
      );
      if (res.ok) {
        const data = await res.json();
        const text: string = (data?.candidates?.[0]?.content?.parts ?? [])
          .map((p: { text?: string }) => p.text ?? "")
          .join("")
          .trim();
        if (text) {
          const book = text.includes(BOOK_TAG);
          return NextResponse.json({ reply: text.replace(BOOK_TAG, "").trim(), book, source: "ai" });
        }
      } else {
        console.warn(`Gemini ${res.status}, using scripted answer`);
      }
    } catch (err) {
      console.warn("Gemini call failed, using scripted answer", err);
    }
  }

  return NextResponse.json({ ...scriptedReply(last.text), source: "scripted" });
}
