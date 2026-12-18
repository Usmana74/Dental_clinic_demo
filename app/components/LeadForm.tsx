"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      // 1. Netlify Forms stores the lead and emails the owner.
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error("We couldn't send your request. Please call us instead.");

      // 2. Optional: also copy the lead to a Google Sheet if SHEET_WEBHOOK_URL is set.
      fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      }).catch(() => {});

      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div className="form success" role="status">
        <h3>Thank you, your request is in.</h3>
        <p className="muted">We&apos;ll call you within 2 working hours to confirm your appointment.</p>
        <button className="btn btn-outline" onClick={() => setStatus("idle")}>
          Book another appointment
        </button>
      </div>
    );
  }

  return (
    <form className="form" name="appointment" method="POST" onSubmit={handleSubmit}>
      <input type="hidden" name="form-name" value="appointment" />
      <input type="hidden" name="subject" value="New appointment request from BrightSmile website" />
      <input type="hidden" name="source" value="Booking form" />
      <h3>Request an appointment</h3>

      <div className="f2">
        <label className="fld">
          Full name
          <input name="name" required minLength={2} maxLength={80} autoComplete="name" placeholder="Your name" />
        </label>
        <label className="fld">
          Phone
          <input name="phone" required type="tel" maxLength={20} autoComplete="tel" placeholder="03xx xxxxxxx" />
        </label>
      </div>

      <label className="fld">
        Email (optional)
        <input name="email" type="email" maxLength={120} autoComplete="email" placeholder="you@example.com" />
      </label>

      <div className="f2">
        <label className="fld">
          Treatment
          <select name="service" defaultValue="Check-up and cleaning">
            <option>Check-up and cleaning</option>
            <option>Tooth pain or emergency</option>
            <option>Teeth whitening</option>
            <option>Braces or aligners</option>
            <option>Root canal</option>
            <option>Implants</option>
            <option>Children&apos;s dentistry</option>
            <option>Something else</option>
          </select>
        </label>
        <label className="fld">
          Preferred time
          <select name="preferredTime" defaultValue="Any time">
            <option>Any time</option>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
          </select>
        </label>
      </div>

      {/* Honeypot field: real visitors never see or fill this. */}
      <input name="bot-field" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

      <button className="btn btn-green btn-block" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Request appointment"}
      </button>
      <p className="small">We reply within 2 working hours. No spam, ever.</p>

      {status === "error" && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
