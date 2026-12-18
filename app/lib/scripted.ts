// Scripted answers used when no AI key is set, or the free AI quota runs out.
// Keyword matching over the same facts the AI gets, so answers stay accurate.
import { clinic, treatments } from "./clinic";

export type BotReply = { reply: string; book: boolean };

const has = (text: string, words: string[]) => words.some((w) => text.includes(w));

export function scriptedReply(raw: string): BotReply {
  const t = ` ${raw.toLowerCase()} `;
  const hits = treatments.filter((tr) => has(t, tr.keys));

  if (has(t, ["book", "appointment", "appoint", "slot", "call me", "call back", "callback", "schedule"])) {
    return { reply: "Happy to set that up. Leave your name and phone number below and the front desk will call you within 2 working hours to confirm a time.", book: true };
  }
  if (has(t, ["pain", "hurt", "emergency", "swollen", "swelling", "broken", "bleed", "dard"])) {
    return { reply: "Sorry you're in pain. We see emergencies the same day, walk-ins included. Leave your name and number and we'll call you right back with the first free slot.", book: true };
  }
  if (hits.length && has(t, ["price", "cost", "fee", "charge", "how much", "rate", "kitn", "qeemat", " rs", "rupee", "pkr"])) {
    return { reply: hits.map((h) => `${h.title} starts from ${h.price}. ${h.text}`).join(" ") + " The dentist gives you a written price before any treatment.", book: false };
  }
  if (hits.length) {
    return { reply: hits.map((h) => `${h.title}: ${h.text} From ${h.price}.`).join(" ") + " Want me to book you in?", book: false };
  }
  if (has(t, ["price", "cost", "fee", "charges", "how much", "rates", "kitn", "qeemat", "list"])) {
    return { reply: "Our starting prices: " + treatments.map((h) => `${h.title} ${h.price}`).join(", ") + ". The first check-up is free for new patients in December.", book: false };
  }
  if (has(t, ["hour", "open", "close", "timing", "time", "sunday", "saturday", "today", "when", "kab"])) {
    return { reply: `We're open ${clinic.hours}`, book: false };
  }
  if (has(t, ["where", "location", "address", "direction", "map", "park", "kahan", "located"])) {
    return { reply: `We're at ${clinic.address}. ${clinic.parking}`, book: false };
  }
  if (has(t, ["instal", "monthly", "pay", "card", "cash", "plan", "emi", "qist"])) {
    return { reply: `We take ${clinic.payment.toLowerCase()} Braces, aligners and implants can be paid monthly, and we explain the plan before you start.`, book: false };
  }
  if (has(t, ["free", "offer", "discount", "deal"])) {
    return { reply: "New patients get a free first check-up through December. X-rays are charged only if the dentist needs them.", book: false };
  }
  if (has(t, ["walk", "without appointment"])) {
    return { reply: "Walk-ins are welcome for emergencies. For anything else, book ahead so a dentist is free when you arrive.", book: false };
  }
  if (has(t, ["treatment", "service", "what do you", "offer", "do you do"])) {
    return { reply: "We offer " + treatments.map((h) => h.title.toLowerCase()).join(", ") + ". Ask me about any of them, or about prices.", book: false };
  }
  if (has(t, [" hi ", " hello", " hey", "salam", "aoa", "assalam"])) {
    return { reply: "Hi! I can answer questions about prices, opening hours, location and treatments, or book you a visit.", book: false };
  }
  if (has(t, ["thank", "shukria", "great", "ok ", "okay"])) {
    return { reply: "You're welcome! Anything else I can help with?", book: false };
  }
  if (has(t, ["phone", "number", "contact", "whatsapp", "email", "talk to", "human", "person"])) {
    return { reply: "Leave your name and number here and someone from the front desk will call you back within 2 working hours.", book: true };
  }
  return { reply: "I'm not sure about that one, but the front desk can help. Leave your name and number and they'll call you back, or ask me about prices, hours, location or treatments.", book: true };
}
