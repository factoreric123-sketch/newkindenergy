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
      { name: "theme-color", content: "#ffffff" },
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
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@500;600;700&display=swap",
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
            <a href="#clean-energy">Clean energy</a>
            <a href="#renewable-supply">Renewable supply</a>
            <a href="#community-solar">Community solar</a>
            <a href="#about">About</a>
            <a href="#partner">Partner with us</a>
            <a className="btn btn-primary btn-sm" href="#go-green-at-launch">
              Go green at launch
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* Hero: centered headline, pill, glowing call to action, wide photo */}
        <section className="hero">
          <div className="container hero-inner">
            <p className="pill reveal">Launching soon · New York &amp; New Jersey</p>
            <h1 className="reveal">
              A cleaner energy future starts with <span className="accent">your choice.</span>
            </h1>
            <p className="hero-sub reveal">
              Your electricity source can reflect what matters to you. RenewKind Energy helps
              consumers explore renewable energy solutions for their electricity with a process
              designed to feel clear, convenient, and personal.
            </p>
            <div className="hero-actions reveal">
              <a className="btn btn-primary" href="#go-green-at-launch">
                Go green at launch
              </a>
              <a className="btn btn-ghost" href="#partner">
                Become a RenewKind partner
              </a>
            </div>
          </div>
          <div className="container hero-media reveal">
            <img
              src="/renewable-farms.jpg"
              alt="Solar panels in the foreground and wind turbines across green hills at sunrise"
              width={1672}
              height={941}
            />
          </div>
        </section>

        <section className="pillars" aria-label="How RenewKind works">
          <div className="container pillars-inner">
            <div className="pillar">
              <Icon name="search" />
              <span>Explore your options</span>
            </div>
            <div className="pillar">
              <Icon name="heart" />
              <span>Choose what matters</span>
            </div>
            <div className="pillar">
              <Icon name="leaf" />
              <span>Make an impact</span>
            </div>
          </div>
        </section>

        {/* Explainer: centered heading, lead paragraph, three illustrated columns */}
        <section className="section" id="clean-energy">
          <div className="container">
            <div className="section-head reveal">
              <h2>From fossil fuels to clean energy</h2>
              <p>
                Burning fossil fuels, such as natural gas, oil, and coal, to generate electricity
                releases greenhouse gases and air pollutants, contributing to climate change and
                harming human health and ecosystems. If we do not reduce these emissions quickly, we
                increase the risks of extreme heat, heavier rainfall and flooding, drought, rising
                sea levels, and growing pressure on our food and water systems.
              </p>
              <p className="section-head-strong">The good news is that there is a solution.</p>
            </div>
            <div className="explainer-grid">
              <article className="explainer reveal">
                <div className="explainer-art">
                  <Icon name="sun" />
                  <Icon name="wind" />
                  <Icon name="water" />
                </div>
                <h3>Sunlight, wind, and moving water</h3>
                <p>
                  These renewable resources can generate electricity without the direct combustion
                  emissions of burning fossil fuels.
                </p>
              </article>
              <article className="explainer reveal">
                <div className="explainer-art">
                  <Icon name="refresh" />
                </div>
                <h3>They naturally replenish</h3>
                <p>
                  Unlike fossil fuels, these clean resources renew themselves, so we won’t run out
                  of them.
                </p>
              </article>
              <article className="explainer reveal">
                <div className="explainer-art">
                  <Icon name="grid" />
                </div>
                <h3>A 100% renewable grid is within reach</h3>
                <p>
                  An electric grid powered by 100% renewable resources is a real, achievable goal,
                  and every choice moves us closer.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Audience split: photo on one side, list with icons on the other */}
        <section className="section section-tight">
          <div className="container split">
            <figure className="split-photo reveal">
              <img
                src="/wind-farm.jpg"
                alt="Wind turbines on green hills under a clear sky"
                loading="lazy"
                width={712}
                height={560}
              />
            </figure>
            <div className="split-copy reveal">
              <h2>Renewable energy is for everyone.</h2>
              <ul className="audience-list">
                <li>
                  <Icon name="home" />
                  <div>
                    <h3>Homeowners</h3>
                    <p>
                      Explore renewable options for your home’s electricity and decide what fits
                      your priorities.
                    </p>
                  </div>
                </li>
                <li>
                  <Icon name="building" />
                  <div>
                    <h3>Renters</h3>
                    <p>
                      You don’t need your own roof. Renters can choose renewable energy for their
                      electricity too.
                    </p>
                  </div>
                </li>
                <li>
                  <Icon name="pin" />
                  <div>
                    <h3>New York &amp; New Jersey</h3>
                    <p>We’re launching for residential customers across New York and New Jersey.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Two offerings on a soft curved band */}
        <section className="section band band-curve">
          <div className="container">
            <div className="section-head reveal">
              <h2>Two simple ways to go green</h2>
              <p>Pick the path that fits your home. We’ll help you understand both.</p>
            </div>
            <div className="offer-grid">
              <article className="offer-card reveal" id="renewable-supply">
                <img
                  src="/solar-farm.jpg"
                  alt="Rows of solar panels in a green field"
                  loading="lazy"
                  width={760}
                  height={461}
                />
                <div className="offer-body">
                  <p className="pill pill-sm">Renewable energy supply</p>
                  <h3>You have a say.</h3>
                  <p>RenewKind helps you choose a plan backed by 100% renewables.</p>
                  <div className="stat">
                    <strong>
                      3,500+ lbs of CO<sub>2</sub>
                    </strong>
                    <span>
                      Just one household going 100% green can avoid more than 3,500 lbs of CO
                      <sub>2</sub> per year!*
                    </span>
                  </div>
                  <p className="fineprint">*Based on the average NY, NJ apartment</p>
                </div>
              </article>
              <article className="offer-card reveal" id="community-solar">
                <img
                  src="/community-solar.png"
                  alt="A community solar farm with rows of panels in a green landscape"
                  loading="lazy"
                  width={1238}
                  height={820}
                />
                <div className="offer-body">
                  <p className="pill pill-sm">Community solar</p>
                  <h3>Go green without rooftop panels.</h3>
                  <p>
                    Joining a community solar project lets solar energy power your home without any
                    hassle or expense.
                  </p>
                  <ul className="check-list">
                    <li>
                      <Icon name="check" />
                      Reduce your carbon footprint.
                    </li>
                    <li>
                      <Icon name="check" />
                      Support the future development of solar energy, reducing fossil fuel emissions
                      and lowering dependence on the fossil fuel industry.
                    </li>
                    <li>
                      <Icon name="check" />
                      Lower your electricity costs. Under a community solar subscription, you see
                      savings on your electric bill in return for supporting a solar farm in your
                      area.
                    </li>
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="our-approach">
          <div className="container">
            <div className="section-head reveal">
              <h2>Your power. Your priorities.</h2>
            </div>
            <div className="value-grid">
              <ValueCard icon="compass" title="A choice that reflects you">
                Explore renewable energy options and decide what fits your home and your priorities.
              </ValueCard>
              <ValueCard icon="chat" title="Clear, human guidance">
                Energy choices can feel complicated. We make the options easier to understand, with
                clear information and straightforward guidance.
              </ValueCard>
              <ValueCard icon="arrow" title="A forward-thinking plan">
                Choosing and subscribing to renewable energy options supports demand for clean
                energy, while reducing the demand for fossil fuels.
              </ValueCard>
            </div>
          </div>
        </section>

        {/* Steps: stacked white cards on a soft band, ending in a call to action card */}
        <section className="section band band-curve" id="go-green-at-launch">
          <div className="container">
            <div className="section-head section-head-left reveal">
              <h2>We make it easy to go green at launch.</h2>
              <p>
                Clean energy has never been this approachable. Getting started takes a few simple
                steps.
              </p>
            </div>
            <ol className="steps">
              <li className="step reveal">
                <div className="step-copy">
                  <span className="step-label">Step 1</span>
                  <h3>Start with a conversation.</h3>
                  <p>Tell us a little about your home and what matters to you.</p>
                </div>
                <div className="step-art" aria-hidden="true">
                  <Icon name="chat" />
                </div>
              </li>
              <li className="step step-flip reveal">
                <div className="step-copy">
                  <span className="step-label">Step 2</span>
                  <h3>Fill out the contact form.</h3>
                  <p>
                    Use the <a href="#contact">contact form</a> below. It only takes a minute.
                  </p>
                </div>
                <div className="step-art" aria-hidden="true">
                  <Icon name="form" />
                </div>
              </li>
              <li className="step reveal">
                <div className="step-copy">
                  <span className="step-label">Step 3</span>
                  <h3>Hear from our team.</h3>
                  <p>
                    Let us know your name, utility, and the best way to reach you, and our team will
                    be in touch with the next steps.
                  </p>
                </div>
                <div className="step-art" aria-hidden="true">
                  <Icon name="leaf" />
                </div>
              </li>
            </ol>
            <div className="cta-card reveal">
              <div>
                <h3>Ready to get started?</h3>
                <p>Reach out today and be first in line when we launch.</p>
              </div>
              <a className="btn btn-primary" href="#contact">
                Contact us <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container split split-reverse">
            <div className="split-copy reveal">
              <p className="pill">Who we are</p>
              <h2>Bringing renewable energy solutions directly to you.</h2>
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
                <Icon name="target" />
                <div>
                  <span>Our mission</span>
                  <p>
                    To move the energy grid toward a future powered by 100% clean and renewable
                    sources.
                  </p>
                </div>
              </div>
            </div>
            <div className="belief-card reveal">
              <span>Our belief</span>
              <p>Everyone deserves a clear path to making a thoughtful energy choice.</p>
              <Icon name="leaf" />
            </div>
          </div>
        </section>

        <section className="section section-tight" id="partner">
          <div className="container">
            <div className="partner-card reveal">
              <div className="partner-copy">
                <p className="pill pill-dark">Partner with us</p>
                <h2>Your energy. Our reach.</h2>
                <p>
                  Our goal is to bring renewable energy solutions to as many consumers as possible.
                </p>
                <p>
                  Looking to add thousands more customers and move the grid toward a cleaner, more
                  sustainable future?
                </p>
              </div>
              <div className="partner-side">
                <p className="partner-side-label">We’re looking for</p>
                <ul aria-label="Partner types we are looking for">
                  <li>
                    <Icon name="bolt" />
                    Licensed energy suppliers
                  </li>
                  <li>
                    <Icon name="sun" />
                    Community solar subscriber managers
                  </li>
                </ul>
                <a className="btn btn-primary" href="#contact">
                  Contact us <span aria-hidden="true">→</span>
                </a>
                <p className="partner-note">Our team will be in touch shortly.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section band band-curve contact-section" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy reveal">
              <h2>Any questions?</h2>
              <p>
                Have a question or inquiry for RenewKind Energy? Send us a message, and our team
                will be in touch with you shortly.
              </p>
              <ul className="contact-facts">
                <li>
                  <Icon name="mail" />
                  <a href="mailto:info@renewkind.com">info@renewkind.com</a>
                </li>
                <li>
                  <Icon name="pin" />
                  Serving New York and New Jersey
                </li>
              </ul>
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
                {sending ? "Sending…" : "Send inquiry"}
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
        <div className="container footer-grid">
          <div className="footer-brand">
            <a href="#top" aria-label="RenewKind Energy home" onClick={scrollToTop}>
              <img src="/renewkind-logo.png" alt="RenewKind Energy" />
            </a>
            <p>One step closer to a cleaner world.</p>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <a href="#clean-energy">Clean energy</a>
            <a href="#renewable-supply">Renewable supply</a>
            <a href="#community-solar">Community solar</a>
            <a href="#go-green-at-launch">Go green at launch</a>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <a href="#about">About</a>
            <a href="#our-approach">Our approach</a>
            <a href="#partner">Partner with us</a>
          </div>
          <div className="footer-col">
            <h4>Contact us</h4>
            <a href="mailto:info@renewkind.com">info@renewkind.com</a>
            <span>Serving New York and New Jersey</span>
            <a href="#contact">Send an inquiry</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> RenewKind Energy
            Company. All rights reserved.
          </span>
          <span>
            RenewKind Energy is in its pre-launch stage. Offerings, availability, and pricing are
            subject to change.
          </span>
        </div>
      </footer>
    </>
  );
}

function ValueCard({
  icon,
  title,
  children,
}: {
  icon: IconName;
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="value-card reveal">
      <div className="value-icon">
        <Icon name={icon} />
      </div>
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}

const ICONS = {
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4-4",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z",
  leaf: "M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19c3-4 6-6 10-8",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-5v2m0 14v2m9-9h-2M5 12H3m15.4-6.4-1.4 1.4M7 17l-1.4 1.4m12.8 0L17 17M7 7 5.6 5.6",
  wind: "M3 9h11a3 3 0 1 0-3-3M3 15h15a3 3 0 1 1-3 3M3 12h8",
  water: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z",
  refresh: "M20 11a8 8 0 0 0-14.7-4M4 4v4h4M4 13a8 8 0 0 0 14.7 4M20 20v-4h-4",
  grid: "M13 2 5 13h6l-1 9 8-11h-6l1-9Z",
  home: "M4 11 12 4l8 7M6 9.5V20h12V9.5M10 20v-5h4v5",
  building: "M5 21V4h10v17M15 9h4v12M3 21h18M8 8h4M8 12h4M8 16h4",
  pin: "M12 21s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  check: "m5 12.5 4.5 4.5L19 7.5",
  compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z",
  chat: "M4 5h16v11H9l-5 4V5Zm4 5h8M8 13h5",
  arrow: "M4 18 10 12l4 4 6-8M14 8h6v6",
  form: "M6 3h12v18H6zM9 8h6M9 12h6M9 16h3",
  target:
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z",
  bolt: "M13 2 5 13h6l-1 9 8-11h-6l1-9Z",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
} as const;

type IconName = keyof typeof ICONS;

function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={ICONS[name]} />
    </svg>
  );
}
