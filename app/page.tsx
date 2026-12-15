import LeadForm from "./components/LeadForm";

const services = [
  { title: "Check-ups and cleaning", text: "A full exam, digital X-rays and a gentle clean in one 45-minute visit." },
  { title: "Emergency care", text: "Tooth pain or a broken tooth? Same-day slots are held for emergencies." },
  { title: "Teeth whitening", text: "Up to 8 shades brighter in a single session, with sensitivity care." },
  { title: "Braces and aligners", text: "Clear aligners and modern braces with a plan you can see before you start." },
  { title: "Dental implants", text: "Permanent replacement teeth, planned with 3D scans for a precise fit." },
  { title: "Kids' dentistry", text: "Calm, friendly visits that make children look forward to the dentist." },
];

const reasons = [
  { stat: "4.9/5", label: "from 600+ patient reviews" },
  { stat: "Same week", label: "appointments for new patients" },
  { stat: "Until 9 PM", label: "open on weekday evenings" },
  { stat: "Fixed prices", label: "quoted before any treatment" },
];

const testimonials = [
  { quote: "I've avoided dentists for years. They explained everything and I didn't feel a thing.", name: "Sara K." },
  { quote: "Booked online at night, got a call at 9 the next morning, and was seen the same week.", name: "Omar R." },
  { quote: "Clear prices up front and no surprise add-ons. My whole family goes here now.", name: "Ayesha M." },
];

const faqs = [
  { q: "Do I need to pay to book?", a: "No. Booking is free and you only pay after your visit." },
  { q: "How fast can I be seen?", a: "Most new patients are seen within the same week. Emergencies are seen the same day." },
  { q: "Do you treat children?", a: "Yes, from age 3 upwards, in a relaxed and child-friendly room." },
  { q: "What are your opening hours?", a: "Monday to Saturday, 10 AM to 9 PM. Closed on Sundays." },
];

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <span className="logo">BrightSmile<span className="logo-dot">.</span></span>
          <a className="btn btn-primary btn-small" href="#book">Book now</a>
        </div>
      </header>

      <main>
        <section className="hero" id="book">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">Family and cosmetic dentistry</p>
              <h1>Gentle dental care, booked in 30 seconds.</h1>
              <p className="lead">
                Same-week appointments, evening hours and fixed prices quoted before we start.
                No waiting lists, no surprise bills.
              </p>
              <ul className="checks">
                <li>Same-day emergency slots</li>
                <li>Pain-free treatment options</li>
                <li>Open until 9 PM on weekdays</li>
              </ul>
            </div>
            <LeadForm />
          </div>
        </section>

        <section className="stats">
          <div className="container stats-grid">
            {reasons.map((r) => (
              <div key={r.label}>
                <strong>{r.stat}</strong>
                <span>{r.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2>Everything your smile needs, under one roof</h2>
            <div className="cards">
              {services.map((s) => (
                <article className="card" key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <h2>What our patients say</h2>
            <div className="cards three">
              {testimonials.map((t) => (
                <figure className="card quote" key={t.name}>
                  <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption>{t.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container narrow">
            <h2>Questions, answered</h2>
            {faqs.map((f) => (
              <details className="faq" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="cta">
          <div className="container cta-inner">
            <h2>Ready for a healthier smile?</h2>
            <a className="btn btn-light" href="#book">Book your check-up</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>BrightSmile Dental Clinic is a demo business created for a portfolio project.</p>
        </div>
      </footer>
    </>
  );
}
