import LeadForm from "./components/LeadForm";

const services = [
  { tag: "Everyday care", title: "Check-up and clean", text: "A full exam, digital X-rays and a gentle clean in one unhurried 45-minute visit.", price: "From Rs 4,500" },
  { tag: "Same day", title: "Tooth pain and emergencies", text: "We hold slots every day for pain, swelling or a broken tooth. Call or book and we'll fit you in.", price: "From Rs 3,000" },
  { tag: "Cosmetic", title: "Teeth whitening", text: "Up to eight shades brighter in one session, with care for sensitive teeth before and after.", price: "From Rs 18,000" },
  { tag: "Orthodontics", title: "Braces and clear aligners", text: "See your finished smile on screen before you commit, with a monthly plan that fits.", price: "Free consultation" },
  { tag: "Restorative", title: "Dental implants", text: "Permanent replacement teeth planned from a 3D scan, so they look and feel like your own.", price: "Fixed quote upfront" },
  { tag: "Family", title: "Children's dentistry", text: "Short, playful first visits that teach children the dentist is nothing to fear.", price: "From Rs 3,500" },
];

const steps = [
  { n: "01", title: "Book in 30 seconds", text: "Leave your name and number. No payment, no account." },
  { n: "02", title: "We call you back", text: "Within one working hour, to pick a time that suits you." },
  { n: "03", title: "A calm first visit", text: "We explain everything and agree a fixed price before we start." },
];

const reviews = [
  { quote: "I'd avoided the dentist for six years. They talked me through every step and I genuinely didn't feel a thing.", name: "Sara K.", detail: "Root canal, F-7" },
  { quote: "Booked at midnight, got a call at nine the next morning, and was in the chair that Thursday.", name: "Omar R.", detail: "Emergency visit" },
  { quote: "The price they quoted was the price I paid. My whole family comes here now, kids included.", name: "Ayesha M.", detail: "Family patient" },
];

const faqs = [
  { q: "Do I need to pay when I book?", a: "No. Booking is free and you only pay after your visit, by card, bank transfer or cash." },
  { q: "How quickly can I be seen?", a: "Most new patients are seen within the same week. Emergencies are seen the same day." },
  { q: "Will it hurt?", a: "We use numbing gel before every injection and check in with you throughout. You can raise a hand to pause at any time." },
  { q: "When are you open?", a: "Monday to Saturday, 10 AM to 9 PM. We're closed on Sundays." },
];

export default function Home() {
  return (
    <>
      <div className="announce">Now booking same-week appointments for new patients</div>

      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#" className="wordmark" aria-label="BrightSmile Dental home">
            BrightSmile
          </a>
          <nav className="nav-links" aria-label="Main">
            <a href="#services">Treatments</a>
            <a href="#how">How it works</a>
            <a href="#reviews">Reviews</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="pill pill-primary pill-sm" href="#book">
            Book a visit
          </a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Family and cosmetic dentistry · Islamabad</p>
              <h1 className="display">
                Dentistry that feels <em>calm</em>.
              </h1>
              <p className="lead">
                Same-week appointments, evening hours and a fixed price agreed before we start. Gentle care for the
                whole family.
              </p>
              <div className="rating" aria-label="Rated 4.9 out of 5 from over 600 reviews">
                <span className="stars" aria-hidden="true">★★★★★</span>
                <span>
                  <strong>4.9</strong> from 600+ patient reviews
                </span>
              </div>
            </div>
            <div id="book" className="book-anchor">
              <LeadForm />
            </div>
          </div>
        </section>

        <section className="facts" aria-label="Why patients choose us">
          <div className="wrap facts-grid">
            <div className="fact"><span className="fact-num">Same week</span><span>for new patients</span></div>
            <div className="fact"><span className="fact-num">Until 9 PM</span><span>Monday to Saturday</span></div>
            <div className="fact"><span className="fact-num">Fixed price</span><span>agreed before treatment</span></div>
            <div className="fact"><span className="fact-num">12 years</span><span>caring for Islamabad</span></div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap">
            <p className="eyebrow">Treatments</p>
            <h2 className="h2">Everything your smile needs, under one roof.</h2>
            <div className="cards">
              {services.map((s) => (
                <article className="card" key={s.title}>
                  <span className="chip">{s.tag}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="price">{s.price}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band band-sage" id="how">
          <div className="wrap">
            <p className="eyebrow">How it works</p>
            <h2 className="h2">From booking to chair in three easy steps.</h2>
            <ol className="steps">
              {steps.map((s) => (
                <li key={s.n}>
                  <span className="step-n">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="band band-ink" id="reviews">
          <div className="wrap">
            <p className="eyebrow eyebrow-dark">Patient stories</p>
            <h2 className="h2 on-dark">In their own words.</h2>
            <div className="cards three">
              {reviews.map((r) => (
                <figure className="review" key={r.name}>
                  <span className="stars" aria-hidden="true">★★★★★</span>
                  <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption>
                    <strong>{r.name}</strong>
                    <span>{r.detail}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="wrap faq-grid">
            <div>
              <p className="eyebrow">Questions</p>
              <h2 className="h2">Good to know before you come in.</h2>
              <a className="pill pill-outline" href="#book">
                Still unsure? Book a free call
              </a>
            </div>
            <div className="faqs">
              {faqs.map((f) => (
                <details className="faq" key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="wrap cta-inner">
            <h2 className="display-2">Your calmest dental visit starts here.</h2>
            <a className="pill pill-primary" href="#book">
              Book your visit
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <span className="wordmark on-dark">BrightSmile</span>
            <p>Gentle family and cosmetic dentistry.</p>
          </div>
          <div>
            <h4>Visit</h4>
            <p>Monday to Saturday, 10 AM to 9 PM</p>
            <p>Sundays closed</p>
          </div>
          <div>
            <h4>Note</h4>
            <p>BrightSmile is a demo business created for a portfolio project.</p>
          </div>
        </div>
      </footer>

      <a className="mobile-book pill pill-primary" href="#book">
        Book a visit
      </a>
    </>
  );
}
