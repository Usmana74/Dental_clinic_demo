import { NextResponse } from "next/server";

type Lead = {
  name: string;
  phone: string;
  email: string;
  service: string;
  preferredTime: string;
};

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Bots fill the hidden "bot-field" field. Pretend it worked and drop it.
  if (clean(body["bot-field"], 100)) {
    return NextResponse.json({ ok: true });
  }

  const lead: Lead = {
    name: clean(body.name, 80),
    phone: clean(body.phone, 20),
    email: clean(body.email, 120),
    service: clean(body.service, 60),
    preferredTime: clean(body.preferredTime, 30),
  };

  if (lead.name.length < 2 || lead.phone.replace(/\D/g, "").length < 7) {
    return NextResponse.json(
      { error: "Please enter your name and a valid phone number." },
      { status: 400 }
    );
  }

  const webhook = process.env.SHEET_WEBHOOK_URL;
  if (!webhook) {
    // Lets the demo run locally before the Sheet is connected.
    console.log("[lead] SHEET_WEBHOOK_URL not set. Lead received:", lead);
    return NextResponse.json({ ok: true, stored: false });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, source: "Website", submittedAt: new Date().toISOString() }),
      redirect: "follow",
    });
    if (!res.ok) throw new Error(`Sheet webhook returned ${res.status}`);
    return NextResponse.json({ ok: true, stored: true });
  } catch (err) {
    console.error("[lead] Failed to send to Google Sheet:", err);
    return NextResponse.json(
      { error: "We couldn't send your request. Please call us instead." },
      { status: 502 }
    );
  }
}
