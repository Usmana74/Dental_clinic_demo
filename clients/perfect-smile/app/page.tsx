import LeadForm from "./components/LeadForm";

// Everything on this page comes from the clinic's public Google Maps and oladoc listings.
// WhatsApp: the clinic has no public WhatsApp number yet. Put it here (e.g. "92300xxxxxxx")
// and every WhatsApp button goes straight to the front desk.
const WHATSAPP_NUMBER = "";
const PHONE_DISPLAY = "051 221 4513";
const PHONE_TEL = "+92512214513";
const MAPS_URL =
  "https://www.google.com/maps/place/Perfect+Smile/@33.6933755,73.0154978,17z/data=!4m6!3m5!1s0x38dfbe156d4723df:0x49eef0e798acadf9!8m2!3d33.6933755!4d73.0154978";

function wa(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

const treatments = [
  { tag: "Start here", title: "Check-up & cleaning", text: "A full exam, scaling and polishing, with digital X-rays when they are needed." },
  { tag: "Cosmetic", title: "Veneers & smile makeovers", text: "Natural-looking veneers, with the shape, size and shade planned around your face." },
  { tag: "Orthodontics", title: "Braces", text: "Straighter teeth for teens and adults, planned by a dentist with a diploma in orthodontics." },
  { tag: "Endodontics", title: "Root canal treatment", text: "Rotary root canal treatment to save a painful tooth instead of removing it." },
  { tag: "Implantology", title: "Dental implants", text: "A fixed replacement for missing teeth, placed by a dentist trained in implantology." },
  { tag: "Family", title: "Children's dentistry", text: "Gentle first visits and preventive care, so children grow up unafraid of the dentist." },
];

const stats = [
  { n: "2001", t: "the year Dr. Usman Rana opened the clinic" },
  { n: "4.8★", t: "average rating on Google" },
  { n: "78", t: "five-star reviews from patients" },
  { n: "15 yrs", t: "that some families have kept coming back" },
];

const faqs = [
  { q: "Where exactly is the clinic?", a: "Street 1A, Main 10th, beside the Shell petrol pump in F-10 Markaz, Islamabad." },
  { q: "What are your hours?", a: "Monday to Saturday, 10am to 9pm. The clinic is closed on Sunday." },
  { q: "How much will my treatment cost?", a: "It depends on what the check-up finds. Send us a WhatsApp message with the treatment you need and we will give you an estimate before you visit." },
  { q: "Who will treat me?", a: "Dr. Usman Rana (BDS, Diploma in Orthodontics, Diploma in Implantology), who has run Perfect Smile since 2001." },
];

const reviews = [
  { q: "I'm extremely happy with my veneers. He paid great attention to every little detail. The result is so natural and beautiful.", who: "Safa R.", what: "Veneers", big: true },
  { q: "I have been visiting Perfect Smile for more than 10 years and continue to return whenever I am in Islamabad.", who: "Shumaila K.", what: "Long-time patient", big: false },
];

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Perfect Smile home">
      <i aria-hidden="true" />
      Perfect Smile
    </a>
  );
}

export default function Home() {
  return (
    <>
      <div className="announce" id="top">
        Concept preview made for Perfect Smile, F-10. This is not the clinic&apos;s official website.
      </div>

      <header className="hero">
        <nav className="float">
          <Logo />
          <ul>
            <li><a href="#treatments">Treatments</a></li>
            <li><a href="#doctor">Your dentist</a></li>
            <li><a href="#reviews">Reviews</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <div className="act">
            <a className="btn btn-outline hide-sm" href={`tel:${PHONE_TEL}`}>Call {PHONE_DISPLAY}</a>
            <a className="btn btn-green" href={wa("Hi Perfect Smile, I'd like to book an appointment.")}>Book on WhatsApp</a>
          </div>
        </nav>
        <div className="wrap">
          <div className="hero-in">
            <h1 className="serif">
              25 years of careful, <em>natural-looking</em> smiles in F-10
            </h1>
            <p>Dr. Usman Rana&apos;s family dental clinic in F-10 Markaz. Check-ups, veneers, braces, root canals and implants, by the dentist many families have trusted for over a decade.</p>
            <div className="ctas">
              <a className="btn btn-white" href={wa("Hi Perfect Smile, I'd like to book an appointment.")}>Book on WhatsApp</a>
              <a className="btn btn-ghost" href="#book">Request a call back</a>
            </div>
            <div className="rating">
              <span className="stars">★★★★★</span> 4.8 from 82 Google reviews
            </div>
          </div>
        </div>
      </header>

      <div className="trust">
        <div className="wrap">
          <div><b>Since 2001</b><br />in F-10 Markaz</div>
          <div><b>BDS</b><br />Orthodontics &amp; Implantology diplomas</div>
          <div><b>78 five-star</b><br />Google reviews</div>
          <div><b>Open 6 days</b><br />Mon–Sat, 10am–9pm</div>
          <div><b>Easy to find</b><br />beside the Shell pump</div>
        </div>
      </div>

      <main>
        <section id="treatments">
          <div className="wrap">
            <div className="eyebrow">Treatments</div>
            <h2 className="serif">Complete dental care, <strong>under one roof</strong></h2>
            <p className="lead">Every treatment starts with a check-up and a clear plan. Ask for an estimate on WhatsApp before you visit.</p>
            <div className="cards">
              {treatments.map((t) => (
                <article className="card" key={t.title}>
                  <span className="tag">{t.tag}</span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <div className="foot">
                    <span>Price on check-up</span>
                    <a href={wa(`Hi Perfect Smile, could I get an estimate for ${t.title.toLowerCase()}?`)}>WhatsApp →</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="wrap">
            <div className="eyebrow light">Why patients stay</div>
            <h2 className="serif">Trust that <em>lasts</em></h2>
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

        <section id="doctor">
          <div className="wrap split">
            <div className="ph" role="img" aria-label="Dentist with a patient" />
            <div>
              <div className="eyebrow">Your dentist</div>
              <h2 className="serif">Dr. Usman <strong>Rana</strong></h2>
              <p className="lead">BDS, D.ST., Diploma in Orthodontics and Diploma in Implantology, with further training in rotary endodontics and advanced implants. He founded Perfect Smile in 2001.</p>
              <ol className="steps">
                <li><span className="k">1</span><div><b>Message or call</b><span>Send a WhatsApp message or request a call back below.</span></div></li>
                <li><span className="k">2</span><div><b>Pick a time</b><span>The front desk confirms a slot that suits you.</span></div></li>
                <li><span className="k">3</span><div><b>Visit and get your plan</b><span>Check-up first, then a clear plan and price before treatment.</span></div></li>
              </ol>
            </div>
          </div>
        </section>

        <section className="reviews" id="reviews">
          <div className="wrap">
            <div className="eyebrow">Reviews</div>
            <h2 className="serif">What patients say <em>on Google</em></h2>
            <div className="quotes">
              {reviews.map((r) => (
                <figure className={r.big ? "quote" : "quote small-q"} key={r.who}>
                  <blockquote>“{r.q}”</blockquote>
                  <figcaption className="who"><span className="stars">★★★★★</span><b>{r.who}</b>{r.what}, Google review</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="book">
          <div className="wrap book">
            <div id="faq">
              <div className="eyebrow">Book a visit</div>
              <h2 className="serif">Ready when <strong>you are</strong></h2>
              <p className="lead">Leave your number and the front desk will call you back to confirm a time.</p>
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
          <h2 className="serif">Your next check-up <em>starts here</em></h2>
          <p className="lead">Mon–Sat, 10am–9pm, beside the Shell pump in F-10 Markaz.</p>
          <div className="ctas">
            <a className="btn btn-green" href={wa("Hi Perfect Smile, I'd like to book an appointment.")}>Book on WhatsApp</a>
            <a className="btn btn-outline" href={`tel:${PHONE_TEL}`}>Call {PHONE_DISPLAY}</a>
          </div>
        </div>
      </main>

      <footer id="contact">
        <div className="wrap">
          <div className="ftop">
            <div>
              <Logo />
              <p className="fdim">Family and cosmetic dentistry in F-10 Markaz, Islamabad, since 2001.</p>
              <div className="fsmall"><span className="stars">★★★★★</span> 4.8 · 82 Google reviews</div>
            </div>
            <div>
              <h4>Treatments</h4>
              <ul>{treatments.map((t) => <li key={t.title}><a href="#treatments">{t.title}</a></li>)}</ul>
            </div>
            <div>
              <h4>Clinic</h4>
              <ul>
                <li><a href="#doctor">Your dentist</a></li>
                <li><a href="#reviews">Reviews</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#book">Request a call back</a></li>
              </ul>
            </div>
            <div>
              <h4>Visit</h4>
              <ul>
                <li>Street 1A, Main 10th, beside Shell petrol pump, F-10 Markaz, Islamabad</li>
                <li><a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></li>
                <li><a href={wa("Hi Perfect Smile, I'd like to book an appointment.")}>WhatsApp</a></li>
              </ul>
            </div>
            <div>
              <h4>Hours</h4>
              <ul>
                <li>Monday–Saturday<br />10am–9pm</li>
                <li>Sunday<br />Closed</li>
              </ul>
            </div>
          </div>
          <a className="map" href={MAPS_URL} target="_blank" rel="noreferrer">
            <b>📍 Open in Google Maps</b>
          </a>
          <div className="legal">
            <div>Concept preview for Perfect Smile, F-10 Markaz. Not the official website. Details from public Google Maps and oladoc listings.</div>
          </div>
        </div>
      </footer>

      <a className="mobile-book btn btn-green" href={wa("Hi Perfect Smile, I'd like to book an appointment.")}>Book on WhatsApp</a>
    </>
  );
}
