"use client";

import { useEffect, useRef, useState } from "react";
import { scriptedReply } from "../lib/scripted";
import { treatments } from "../lib/clinic";

type Msg = { role: "user" | "bot"; text: string; form?: boolean };

const GREETING = "Hi! I'm the BrightSmile assistant. Ask me about prices, opening hours, location or treatments, or I can book you a visit.";
const CHIPS = ["How much is whitening?", "When are you open?", "Where are you?", "Book a visit"];

function Spark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="currentColor" d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" />
    </svg>
  );
}
function Close() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
function Send() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="currentColor" d="M3.4 20.4l17.5-7.5a1 1 0 000-1.8L3.4 3.6a.9.9 0 00-1.3 1l1.9 6.4 9 1-9 1-1.9 6.4a.9.9 0 001.3 1z" />
    </svg>
  );
}

function ChatLeadForm({ notes, onDone }: { notes: string; onDone: (name: string) => void }) {
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const fd = new FormData(e.currentTarget);
    const hit = treatments.find((t) => t.keys.some((k) => notes.toLowerCase().includes(k.trim())));
    const data: Record<string, string> = {
      "form-name": "appointment",
      subject: "New lead from the BrightSmile chat assistant",
      name: String(fd.get("name") || ""),
      phone: String(fd.get("phone") || ""),
      email: "",
      service: hit ? hit.title : "Chat enquiry",
      preferredTime: "Any time",
      source: "AI chat",
      notes: notes.slice(0, 900),
      "bot-field": String(fd.get("bot-field") || ""),
    };
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      if (!res.ok) throw new Error();
      fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).catch(() => {});
      onDone(data.name);
    } catch {
      setState("error");
    }
  }

  return (
    <form className="cw-lead" onSubmit={submit}>
      <input name="name" required minLength={2} maxLength={80} placeholder="Your name" autoComplete="name" aria-label="Your name" />
      <input name="phone" required type="tel" maxLength={20} placeholder="Phone (03xx xxxxxxx)" autoComplete="tel" aria-label="Phone" />
      <input name="bot-field" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <button className="btn btn-green" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending..." : "Request a call back"}
      </button>
      {state === "error" && <p className="cw-err">That didn&apos;t go through. Please try again.</p>}
    </form>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "bot", text: GREETING }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [booked, setBooked] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // ?open=1 opens the assistant straight away (handy for screenshots and demos).
    if (new URLSearchParams(window.location.search).get("open") === "1") setOpen(true);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy, open]);

  useEffect(() => {
    document.body.classList.toggle("cw-lock", open);
  }, [open]);

  async function ask(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const next: Msg[] = [...msgs.filter((m) => !m.form), { role: "user", text: q }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    let reply = "";
    let book = false;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.map(({ role, text }) => ({ role, text })) }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      reply = data.reply;
      book = !!data.book;
    } catch {
      ({ reply, book } = scriptedReply(q));
    }
    const out: Msg[] = [...next, { role: "bot", text: reply }];
    if (book && !booked) out.push({ role: "bot", text: "", form: true });
    setMsgs(out);
    setBusy(false);
  }

  const notes = msgs.filter((m) => m.role === "user").map((m) => `Q: ${m.text}`).join("\n");
  const userAsked = msgs.some((m) => m.role === "user");

  function done(name: string) {
    setBooked(true);
    setMsgs((m) => [
      ...m.filter((x) => !x.form),
      { role: "bot", text: `Thanks, ${name.split(" ")[0]}! Your request is in. The front desk will call you within 2 working hours to confirm a time.` },
    ]);
  }

  const panel = (
    <div className="cw-panel" role="dialog" aria-label="Chat with BrightSmile assistant">
      <div className="cw-head">
        <div className="cw-kicker"><Spark /> BrightSmile assistant</div>
        <div className="cw-title serif">How can we <em>help</em> today?</div>
        <button className="cw-x" onClick={() => setOpen(false)} aria-label="Close chat"><Close /></button>
      </div>

      <div className="cw-list" ref={listRef} aria-live="polite">
        {msgs.map((m, i) =>
          m.form ? (
            <ChatLeadForm key={i} notes={notes} onDone={done} />
          ) : (
            <div key={i} className={`cw-msg cw-${m.role}`}>{m.text}</div>
          ),
        )}
        {busy && <div className="cw-msg cw-bot cw-typing"><i /><i /><i /></div>}
        {!userAsked && (
          <div className="cw-chips">
            {CHIPS.map((c) => (
              <button key={c} onClick={() => ask(c)}>{c}</button>
            ))}
          </div>
        )}
      </div>

      <form className="cw-input" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your question..." maxLength={500} aria-label="Your question" />
        <button type="submit" aria-label="Send" disabled={!input.trim() || busy}><Send /></button>
      </form>
      <div className="cw-foot">AI assistant · answers from this clinic&apos;s info only</div>
    </div>
  );

  return (
    <div className={`cw${open ? " cw-open" : ""}`}>
      {open && <div className="cw-scrim" onClick={() => setOpen(false)} />}
      {open ? panel : (
        <button className="cw-launch" onClick={() => setOpen(true)}><Spark /> Ask a question</button>
      )}
    </div>
  );
}
