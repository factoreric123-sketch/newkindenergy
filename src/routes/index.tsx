import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";

import siteCss from "../renewkind.css?url";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RenewKind Energy | Renewable Energy Solutions" },
      {
        name: "description",
        content:
          "RenewKind helps residential customers in New York and New Jersey explore renewable electricity supply options and make a more informed energy choice.",
      },
      { name: "theme-color", content: "#f4f3eb" },
      { property: "og:title", content: "RenewKind Energy | Renewable Energy Solutions" },
      {
        property: "og:description",
        content: "Explore renewable electricity supply with RenewKind Energy Company.",
      },
      { property: "og:url", content: "https://newkindenergy.lovable.app/" },
      { property: "og:image", content: "https://newkindenergy.lovable.app/renewable-farms.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1672" },
      { property: "og:image:height", content: "941" },
      {
        property: "og:image:alt",
        content: "Solar panels and wind turbines on green hills beside a lake at sunrise",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://newkindenergy.lovable.app/renewable-farms.jpg" },
    ],
    links: [
      { rel: "icon", href: "/renewkind-logo.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Inter:ital,wght@0,400;0,500;0,600;1,400&family=Manrope:wght@400;500;600;700;800&display=swap",
      },
      { rel: "stylesheet", href: siteCss },
    ],
  }),
  component: Index,
});

// Same-origin endpoint: the renewkind-website Worker serves both the site and /api/contact.
const CONTACT_ENDPOINT = "/api/contact";

function scrollToTop(event: MouseEvent) {
  event.preventDefault();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState({ text: "", isError: false });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const revealItems = document.querySelectorAll(".reveal");
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const payload = {
      first_name: String(formData.get("first_name") || "").trim(),
      last_name: String(formData.get("last_name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      permission: formData.get("permission") === "on",
      company_website: String(formData.get("company_website") || "").trim(),
    };

    setStatus({ text: "Sending your inquiry…", isError: false });
    setSending(true);

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok)
        throw new Error(
          result.error || "Your message could not be sent right now. Please try again.",
        );
      form.reset();
      setStatus({
        text: "Thank you - your message has been sent to RenewKind Energy. Our team will be in touch with you shortly.",
        isError: false,
      });
    } catch (error) {
      setStatus({
        text:
          (error instanceof Error && error.message) ||
          "We could not send your message. Please try again in a moment.",
        isError: true,
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header" id="top">
        <div className="container nav-wrap">
          <a className="brand" href="#top" aria-label="RenewKind Energy home" onClick={scrollToTop}>
            <img className="brand-logo" src="/renewkind-logo.png" alt="RenewKind Energy" />
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="sr-only">Toggle navigation</span>
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav
            className={`primary-nav${menuOpen ? " is-open" : ""}`}
            id="primary-nav"
            aria-label="Main navigation"
            onClick={(event) => {
              if ((event.target as HTMLElement).closest("a")) setMenuOpen(false);
            }}
          >
            <a href="#clean-energy">From fossil fuels to clean energy</a>
            <a href="#partner">Partner with us</a>
            <a href="#renewable-supply">Renewable supply</a>
            <a href="#community-solar">Community solar</a>
            <a href="#our-approach">Our approach</a>
            <a className="nav-cta" href="#go-green-at-launch">
              Go green at launch <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero section-pad">
          <div className="hero-orb orb-one" aria-hidden="true"></div>
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <p className="eyebrow">
                <span className="eyebrow-dot"></span> Renewable energy choice · Homeowners &amp;
                Renters · LAUNCHING SOON
              </p>
              <h1>
                A cleaner energy future starts with <em>your choice</em>
              </h1>
              <p className="hero-lede">
                Your electricity source can reflect what matters to you. RenewKind Energy helps
                consumers explore renewable energy solutions for their electricity with a process
                designed to feel clear, convenient, and personal.
              </p>
              <div className="hero-actions">
                <a className="text-link" href="#about">
                  Get to know RenewKind Energy <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className="hero-actions">
                <a className="text-link" href="#partner">
                  Become a RenewKind partner <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className="hero-actions">
                <a className="text-link" href="#go-green-at-launch">
                  Go green at launch<span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            {/* RenewKind hero illustration: arch, sun glow, arches, hills, fixed tree, label */}
            <div className="scene reveal">
              <div className="scene-art">
                <div className="glow glow-2"></div>
                <div className="glow glow-1"></div>
                <div className="sun"></div>

                <svg className="arcs" viewBox="0 0 1061 983" aria-hidden="true">
                  <circle
                    cx="530"
                    cy="808"
                    r="656"
                    fill="none"
                    stroke="#788861"
                    strokeOpacity=".4"
                    strokeWidth="2"
                  />
                  <circle
                    cx="530"
                    cy="808"
                    r="508"
                    fill="none"
                    stroke="#788861"
                    strokeOpacity=".4"
                    strokeWidth="2"
                  />
                </svg>

                <svg
                  className="landscape"
                  viewBox="0 0 600 500"
                  role="img"
                  aria-label="Layered green hills, a winding path, and a young tree"
                >
                  <path
                    className="hill hill-back"
                    d="M0 260C82 209 132 222 211 255s139-62 225-30 111 16 164-15v290H0Z"
                  />
                  <path
                    className="hill hill-mid"
                    d="M0 319c95-47 165-10 231 12s117-72 199-53 108 33 169 4v233H0Z"
                  />
                  <path
                    className="hill hill-front"
                    d="M0 374c95-33 157-7 238 19s124-36 190-30 111 27 171 4v148H0Z"
                  />
                  <path
                    className="path"
                    d="M255 500c18-62 55-83 61-125 6-42-36-58-19-96 8-18 28-28 48-42-42 13-78 40-84 73-7 39 34 61 16 94-15 27-54 50-65 96Z"
                  />
                  <g className="tree" transform="translate(388 186)">
                    <path d="M0 70 6 153h13L16 70Z" />
                    <path d="M8-6C-12 14-20 36-12 54-6 66 4 72 8 72s14-6 20-18C36 36 28 14 8-6Z" />
                    <path d="M8 28C-4 34-10 46-4 58 0 66 8 70 8 70s8-4 12-12C26 46 20 34 8 28Z" />
                  </g>
                  <g className="tiny-leaf" transform="translate(100 335)">
                    <path d="M0 18C1 4 12-4 25 0 24 13 13 22 0 18Z" />
                    <path d="M4 17 19 4" />
                  </g>
                  <g className="tiny-leaf leaf-two" transform="translate(476 322)">
                    <path d="M0 18C1 4 12-4 25 0 24 13 13 22 0 18Z" />
                    <path d="M4 17 19 4" />
                  </g>
                </svg>

                <div className="label">
                  <span className="dot"></span>
                  <span className="text">A more thoughtful energy choice</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="intro-strip">
          <div className="container intro-inner">
            <p>Explore your options</p>
            <span aria-hidden="true">✳</span>
            <p>Choose what matters</p>
            <span aria-hidden="true">✳</span>
            <p>Make an impact</p>
          </div>
        </section>

        <section className="section-pad clean-energy-section" id="clean-energy">
          <div className="container clean-energy-grid">
            <div className="clean-energy-copy reveal">
              <h2>From fossil fuels to clean energy</h2>
              <p>
                Burning fossil fuels, such as natural gas, oil, and coal, to generate electricity
                releases greenhouse gases and air pollutants, contributing to climate change and
                harming human health and ecosystems. If we do not reduce these emissions quickly, we
                increase the risks of extreme heat, heavier rainfall and flooding, drought, rising
                sea levels, and growing pressure on our food and water systems.
              </p>
              <p>
                The good news is that there is a solution. An electric grid powered by 100%
                renewable resources is within reach. These resources include sunlight, wind, and
                moving water. We can use them to generate electricity without the direct combustion
                emissions of burning fossil fuels. And unlike fossil fuels, these clean resources
                naturally replenish, so we won’t run out of them.
              </p>
            </div>
            <div className="renewable-photo-pair reveal" aria-label="Wind and solar farms">
              <figure className="renewable-photo renewable-photo-wide">
                <img
                  src="/renewable-farms.jpg"
                  alt="Solar panels in the foreground and wind turbines across green hills at sunrise"
                />
              </figure>
            </div>
          </div>
        </section>

        <section className="section-pad partner-section" id="partner">
          <div className="container partner-inner reveal">
            <h2>Partner with us</h2>
            <p className="partner-tagline">Your energy. Our reach.</p>
            <p>Our goal is to bring renewable energy solutions to as many consumers as possible.</p>
            <ul className="partner-chips" aria-label="Partner types we are looking for">
              <li>Licensed energy suppliers</li>
              <li>Community solar subscriber managers</li>
            </ul>
            <p>
              Looking to add thousands more customers and move the grid toward a cleaner, more
              sustainable future?
            </p>
            <a className="partner-cta" href="#contact">
              Contact us
            </a>
            <p className="partner-note">Our team will be in touch shortly.</p>
          </div>
        </section>

        <section className="section-pad supply-section" id="renewable-supply">
          <div className="container split-grid">
            <div className="supply-copy clean-energy-copy reveal">
              <h2>Renewable energy supply</h2>
              <p>You have a say. RenewKind helps you choose a plan backed by 100% renewables.</p>
              <p className="impact-callout">
                Just one household going 100% green can avoid more than 3,500 lbs of CO
                <sub style={{ fontSize: ".6em", lineHeight: 0 }}>2</sub> per year!
              </p>
              <p className="impact-footnote">*Based on the average NY, NJ apartment</p>
            </div>
            <div className="supply-photos reveal">
              <figure className="renewable-photo">
                <img
                  src="/wind-farm.jpg"
                  alt="Wind turbines on green hills under a clear sky"
                  loading="lazy"
                />
              </figure>
              <figure className="renewable-photo">
                <img
                  src="/solar-farm.jpg"
                  alt="Rows of solar panels in a green field"
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
        </section>

        <section className="section-pad community-section" id="community-solar">
          <div className="container split-grid">
            <figure className="renewable-photo community-photo reveal">
              <img
                src="/community-solar.png"
                alt="A community solar farm with rows of panels in a green landscape"
                loading="lazy"
              />
            </figure>
            <div className="community-copy clean-energy-copy reveal">
              <h2>Community solar</h2>
              <p>Want to go green without investing in rooftop solar panels?</p>
              <p>Community solar makes that easy.</p>
              <p>
                Joining a community solar project lets solar energy power your home without any
                hassle or expense.
              </p>
              <ol className="benefit-list">
                <li>Reduce your carbon footprint.</li>
                <li>
                  Support the future development of solar energy, reducing fossil fuel emissions and
                  lowering dependence on the fossil fuel industry.
                </li>
                <li>
                  Lower your electricity costs—that’s right! Under a community solar subscription,
                  you see savings on your electric bill in return for supporting a solar farm in
                  your area.
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section className="section-pad why-section" id="our-approach">
          <div className="container">
            <div className="section-heading reveal">
              <h2>
                Your power
                <br />
                Your priorities
              </h2>
            </div>
            <div className="value-grid">
              <ValueCard title="A choice that reflects you">
                Explore renewable energy options and decide what fits your home and your priorities.
              </ValueCard>
              <ValueCard title="Clear, human guidance">
                Energy choices can feel complicated. We make the options easier to understand, with
                clear information and straightforward guidance.
              </ValueCard>
              <ValueCard title="A forward-thinking plan">
                Choosing and subscribing to renewable energy options supports demand for clean
                energy, while reducing the demand for fossil fuels.
              </ValueCard>
            </div>
          </div>
        </section>

        <section className="section-pad about-section" id="about">
          <div className="container about-grid">
            <div className="about-art reveal">
              <div className="about-circle circle-one"></div>
              <div className="about-circle circle-two"></div>
              <div className="about-quote">
                <span>OUR BELIEF</span>
                <p>Everyone deserves a clear path to making a thoughtful energy choice.</p>
              </div>
            </div>
            <div className="about-copy reveal">
              <p className="eyebrow">Who we are</p>
              <h2>Bringing renewable energy solutions directly to you</h2>
              <p>
                RenewKind Energy is built around a simple idea: people should be able to understand
                their electricity source options and make a choice that reflects their values.
              </p>
              <p>
                With a background in energy supply and community solar, our team set out to make
                exploring renewable energy options easily accessible for homeowners and renters—with
                clear information and attentive support.
              </p>
              <div className="mission-box">
                <span className="mission-icon" aria-hidden="true">
                  ✳
                </span>
                <div>
                  <span className="mission-label">OUR MISSION</span>
                  <p>
                    To move the energy grid toward a future powered by 100% clean and renewable
                    sources.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="process-section section-pad" id="go-green-at-launch">
          <div className="container">
            <div className="section-heading reveal">
              <h2>Go green at launch</h2>
            </div>
            <ol className="process-list reveal">
              <li>Start with a conversation.</li>
              <li>
                Fill out the <a href="#contact">contact form</a> below.
              </li>
              <li>
                Let us know your name, utility, and the best way to reach you, and our team will be
                in touch with the next steps.
              </li>
            </ol>
          </div>
        </section>

        <section className="contact-strip section-pad contact-section" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy reveal">
              <h2>Contact RenewKind Energy</h2>
              <p>
                Have a question or inquiry for RenewKind Energy? Send us a message, and our team
                will be in touch with you shortly.
              </p>
            </div>
            <form
              className="lead-form contact-form reveal"
              id="lead-form"
              noValidate
              onSubmit={handleSubmit}
            >
              <div className="form-trap" aria-hidden="true">
                <label htmlFor="company-website">Leave this field empty</label>
                <input
                  id="company-website"
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <div className="form-heading">
                <span>CONTACT RENEWKIND ENERGY</span>
                <h3>Send us an inquiry</h3>
                <p>Fields marked with * are required.</p>
              </div>
              <div className="form-row name-contact">
                <div className="field">
                  <label htmlFor="first-name">First name *</label>
                  <input
                    id="first-name"
                    name="first_name"
                    autoComplete="given-name"
                    required
                    placeholder="First name"
                  />
                </div>
                <div className="field">
                  <label htmlFor="last-name">Last name *</label>
                  <input
                    id="last-name"
                    name="last_name"
                    autoComplete="family-name"
                    required
                    placeholder="Last name"
                  />
                </div>
                <div className="field">
                  <label htmlFor="email">Email address *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                  />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone number (optional)</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="(555) 555-5555"
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="message">Tell us what you’re looking for</label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  placeholder="Write your message here…"
                ></textarea>
              </div>
              <label className="checkbox-field">
                <input type="checkbox" name="permission" id="permission" required />
                <span>I agree that RenewKind Energy may contact me about my inquiry. *</span>
              </label>
              <button
                className="button button-dark form-submit"
                type="submit"
                disabled={sending}
                aria-busy={sending || undefined}
              >
                Send inquiry <span aria-hidden="true">↗</span>
              </button>
              <p
                className={`form-status${status.isError ? " is-error" : ""}`}
                id="form-status"
                role="status"
                aria-live="polite"
              >
                {status.text}
              </p>
              <p className="privacy-note">
                Please don't include utility account numbers, payment details, or other sensitive
                information in this form.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-top">
          <a
            className="brand brand-footer"
            href="#top"
            aria-label="RenewKind Energy home"
            onClick={scrollToTop}
          ></a>
          <p>One step closer to a cleaner world.</p>
        </div>
        <div className="container footer-bottom">
          <span>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> RenewKind Energy
            Company
          </span>
          <span>info@renewkind.com</span>
          <span>Serving New York and New Jersey</span>
          <span>
            RenewKind Energy is in its pre-launch stage. Offerings, availability, and pricing are
            subject to change.
          </span>
        </div>
      </footer>
    </>
  );
}

function ValueCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="value-card reveal">
      <span className="card-number"></span>
      <div className="value-icon" aria-hidden="true">
        <svg viewBox="0 0 48 48">
          <path d="M24 5 8 12v11c0 10 7 16 16 20 9-4 16-10 16-20V12Z" />
          <path d="m16 24 5 5 11-12" />
        </svg>
      </div>
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}
