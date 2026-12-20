import { useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  MapPin,
  Menu,
  Sparkles,
  X,
} from "lucide-react";

const listingUrl =
  "https://www.justdial.com/Nagpur/Dermalush-Sadar-Bazar/0712PX712-X712-260721135613-Q4F3_BZDET";
const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Dermalush%2C+Sadar%2C+Nagpur";

const services = [
  {
    number: "01",
    title: "Service name to be confirmed",
    description:
      "Add a clinic-approved service description here once the treatment menu is confirmed.",
  },
  {
    number: "02",
    title: "Service name to be confirmed",
    description:
      "Share the services offered and this space can introduce them with clear, helpful detail.",
  },
  {
    number: "03",
    title: "Service name to be confirmed",
    description:
      "Treatment information will be added after it has been reviewed and approved by the clinic.",
  },
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=960&q=85",
    alt: "Temporary stock photograph of a calm skincare consultation",
    label: "A considered approach",
    className: "gallery-card--tall",
  },
  {
    src: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=960&q=85",
    alt: "Temporary stock photograph of skincare products",
    label: "Skin, with intention",
    className: "",
  },
  {
    src: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=960&q=85",
    alt: "Temporary stock photograph of a bright treatment-room interior",
    label: "A softer kind of space",
    className: "",
  },
];

function Brand({ light = false }) {
  return (
    <a className={`brand${light ? " brand--light" : ""}`} href="#home" aria-label="Dermalush home">
      <span className="brand__mark" aria-hidden="true">
        d
      </span>
      <span className="brand__name">dermalush</span>
      <span className="brand__descriptor">SKIN · AESTHETICS</span>
    </a>
  );
}

function Eyebrow({ children, light = false }) {
  return <p className={`eyebrow${light ? " eyebrow--light" : ""}`}>{children}</p>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  function handleEnquiry(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const phone = form.elements.namedItem("phone");
    const digitCount = phone.value.replace(/\D/g, "").length;
    phone.setCustomValidity(
      !/^\+?[0-9][0-9 ()-]{6,18}[0-9]$/.test(phone.value) ||
        digitCount < 8 ||
        digitCount > 15
        ? "Enter a valid phone number containing 8 to 15 digits."
        : "",
    );
    if (!form.reportValidity()) return;
    setFormMessage(
      "Your details are valid, but this website is not connected to a booking or messaging service yet. Your enquiry has not been sent.",
    );
    form.reset();
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <div className="announcement">
        <span>A considered approach to skin</span>
        <span className="announcement__location">Sadar · Nagpur</span>
      </div>
      <header className="site-header">
        <div className="site-header__inner">
          <Brand />
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav
            className={`navigation${menuOpen ? " navigation--open" : ""}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            <a href="#about" onClick={closeMenu}>Our philosophy</a>
            <a href="#services" onClick={closeMenu}>Treatments</a>
            <a href="#journal" onClick={closeMenu}>The space</a>
            <a href="#contact" onClick={closeMenu}>Find us</a>
            <a className="button button--nav" href="#enquire" onClick={closeMenu}>
              Book a consultation <ArrowUpRight size={15} strokeWidth={1.7} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero__copy">
            <Eyebrow><span className="eyebrow__dot" /> Skin care, made personal</Eyebrow>
            <h1>Feel at home<br />in your <em>own skin.</em></h1>
            <p className="hero__intro">
              A more considered way to care for your skin, grounded in your needs and your own journey.
            </p>
            <div className="hero__actions">
              <a className="button button--dark" href="#enquire">
                Book a consultation <ArrowUpRight size={16} strokeWidth={1.7} />
              </a>
              <a className="text-link" href="#services">
                Explore treatments <ArrowDownRight size={16} strokeWidth={1.6} />
              </a>
            </div>
            <div className="hero__foot">
              <span><MapPin size={14} /> Sadar, Nagpur</span>
              <span className="hero__foot-rule" />
              <span>Care that begins with listening</span>
            </div>
          </div>
          <div className="hero__visual">
            <img
              className="hero__image"
              src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1400&q=90"
              alt="Temporary stock photograph of a woman enjoying a calm skincare moment"
            />
            <div className="hero__image-caption">
              <span className="hero__image-caption-line" />
              <span>YOUR SKIN, YOUR STORY</span>
            </div>
            <div className="hero__seal" aria-label="Personalised skin care">
              <Sparkles size={16} strokeWidth={1.3} />
              <span>CARE, WITH<br />CONSIDERATION</span>
            </div>
            <div className="hero__image-note">Temporary stock image · replace before launch</div>
          </div>
          <a className="hero__scroll" href="#about" aria-label="Scroll to our philosophy">
            <ArrowDown size={16} strokeWidth={1.5} />
            <span>SCROLL TO DISCOVER</span>
          </a>
        </section>

        <section className="intro section-wrap" id="about">
          <div className="intro__side">
            <Eyebrow>The Dermalush feeling</Eyebrow>
            <span className="intro__index">01 / OUR PHILOSOPHY</span>
          </div>
          <div className="intro__main">
            <h2>Skin care should feel<br />like <em>care, first.</em></h2>
            <div className="intro__body">
              <p>
                Dermalush is a dermatology and aesthetic clinic in Sadar, Nagpur. We believe every skin story is
                personal — and that feeling understood is an important place to begin.
              </p>
              <p>
                This is a space for thoughtful conversations and a more personal approach to skin care. The
                clinic’s services, team and care philosophy will be introduced here once confirmed.
              </p>
              <a className="text-link" href="#enquire">
                Start a conversation <ArrowRight size={15} strokeWidth={1.6} />
              </a>
            </div>
          </div>
        </section>

        <section className="services" id="services">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <Eyebrow>Explore what’s possible</Eyebrow>
                <h2>A little more <em>you.</em></h2>
              </div>
              <p>
                The right care begins with a conversation. Our service details are being confirmed by the clinic
                and will be shared here soon.
              </p>
            </div>
            <div className="service-list">
              {services.map((service) => (
                <article className="service-row" key={service.number}>
                  <span className="service-row__number">{service.number}</span>
                  <div className="service-row__main">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <span className="service-row__tag">Details to be confirmed</span>
                  <span className="service-row__icon" aria-hidden="true">
                    <ArrowUpRight size={18} strokeWidth={1.5} />
                  </span>
                </article>
              ))}
            </div>
            <p className="editorial-note">Service menu pending clinic confirmation · No treatments or outcomes are implied.</p>
          </div>
        </section>

        <section className="belief">
          <div className="belief__image-wrap">
            <img
              src="https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1100&q=85"
              alt="Temporary stock photograph of a light-filled, calm interior"
              loading="lazy"
            />
            <span className="stock-tag">Temporary stock image · replace before launch</span>
          </div>
          <div className="belief__content">
            <Eyebrow>What matters to us</Eyebrow>
            <h2>A place to feel<br />seen, not <em>rushed.</em></h2>
            <p>
              Your skin is yours alone. We want every visit to leave room for questions, honest conversations and
              care shaped around the person in front of us.
            </p>
            <div className="belief__values">
              <div><span>01</span><p>Personal care<br />approach to be confirmed</p></div>
              <div><span>02</span><p>Clinic experience<br />details to be confirmed</p></div>
              <div><span>03</span><p>Team & credentials<br />to be confirmed</p></div>
            </div>
            <p className="editorial-note">Clinic approach, team credentials and facilities are placeholders pending confirmation.</p>
          </div>
        </section>

        <section className="gallery section-wrap" id="journal">
          <div className="section-heading section-heading--gallery">
            <div>
              <Eyebrow>A glimpse of the feeling</Eyebrow>
              <h2>Made for a moment<br />of <em>calm.</em></h2>
            </div>
            <p>These images are temporary stock photography and do not depict the Dermalush clinic. Replace with approved clinic photographs before launch.</p>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <figure className={`gallery-card ${image.className}`} key={image.src}>
                <img src={image.src} alt={image.alt} loading="lazy" />
                <figcaption>
                  <span>0{index + 1} — {image.label}</span>
                  <span className="gallery-card__stock">STOCK IMAGE</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="enquiry" id="enquire">
          <div className="enquiry__inner">
            <div className="enquiry__intro">
              <Eyebrow light>Your next step</Eyebrow>
              <h2>Let’s begin<br />with a <em>conversation.</em></h2>
              <p>Share a few details and we’ll be ready to listen. This enquiry form is a preview and is not connected to the clinic yet.</p>
              <div className="enquiry__note">
                <span className="enquiry__note-icon"><Check size={16} /></span>
                <span>No appointment is confirmed by submitting this form.</span>
              </div>
            </div>
            <form
              className="enquiry-form"
              onInput={() => formMessage && setFormMessage("")}
              onSubmit={handleEnquiry}
            >
              <div className="form-row">
                <label className="form-field">
                  <span>Your name</span>
                  <input name="name" type="text" autoComplete="name" placeholder="How should we address you?" pattern=".*\S.*" title="Enter your name." required maxLength={80} />
                </label>
                <label className="form-field">
                  <span>Phone number</span>
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+91 00000 00000"
                    title="Enter a phone number using 8 to 15 digits. You may include spaces, +, ( ), or -."
                    maxLength={21}
                    onInput={(event) => event.currentTarget.setCustomValidity("")}
                    required
                  />
                </label>
              </div>
              <div className="form-row">
                <label className="form-field">
                  <span>Preferred date</span>
                  <input
                    name="date"
                    type="date"
                    min={new Date().toLocaleDateString("en-CA")}
                    required
                  />
                </label>
                <label className="form-field">
                  <span>What are you interested in?</span>
                  <select name="interest" defaultValue="" required>
                    <option value="" disabled>Select an option</option>
                    <option value="consultation">A consultation</option>
                    <option value="service">A clinic service (to be confirmed)</option>
                    <option value="not-sure">I’m not sure yet</option>
                  </select>
                </label>
              </div>
              <button className="button button--light" type="submit">
                Submit enquiry <ArrowUpRight size={16} strokeWidth={1.7} />
              </button>
              <p className="form-status" role="status" aria-live="polite">{formMessage}</p>
              <p className="form-disclaimer">Demo only: information is not transmitted or stored. Connect a clinic-approved booking or messaging service before launch.</p>
            </form>
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact__heading">
            <Eyebrow>Come say hello</Eyebrow>
            <h2>Find your way<br />to <em>Dermalush.</em></h2>
          </div>
          <div className="contact__details">
            <div className="contact-item">
              <span className="contact-item__icon"><MapPin size={18} strokeWidth={1.5} /></span>
              <div>
                <span className="contact-item__label">OUR LOCATION</span>
                <p>Sadar, Nagpur, Maharashtra<br /><small>Exact street address to be confirmed</small></p>
                <a className="text-link" href={mapsUrl} target="_blank" rel="noreferrer">
                  Search on Google Maps <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-item__icon"><Clock3 size={18} strokeWidth={1.5} /></span>
              <div>
                <span className="contact-item__label">PLAN YOUR VISIT</span>
                <p>Opening hours to be confirmed</p>
                <span className="contact-item__pending">Please check with the clinic before visiting</span>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-item__icon"><ArrowUpRight size={18} strokeWidth={1.5} /></span>
              <div>
                <span className="contact-item__label">GET IN TOUCH</span>
                <p>Phone number to be confirmed</p>
                <a className="text-link" href={listingUrl} target="_blank" rel="noreferrer">
                  View Justdial listing <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
            <p className="contact__pending">
              Google Business Profile, WhatsApp contact, phone number and exact address require clinic confirmation.
            </p>
          </div>
          <div className="map-panel">
            <div className="map-panel__copy">
              <span className="map-panel__pin"><MapPin size={19} /></span>
              <div>
                <strong>Dermalush</strong>
                <span>Sadar, Nagpur</span>
              </div>
            </div>
            <a href={mapsUrl} target="_blank" rel="noreferrer" aria-label="Open Dermalush location search in Google Maps">
              <span>OPEN MAP</span><ArrowUpRight size={15} />
            </a>
            <div className="map-panel__texture" aria-hidden="true" />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__main">
          <div>
            <Brand light />
            <p className="footer__tagline">A considered approach to skin.</p>
          </div>
          <div className="footer__links">
            <a href="#about">Our philosophy</a>
            <a href="#services">Treatments</a>
            <a href="#contact">Find us</a>
            <a href={listingUrl} target="_blank" rel="noreferrer">Justdial listing <ArrowUpRight size={13} /></a>
          </div>
          <a className="footer__social" href={listingUrl} target="_blank" rel="noreferrer" aria-label="View Dermalush Justdial listing">
            <ArrowUpRight size={17} strokeWidth={1.4} />
          </a>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Dermalush. All rights reserved.</span>
          <span>Clinic details and imagery marked for confirmation are placeholders.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </>
  );
}

export default App;
