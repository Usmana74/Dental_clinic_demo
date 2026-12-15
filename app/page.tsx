import LeadForm from "./components/LeadForm";

const treatments = [
  { tag: "Free in December", title: "Check-up & cleaning", text: "Full exam, scale and polish, and X-rays if needed.", price: "Rs 3,500" },
  { tag: "Most booked", title: "Teeth whitening", text: "In-chair whitening, up to 8 shades brighter in one visit.", price: "Rs 18,000" },
  { tag: "Instalments", title: "Braces & aligners", text: "Metal, ceramic or clear aligners, with monthly plans.", price: "Rs 90,000" },
  { tag: "Same day", title: "Root canal", text: "Painless, single-visit treatment with modern rotary tools.", price: "Rs 12,000" },
  { tag: "Lifetime", title: "Dental implants", text: "Permanent replacement that looks and feels natural.", price: "Rs 120,000" },
  { tag: "Kids", title: "Children's dentistry", text: "Calm first visits and fluoride care for ages 3 and up.", price: "Rs 2,500" },
];

const stats = [
  { n: "9,000+", t: "patients treated since 2010" },
  { n: "4.9★", t: "average rating on Google" },
  { n: "92%", t: "of patients come back for check-ups" },
  { n: "<10 min", t: "average wait in the clinic" },
];

const faqs = [
  { q: "Do you take walk-ins?", a: "Yes, for emergencies. For everything else, book ahead so a dentist is free when you arrive." },
  { q: "Can I pay in instalments?", a: "Braces, aligners and implants can be paid monthly. We explain the plan before you start." },
  { q: "Is the first check-up really free?", a: "Yes, for new patients through December. X-rays are charged only if the dentist needs them." },
  { q: "Where can I park?", a: "There is free parking in front of the clinic and on Street 5." },
];

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="BrightSmile Dental home">
      <i aria-hidden="true" />
      BrightSmile Dental
    </a>
  );
}

export default function Home() {
  return (
    <>
      <div className="announce" id="top">
        New patients: free first check-up in December. <a href="#book">Book a visit</a>
      </div>

      <header className="hero">
        <div className="hero-img" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <nav className="float">
          <Logo />
          <ul>
            <li><a href="#treatments">Treatments</a></li>
            <li><a href="#how">How it works</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <div className="act">
            <a className="btn btn-outline hide-sm" href="tel:+92511234567">Call 051 123 4567</a>
            <a className="btn btn-green" href="#book">Book a visit</a>
          </div>
        </nav>
        <div className="wrap">
          <div className="hero-in">
            <h1 className="serif">
              Gentle, modern dentistry for the whole <em>family</em>
            </h1>
            <p>Check-ups, whitening, braces and implants in F-7, Islamabad. Clear prices, no waiting rooms full of stress.</p>
            <div className="ctas">
              <a className="btn btn-white" href="#book">Book a visit</a>
              <a className="btn btn-ghost" href="#treatments">See treatments</a>
            </div>
            <div className="rating">
              <span className="stars">★★★★★</span> 4.9 from 380+ Google reviews
            </div>
          </div>
        </div>
      </header>

      <div className="trust">
        <div className="wrap">
          <div><b>15+ years</b><br />serving Islamabad</div>
          <div><b>Same-week</b><br />appointments</div>
          <div><b>PMDC</b><br />registered dentists</div>
          <div><b>Open 6 days</b><br />Mon–Sat, 10am–8pm</div>
          <div><b>Card, cash</b><br />& easy instalments</div>
        </div>
      </div>

      <main>
        <section id="treatments">
          <div className="wrap">
            <div className="eyebrow">Treatments</div>
            <h2 className="serif">Care for every smile, <strong>priced up front</strong></h2>
            <p className="lead">No surprises at the counter. Every treatment starts with a check-up and a written plan.</p>
            <div className="cards">
              {treatments.map((t) => (
                <article className="card" key={t.title}>
                  <span className="tag">{t.tag}</span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <div className="foot">
                    <span>From {t.price}</span>
                    <a href="#book">Book →</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="wrap">
            <div className="eyebrow light">Why patients stay</div>
            <h2 className="serif">Results you can <em>feel</em></h2>
            <div className="grid4">
              {stats.map((s) => (
                <div className="stat" key={s.t}>
                  <div className="n">{s.n}</div>
                  <p>{s.t}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how">
          <div className="wrap split">
            <div className="ph" role="img" aria-label="Dentist with a patient" />
            <div>
              <div className="eyebrow">How it works</div>
              <h2 className="serif">Booking takes <strong>a minute</strong></h2>
              <ol className="steps">
                <li><span className="k">1</span><div><b>Send a request</b><span>Pick a treatment and a time that suits you.</span></div></li>
                <li><span className="k">2</span><div><b>We call to confirm</b><span>Within 2 working hours, on phone or WhatsApp.</span></div></li>
                <li><span className="k">3</span><div><b>Visit and get your plan</b><span>Written plan and price before any treatment.</span></div></li>
              </ol>
            </div>
          </div>
        </section>

        <section className="reviews" id="reviews">
          <div className="wrap">
            <div className="eyebrow">Reviews</div>
            <h2 className="serif">Hear it from <em>our patients</em></h2>
            <div className="quotes">
              <figure className="quote">
                <blockquote>“I was scared of dentists for years. They explained every step and it didn&apos;t hurt at all. My smile looks brand new.”</blockquote>
                <figcaption className="who"><span className="stars">★★★★★</span><b>Ayesha K.</b>Whitening patient, F-10</figcaption>
              </figure>
              <figure className="quote small-q">
                <blockquote>“Booked online at night, got a call next morning and was seen the same evening.”</blockquote>
                <figcaption className="who"><span className="stars">★★★★★</span><b>Hamza R.</b>Root canal, G-9</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="book">
          <div className="wrap book">
            <div id="faq">
              <div className="eyebrow">Book a visit</div>
              <h2 className="serif">Ready when <strong>you are</strong></h2>
              <p className="lead">Send a request and our front desk will call you back to confirm the time.</p>
              <div className="faq">
                {faqs.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}<span aria-hidden="true">+</span></summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
            <LeadForm />
          </div>
        </section>

        <div className="cta">
          <h2 className="serif">Your healthiest smile <em>starts here</em></h2>
          <p className="lead">Free first check-up for new patients this December.</p>
          <div className="ctas">
            <a className="btn btn-green" href="#book">Book a visit</a>
            <a className="btn btn-outline" href="https://wa.me/92511234567">WhatsApp us</a>
          </div>
        </div>
      </main>

      <footer id="contact">
        <div className="wrap">
          <div className="ftop">
            <div>
              <Logo />
              <p className="fdim">Gentle family dentistry in Islamabad since 2010.</p>
              <h4 className="mt">Follow us</h4>
              <div className="soc">
                <a href="#" aria-label="Facebook">f</a>
                <a href="#" aria-label="Instagram">ig</a>
                <a href="#" aria-label="LinkedIn">in</a>
                <a href="https://wa.me/92511234567" aria-label="WhatsApp">wa</a>
              </div>
            </div>
            <div>
              <h4>Treatments</h4>
              <ul>{treatments.map((t) => <li key={t.title}><a href="#treatments">{t.title}</a></li>)}</ul>
            </div>
            <div>
              <h4>Clinic</h4>
              <ul>
                <li><a href="#how">How it works</a></li>
                <li><a href="#treatments">Prices</a></li>
                <li><a href="#reviews">Reviews</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#book">Book a visit</a></li>
              </ul>
            </div>
            <div>
              <h4>Visit</h4>
              <ul>
                <li>Plot 12, Street 5, F-7/2, Islamabad</li>
                <li><a href="tel:+92511234567">051 123 4567</a></li>
                <li><a href="mailto:hello@brightsmile.pk">hello@brightsmile.pk</a></li>
                <li>Mon–Sat 10am–8pm<br />Sun closed</li>
              </ul>
            </div>
            <div>
              <h4>Stay in the loop</h4>
              <p className="fdim">Check-up reminders and offers, once a month.</p>
              <form className="sub" action="#" aria-label="Newsletter">
                <input type="email" placeholder="Email address" aria-label="Email address" />
                <button type="button">Subscribe</button>
              </form>
              <div className="fsmall"><span className="stars">★★★★★</span> 4.9 · based on 380+ Google reviews</div>
            </div>
          </div>
          <a className="map" href="https://maps.google.com/?q=F-7+Islamabad" target="_blank" rel="noreferrer">
            <b>📍 Open in Google Maps</b>
          </a>
          <div className="legal">
            <div>© 2026 BrightSmile Dental. All rights reserved.</div>
            <div className="legal-links"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Cookie policy</a><a href="#">Accessibility</a></div>
          </div>
        </div>
      </footer>

      <a className="mobile-book btn btn-green" href="#book">Book a visit</a>
    </>
  );
}
