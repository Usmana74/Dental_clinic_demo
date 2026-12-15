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
      <div className="form-card success" role="status">
        <h3>Thank you, your request is in.</h3>
        <p>We&apos;ll call you within one working hour to confirm your appointment.</p>
        <button className="pill pill-outline" onClick={() => setStatus("idle")}>
          Book another appointment
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" name="appointment" method="POST" onSubmit={handleSubmit}>
      <input type="hidden" name="form-name" value="appointment" />
      <input type="hidden" name="subject" value="New appointment request from BrightSmile website" />
      <p className="eyebrow">Book a visit</p>
      <h3>Request an appointment</h3>
      <p className="muted">Takes 30 seconds. We call you back within one working hour.</p>

      <label>
        Full name
        <input name="name" required minLength={2} maxLength={80} autoComplete="name" />
      </label>

      <label>
        Phone
        <input name="phone" required type="tel" maxLength={20} autoComplete="tel" />
      </label>

      <label>
        Email
        <input name="email" type="email" maxLength={120} autoComplete="email" />
      </label>

      <label>
        What do you need?
        <select name="service" defaultValue="Check-up and cleaning">
          <option>Check-up and cleaning</option>
          <option>Tooth pain or emergency</option>
          <option>Teeth whitening</option>
          <option>Braces or aligners</option>
          <option>Implants</option>
          <option>Something else</option>
        </select>
      </label>

      <label>
        Preferred time
        <select name="preferredTime" defaultValue="Any time">
          <option>Any time</option>
          <option>Morning</option>
          <option>Afternoon</option>
          <option>Evening</option>
        </select>
      </label>

      {/* Honeypot field: real visitors never see or fill this. */}
      <input name="bot-field" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

      <button className="pill pill-primary pill-block" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Request my appointment"}
      </button>

      {status === "error" && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
