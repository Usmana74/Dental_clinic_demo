// Single source of truth for the clinic's facts. The page and the chat
// assistant both read from here, so the bot can never contradict the site.

export const clinic = {
  name: "BrightSmile Dental",
  area: "F-7, Islamabad",
  address: "Plot 12, Street 5, F-7/2, Islamabad",
  hours: "Monday to Saturday, 10am to 8pm. Closed on Sunday.",
  since: 2010,
  parking: "Free parking in front of the clinic and on Street 5.",
  payment: "Card, cash and easy monthly instalments.",
  confirm: "The front desk calls back within 2 working hours to confirm the time.",
};

export const treatments = [
  { tag: "Free in December", title: "Check-up & cleaning", text: "Full exam, scale and polish, and X-rays if needed.", price: "Rs 3,500", keys: ["check", "clean", "scal", "polish", "exam", "x-ray", "xray"] },
  { tag: "Most booked", title: "Teeth whitening", text: "In-chair whitening, up to 8 shades brighter in one visit.", price: "Rs 18,000", keys: ["whiten", "white", "bleach", "yellow", "stain"] },
  { tag: "Instalments", title: "Braces & aligners", text: "Metal, ceramic or clear aligners, with monthly plans.", price: "Rs 90,000", keys: ["brace", "align", "invisalign", "crooked", "straight", "orthodon"] },
  { tag: "Same day", title: "Root canal", text: "Painless, single-visit treatment with modern rotary tools.", price: "Rs 12,000", keys: ["root", "canal", "rct", "nerve"] },
  { tag: "Lifetime", title: "Dental implants", text: "Permanent replacement that looks and feels natural.", price: "Rs 120,000", keys: ["implant", "missing", "replace", "lost tooth"] },
  { tag: "Kids", title: "Children's dentistry", text: "Calm first visits and fluoride care for ages 3 and up.", price: "Rs 2,500", keys: ["kid", "child", " son ", "daughter", "baby", "fluoride", "bacha", "bachay"] },
];

export const faqs = [
  { q: "Do you take walk-ins?", a: "Yes, for emergencies. For everything else, book ahead so a dentist is free when you arrive." },
  { q: "Can I pay in instalments?", a: "Braces, aligners and implants can be paid monthly. We explain the plan before you start." },
  { q: "Is the first check-up really free?", a: "Yes, for new patients through December. X-rays are charged only if the dentist needs them." },
  { q: "Where can I park?", a: "There is free parking in front of the clinic and on Street 5." },
];

/** Plain-text facts sheet given to the AI model as its only source of truth. */
export function factsSheet(): string {
  return [
    `Clinic: ${clinic.name}, a family dental clinic in ${clinic.area}, open since ${clinic.since}.`,
    `Address: ${clinic.address}.`,
    `Hours: ${clinic.hours}`,
    `Parking: ${clinic.parking}`,
    `Payment: ${clinic.payment}`,
    `Booking: visitors leave a name and phone number; ${clinic.confirm}`,
    `Offer: new patients get a free first check-up through December.`,
    "Treatments (starting prices in Pakistani rupees):",
    ...treatments.map((t) => `- ${t.title}: from ${t.price}. ${t.text}`),
    "FAQ:",
    ...faqs.map((f) => `- ${f.q} ${f.a}`),
  ].join("\n");
}
