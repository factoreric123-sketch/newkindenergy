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
      { name: "theme-color", content: "#fbfaf6" },
      { property: "og:title", content: "RenewKind Energy | Renewable Energy Solutions" },
      {
        property: "og:description",
        content: "Explore renewable electricity supply with RenewKind Energy Company.",
      },
      { property: "og:url", content: "https://renewkind.com/" },
      { property: "og:image", content: "https://renewkind.com/renewable-farms.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1672" },
      { property: "og:image:height", content: "941" },
      {
        property: "og:image:alt",
        content: "Solar panels and wind turbines on green hills beside a lake at sunrise",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://renewkind.com/renewable-farms.jpg" },
    ],
    links: [
      { rel: "icon", href: "/renewkind-logo.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: siteCss },
    ],
  }),
  component: Index,
});

// Same-origin endpoint served by src/routes/api/contact.ts (sends through Resend).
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
            <a className="btn btn-primary btn-small" href="#go-green-at-launch">
              Go green at launch <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <p className="status">
                <span className="status-dot" aria-hidden="true"></span>
                Renewable energy choice · Homeowners &amp; Renters · Launching soon
              </p>
              <h1>A cleaner energy future starts with your choice</h1>
              <p className="lede">
                Your electricity source can reflect what matters to you. RenewKind Energy helps
                consumers explore renewable energy solutions for their electricity with a process
                designed to feel clear, convenient, and personal.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#go-green-at-launch">
                  Go green at launch <span aria-hidden="true">↓</span>
                </a>
                <a className="btn btn-outline" href="#partner">
                  Become a RenewKind partner <span aria-hidden="true">↓</span>
                </a>
              </div>
              <a className="text-link" href="#about">
                Get to know RenewKind Energy <span aria-hidden="true">↓</span>
              </a>
            </div>
            <figure className="hero-photo reveal">
              <img
                src="/renewable-farms.jpg"
                alt="Solar panels in the foreground and wind turbines across green hills at sunrise"
                width={1672}
                height={941}
              />
              <figcaption>
                <span className="leaf" aria-hidden="true"></span>A more thoughtful energy choice
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="journey" aria-label="How it works">
          <div className="container journey-row">
            <p>
              <span className="journey-num">1</span>Explore your options
            </p>
            <p>
              <span className="journey-num">2</span>Choose what matters
            </p>
            <p>
              <span className="journey-num">3</span>Make an impact
            </p>
          </div>
        </section>

        <section className="section" id="clean-energy">
          <div className="container split">
            <div className="copy reveal">
              <h2>From fossil fuels to clean energy</h2>
              <p>
                Burning fossil fuels, such as natural gas, oil, and coal, to generate electricity
                releases greenhouse gases and air pollutants, contributing to climate change and
                harming human health and ecosystems. If we do not reduce these emissions quickly, we
                increase the risks of extreme heat, heavier rainfall and flooding, drought, rising
                sea levels, and growing pressure on our food and water systems.
              </p>
              <p>
                <strong>The good news is that there is a solution.</strong> An electric grid powered
                by 100% renewable resources is within reach. These resources include sunlight, wind,
                and moving water. We can use them to generate electricity without the direct
                combustion emissions of burning fossil fuels. And unlike fossil fuels, these clean
                resources naturally replenish, so we won’t run out of them.
              </p>
            </div>
            <figure className="photo photo-tall reveal">
              <img
                src="/wind-farm.jpg"
                alt="Wind turbines on green hills under a clear sky"
                loading="lazy"
                width={712}
                height={560}
              />
            </figure>
          </div>
        </section>

        <section className="section section-dark" id="partner">
          <div className="container partner-grid">
            <div className="reveal">
              <h2>Partner with us</h2>
              <p className="partner-tagline">Your energy. Our reach.</p>
            </div>
            <div className="partner-body reveal">
              <p>
                Our goal is to bring renewable energy solutions to as many consumers as possible.
              </p>
              <ul className="partner-list" aria-label="Partner types we are looking for">
                <li>Licensed energy suppliers</li>
                <li>Community solar subscriber managers</li>
              </ul>
              <p>
                Looking to add thousands more customers and move the grid toward a cleaner, more
                sustainable future?
              </p>
              <div className="partner-actions">
                <a className="btn btn-light" href="#contact">
                  Contact us
                </a>
                <p className="partner-note">Our team will be in touch shortly.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="renewable-supply">
          <div className="container split split-photo-first">
            <figure className="photo reveal">
              <img
                src="/solar-farm.jpg"
                alt="Rows of solar panels in a green field"
                loading="lazy"
                width={760}
                height={461}
              />
            </figure>
            <div className="copy reveal">
              <h2>Renewable energy supply</h2>
              <p className="copy-large">
                You have a say. RenewKind helps you choose a plan backed by 100% renewables.
              </p>
              <div className="impact">
                <p>
                  Just one household going 100% green can avoid more than{" "}
                  <span className="impact-figure">
                    3,500 lbs of CO<sub>2</sub>
                  </span>{" "}
                  per year!
                </p>
                <p className="impact-note">*Based on the average NY, NJ apartment</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-tint" id="community-solar">
          <div className="container split">
            <div className="copy reveal">
              <h2>Community solar</h2>
              <p className="copy-large">
                Want to go green without investing in rooftop solar panels?
              </p>
              <p>Community solar makes that easy.</p>
              <p>
                Joining a community solar project lets solar energy power your home without any
                hassle or expense.
              </p>
              <ol className="benefits">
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
            <figure className="photo photo-tall reveal">
              <img
                src="/community-solar.png"
                alt="A community solar farm with rows of panels in a green landscape"
                loading="lazy"
                width={1238}
                height={820}
              />
            </figure>
          </div>
        </section>

        <section className="section" id="our-approach">
          <div className="container">
            <h2 className="section-title reveal">
              Your power
              <br />
              Your priorities
            </h2>
            <div className="values">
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

        <section className="section section-tint" id="about">
          <div className="container about-grid">
            <div className="copy reveal">
              <p className="label">Who we are</p>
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
              <div className="mission">
                <p className="label">Our mission</p>
                <p className="mission-text">
                  To move the energy grid toward a future powered by 100% clean and renewable
                  sources.
                </p>
              </div>
            </div>
            <figure className="belief reveal">
              <div className="belief-mark" aria-hidden="true"></div>
              <p className="label">Our belief</p>
              <blockquote>
                <p>Everyone deserves a clear path to making a thoughtful energy choice.</p>
              </blockquote>
            </figure>
          </div>
        </section>

        <section className="section" id="go-green-at-launch">
          <div className="container">
            <h2 className="section-title reveal">Go green at launch</h2>
            <ol className="steps reveal">
              <li>
                <span className="step-num">1</span>
                <p>Start with a conversation.</p>
              </li>
              <li>
                <span className="step-num">2</span>
                <p>
                  Fill out the <a href="#contact">contact form</a> below.
                </p>
              </li>
              <li>
                <span className="step-num">3</span>
                <p>
                  Let us know your name, utility, and the best way to reach you, and our team will
                  be in touch with the next steps.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="section section-tint contact-section" id="contact">
          <div className="container contact-grid">
            <div className="copy reveal">
              <h2>Contact RenewKind Energy</h2>
              <p className="copy-large">
                Have a question or inquiry for RenewKind Energy? Send us a message, and our team
                will be in touch with you shortly.
              </p>
            </div>
            <form className="lead-form reveal" id="lead-form" noValidate onSubmit={handleSubmit}>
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
                <p className="label">Contact RenewKind Energy</p>
                <h3>Send us an inquiry</h3>
                <p>Fields marked with * are required.</p>
              </div>
              <div className="form-row">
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
                  rows={4}
                  placeholder="Write your message here…"
                ></textarea>
              </div>
              <label className="checkbox-field">
                <input type="checkbox" name="permission" id="permission" required />
                <span>I agree that RenewKind Energy may contact me about my inquiry. *</span>
              </label>
              <button
                className="btn btn-primary form-submit"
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
            className="footer-brand"
            href="#top"
            aria-label="RenewKind Energy home"
            onClick={scrollToTop}
          >
            <img src="/renewkind-logo.png" alt="RenewKind Energy" />
          </a>
          <p className="footer-tagline">One step closer to a cleaner world.</p>
        </div>
        <div className="container footer-bottom">
          <span>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> RenewKind Energy
            Company
          </span>
          <a href="mailto:info@renewkind.com">info@renewkind.com</a>
          <span>Serving New York and New Jersey</span>
          <span className="footer-disclaimer">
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
    <article className="value reveal">
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}
