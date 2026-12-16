import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import ugIcon from "@/assets/ug-icon.png";
import ugWordmark from "@/assets/ug-wordmark.png";
import { EnquiryForm, SiteLayout } from "@/components/SiteLayout";
import { capabilities as defaultCapabilities, services as defaultServices } from "@/data/site-data";
import { useCmsData } from "@/lib/cms-context";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ultimate Graphics Bengaluru | Signage, Printing & Fabrication" },
      {
        name: "description",
        content:
          "Ultimate Graphics creates custom signage, illuminated displays, vehicle branding, flex and vinyl printing, CNC and laser-cut signage in Bengaluru. 16 years of experience. Call 080500 93019.",
      },
      {
        name: "keywords",
        content:
          "signage Bengaluru, LED sign boards Bengaluru, vehicle branding, flex printing, vinyl printing, CNC signage, laser cut letters, sign fabrication JP Nagar",
      },
      { property: "og:title", content: "Ultimate Graphics | We create, we illuminate." },
      {
        property: "og:description",
        content:
          "Signage, printing, branding and fabrication in Bengaluru. 16 years of hands-on experience.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://ultimate-graphics.netlify.app/" },
      { property: "og:image", content: "https://ultimate-graphics.netlify.app/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://ultimate-graphics.netlify.app/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://ultimate-graphics.netlify.app/" }],
  }),
  component: HomePage,
});

function HomePage() {
  const cms = useCmsData();
  const { hero, about, contact, projects, services, capabilities, processSteps } = cms;
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setLocalTime(
        now.toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
          month: "short",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }),
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <SiteLayout>
      <section className="hero hero-studio" aria-labelledby="hero-title">
        <video
          className="hero-video"
          src="/assets/ug-background-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/og-image.jpg"
        />
        <div className="hero-overlay" />
        <div className="hero-grain" />

        <div className="hero-frame">
          <span className="frame-line top" aria-hidden="true" />
          <span className="frame-line bottom" aria-hidden="true" />
          <span className="frame-line left" aria-hidden="true" />
          <span className="frame-line right" aria-hidden="true" />
          <div className="hero-frame-blur" aria-hidden="true" />
          <span className="hero-frame-noise" aria-hidden="true" />
          <span className="hero-corner tl" aria-hidden="true" />
          <span className="hero-corner tr" aria-hidden="true" />
          <span className="hero-corner bl" aria-hidden="true" />
          <span className="hero-corner br" aria-hidden="true" />

          <div className="hero-frame-inner">
            <p className="hero-frame-kicker">{hero.kicker}</p>
            <div className="hero-frame-title">
              <h1 id="hero-title" className="hero-wordmark-heading">
                <img
                  src={ugWordmark}
                  alt={`${hero.title} ${hero.subtitle}`}
                  className="hero-wordmark-img"
                  width={1024}
                  height={178}
                />
              </h1>
            </div>

            <div className="hero-frame-mid">
              <p className="hero-frame-manifesto">
                {hero.manifestoLead} <strong>{hero.manifestoBold1}</strong> {hero.manifestoMid}{" "}
                <strong>{hero.manifestoBold2}</strong>
              </p>

              <div className="hero-founder">
                <div className="hero-founder-avatar">
                  <img src={ugIcon} alt="Ultimate Graphics" width={36} height={36} />
                </div>
                <div>
                  <strong>{hero.founderName}</strong>
                  <span>{hero.founderRole}</span>
                </div>
              </div>
            </div>

            <svg className="hero-signature" viewBox="0 0 420 120" fill="none" aria-hidden="true">
              <path
                d="M18 92 C32 48, 52 16, 62 42 C68 58, 42 86, 66 76 C84 68, 96 42, 108 32 C102 58, 94 78, 114 68 C128 60, 138 38, 152 24 C144 52, 136 74, 158 64 C172 56, 184 44, 198 46 C188 64, 212 68, 228 50 C244 32, 266 10, 274 26 C282 44, 250 104, 232 108 C218 111, 224 88, 254 74 C284 60, 326 64, 368 62 C388 61, 404 64, 396 76"
                stroke="#ff4f1f"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="hero-frame-disciplines">
              <span>{hero.disciplines[0]}</span>
              <i>/</i>
              <span>{hero.disciplines[1]}</span>
              <i>/</i>
              <span>{hero.disciplines[2]}</span>
            </div>
          </div>
        </div>

        <div className="hero-hud">
          <div className="hero-hud-slots">
            <span>{hero.locationLeft}</span>
            <span className="hero-hud-sep" aria-hidden="true">
              ·
            </span>
            <strong>{hero.locationRight}</strong>
          </div>

          <a className="hero-hud-cue" href="#about">
            <span>SCROLL</span>
            <span className="scroll-line" />
          </a>

          <div className="hero-hud-right">
            <div className="hero-hud-badge">
              <img src={ugIcon} alt="" width={26} height={26} />
              <div className="hero-hud-badge-copy">
                <strong>{hero.badgeTitle.replace(/®/g, "")}</strong>
                <span>{hero.badgeSubtitle}</span>
              </div>
            </div>
            <div className="hero-hud-time">
              <span>LOCAL TIME:</span>
              <strong>{localTime || "BENGALURU, IST"}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="intro-section" id="about">
        <div className="section-kicker">
          <span>01 / WHO WE ARE</span>
          <span>THE FIRST IMPRESSION MATTERS</span>
        </div>
        <div className="intro-grid">
          <h2>
            We make your
            <br />
            brand <em>visible.</em>
          </h2>
          <div className="intro-copy">
            <p className="intro-lead">{about.storyLead}</p>
            <p>{about.storyBody}</p>
            <Link className="underlined-link" to="/about">
              More about who we are <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="intro-stats">
          <div>
            <strong>
              {about.yearsStat}
              <span>+</span>
            </strong>
            <small>YEARS OF EXPERIENCE</small>
          </div>
          <div>
            <strong>{about.servicesStat}</strong>
            <small>SERVICE CATEGORIES</small>
          </div>
          <div>
            <strong>{about.focusStat}</strong>
            <small>FOCUS — YOUR VISIBILITY</small>
          </div>
          <p>
            WE CREATE.
            <br />
            WE ILLUMINATE.
          </p>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="work-head">
          <div>
            <div className="section-kicker light">
              <span>02 / SELECTED WORK</span>
              <span>VISUAL DIRECTIONS</span>
            </div>
            <h2>
              Made to be
              <br />
              <em>noticed.</em>
            </h2>
          </div>
          <div className="section-head-side">
            <p>
              Every sign, wrap, and display is built around its site, viewing distance, and
              materials—designed to stay sharp in real Bengaluru weather.
            </p>
            <Link className="text-link" to="/work">
              View all selected work <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="project-grid">
          {projects.map((project, i) => (
            <article className={`project-card project-${project.size}`} key={project.title}>
              <Link to="/work" className="project-image-link">
                <div className="project-image">
                  <img src={project.image} alt={project.alt} loading="lazy" />
                  <span className="project-index">0{i + 1}</span>
                  <span className="project-open">
                    <ArrowUpRight size={19} />
                  </span>
                </div>
              </Link>
              <div className="project-meta">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                </div>
                <span>{project.year}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-kicker">
          <span>03 / WHAT WE DO</span>
          <span>IDEA TO INSTALLATION</span>
        </div>
        <div className="services-head">
          <h2>
            One partner.
            <br />
            <em>Many ways to stand out.</em>
          </h2>
          <div className="section-head-side">
            <p>
              Whether you need a single sign or a complete visual branding solution, we bring the
              right mix of print, graphics and fabrication to the brief.
            </p>
            <Link className="underlined-link" to="/services">
              Explore all 08 services <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="services-list">
          {services.map((service) => {
            const Icon = defaultServices.find((s) => s.n === service.n)?.icon ?? ArrowUpRight;
            return (
              <article className="service-row" key={service.n}>
                <span className="service-num">{service.n}</span>
                <div className="service-icon">
                  <Icon size={21} strokeWidth={1.45} />
                </div>
                <div className="service-main">
                  <h3>
                    <Link to="/services/$slug" params={{ slug: service.slug }}>
                      {service.title}
                    </Link>
                  </h3>
                  <p>{service.desc}</p>
                  <small>{service.items}</small>
                </div>
                <Link
                  to="/services/$slug"
                  params={{ slug: service.slug }}
                  aria-label={`More details about ${service.title}`}
                  className="service-link"
                >
                  <ArrowUpRight size={19} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="capabilities-section">
        <div className="capabilities-copy">
          <div className="section-kicker light">
            <span>04 / OUR CAPABILITIES</span>
            <span>THE WORK BEHIND THE RESULT</span>
          </div>
          <h2>
            From raw material
            <br />
            to <em>real-world impact.</em>
          </h2>
          <p>
            Good signage depends on more than a good idea. It takes the right process, careful
            production and a finish that works in the real environment.
          </p>
          <Link className="button button-outline" to="/capabilities">
            Explore our capabilities <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="capability-stack">
          {capabilities.map((cap) => {
            const Icon = defaultCapabilities.find((c) => c.n === cap.n)?.icon ?? ArrowUpRight;
            return (
              <div className="capability-item" key={cap.n}>
                <span>{cap.n}</span>
                <div>
                  <h3>{cap.title}</h3>
                  <p>{cap.shortDesc}</p>
                </div>
                <Icon />
              </div>
            );
          })}
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section-kicker">
          <span>05 / HOW WE WORK</span>
          <span>FROM BRIEF TO BUILT</span>
        </div>
        <div className="process-head">
          <h2>
            A clear process.
            <br />
            <em>A better result.</em>
          </h2>
          <div className="section-head-side">
            <p>
              We keep each stage practical and collaborative, so you know what happens next and what
              the finished work needs to deliver.
            </p>
            <Link className="underlined-link" to="/process">
              See full process <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="process-grid">
          {processSteps.map((step, i) => (
            <article className="process-step" key={step.n}>
              <span className="process-number">{step.n}</span>
              <span className="process-rule" />
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
              <span className="process-next">
                {i === 3 ? "READY FOR THE REAL WORLD" : "NEXT STAGE →"}
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-topline">
          <span>06 / LET'S TALK</span>
          <span>HAVE A PROJECT IN MIND?</span>
        </div>
        <div className="contact-layout">
          <div>
            <h2>
              LET'S MAKE
              <br />
              SOMETHING
              <br />
              <span className="gradient-text">IMPOSSIBLE TO IGNORE.</span>
            </h2>
            <p>
              Tell us what you are planning. We’ll help you work out the right signage, print or
              fabrication solution.
            </p>
            <div className="hero-actions">
              <a className="button button-light contact-call" href={`tel:${contact.phone}`}>
                Call Ultimate Graphics <Phone size={16} />
              </a>
              <Link className="text-link" to="/contact">
                Full contact details <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
          <div className="contact-details">
            <EnquiryForm />
            <div className="contact-detail">
              <span>CALL US</span>
              <a href={`tel:${contact.phone}`}>
                {contact.phoneDisplay} <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="contact-detail">
              <span>VISIT US</span>
              <p>{contact.address}</p>
              <a
                className="directions-link"
                href={contact.directions}
                target="_blank"
                rel="noreferrer"
              >
                Get directions <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="contact-detail">
              <span>BASED IN</span>
              <p>{contact.shortLocation}</p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
