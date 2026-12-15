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
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Something went wrong.");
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
        <button className="btn btn-ghost" onClick={() => setStatus("idle")}>
          Book another appointment
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h3>Book your check-up</h3>
      <p className="muted">Takes 30 seconds. No payment needed.</p>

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
      <input name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

      <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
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
