import LeadForm from "./components/LeadForm";

// Everything on this page comes from the clinic's own site (perfectsmile.pk) and its
// public Google Maps and oladoc listings.
// WhatsApp: the clinic's mobile number, as listed on perfectsmile.pk.
const WHATSAPP_NUMBER = "923333711711";
const MOBILE_DISPLAY = "0333 371 1711";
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
  { tag: "Orthodontics", title: "Braces & Invisalign", text: "Metal braces or clear Invisalign aligners, planned by a dentist with a diploma in orthodontics." },
  { tag: "Endodontics", title: "Root canal treatment", text: "Rotary root canal treatment to save a painful tooth instead of removing it." },
  { tag: "Implantology", title: "Dental implants", text: "Fixed replacements for missing teeth, with a consultant implantologist on the team." },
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
  { q: "What are your hours?", a: "F-10 branch: Monday to Friday, 10:30am to 6pm. G-8 branch: Monday to Friday, 3pm to 8:30pm. Message us on WhatsApp to confirm a Saturday slot." },
  { q: "Do you have another branch?", a: "Yes. Besides F-10 Markaz, Perfect Smile has a branch in G-8 Markaz with evening hours." },
  { q: "How much will my treatment cost?", a: "It depends on what the check-up finds. Send us a WhatsApp message with the treatment you need and we will give you an estimate before you visit." },
  { q: "Who will treat me?", a: "A team led by Dr. Usman Rana, with a general dentist, a prosthodontist and a consultant implantologist. Tell us your concern and we will book the right dentist." },
];

const team = [
  { name: "Dr. Usman Rana", role: "Consultant Dental Surgeon & CEO" },
  { name: "Dr. Sajid Ali Khan", role: "Consultant Dental Surgeon & Prosthodontist" },
  { name: "Dr. Nouman Waris", role: "Consultant Implantologist" },
  { name: "Dr. Rida", role: "General Dentist" },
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
            <li><a href="#doctor">Our dentists</a></li>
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
            <p>Perfect Smile by Dr. Usman Rana, in F-10 and G-8 Markaz. Check-ups, veneers, Invisalign, root canals and implants, from a team many families have trusted for over a decade.</p>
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
          <div><b>4 dentists</b><br />incl. implantologist &amp; prosthodontist</div>
          <div><b>78 five-star</b><br />Google reviews</div>
          <div><b>2 branches</b><br />F-10 and G-8 Markaz</div>
          <div><b>Book on WhatsApp</b><br />{MOBILE_DISPLAY}</div>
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
              <div className="eyebrow">Our dentists</div>
              <h2 className="serif">Led by Dr. Usman <strong>Rana</strong></h2>
              <p className="lead">BDS, D.ST., Diploma in Orthodontics and Diploma in Implantology. He founded Perfect Smile in 2001 and now leads a team of four.</p>
              <ol className="steps">
                {team.map((m, i) => (
                  <li key={m.name}><span className="k">{i + 1}</span><div><b>{m.name}</b><span>{m.role}</span></div></li>
                ))}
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
          <p className="lead">F-10 Markaz, beside the Shell pump, and G-8 Markaz. WhatsApp {MOBILE_DISPLAY}.</p>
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
              <p className="fdim">Family and cosmetic dentistry in Islamabad since 2001. F-10 and G-8 Markaz.</p>
              <div className="fsmall"><span className="stars">★★★★★</span> 4.8 · 82 Google reviews</div>
              <h4 className="mt">Follow us</h4>
              <div className="soc">
                <a href="https://www.facebook.com/perfectsmiledental/" aria-label="Facebook" target="_blank" rel="noreferrer">f</a>
                <a href="https://www.instagram.com/perfectsmile.dentist/" aria-label="Instagram" target="_blank" rel="noreferrer">ig</a>
                <a href={wa("Hi Perfect Smile, I'd like to book an appointment.")} aria-label="WhatsApp">wa</a>
              </div>
            </div>
            <div>
              <h4>Treatments</h4>
              <ul>{treatments.map((t) => <li key={t.title}><a href="#treatments">{t.title}</a></li>)}</ul>
            </div>
            <div>
              <h4>Clinic</h4>
              <ul>
                <li><a href="#doctor">Our dentists</a></li>
                <li><a href="#reviews">Reviews</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#book">Request a call back</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li>F-10 Markaz: Street 1A, Main 10th, beside Shell petrol pump</li>
                <li>G-8 Markaz, Islamabad</li>
                <li><a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></li>
                <li><a href={wa("Hi Perfect Smile, I'd like to book an appointment.")}>WhatsApp {MOBILE_DISPLAY}</a></li>
                <li><a href="mailto:info@perfectsmile.pk">info@perfectsmile.pk</a></li>
              </ul>
            </div>
            <div>
              <h4>Hours</h4>
              <ul>
                <li>F-10: Mon–Fri<br />10:30am–6pm</li>
                <li>G-8: Mon–Fri<br />3pm–8:30pm</li>
              </ul>
            </div>
          </div>
          <a className="map" href={MAPS_URL} target="_blank" rel="noreferrer">
            <b>📍 Open in Google Maps</b>
          </a>
          <div className="legal">
            <div>Concept preview for Perfect Smile, F-10 Markaz. Not the official website. Details from perfectsmile.pk and public Google Maps and oladoc listings.</div>
          </div>
        </div>
      </footer>

      <a className="mobile-book btn btn-green" href={wa("Hi Perfect Smile, I'd like to book an appointment.")}>Book on WhatsApp</a>
    </>
  );
}
