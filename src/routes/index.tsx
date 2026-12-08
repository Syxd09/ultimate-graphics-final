import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Phone } from "lucide-react";
import heroImage from "@/assets/ultimate-graphics-hero.jpg";
import { EnquiryForm, SiteLayout } from "@/components/SiteLayout";
import { capabilities, contactInfo, processSteps, projects, services } from "@/data/site-data";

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
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      <section className="hero" aria-labelledby="hero-title">
        <img
          className="hero-image"
          src={heroImage}
          alt="Signage and illuminated display visual"
          width={1600}
          height={1104}
          fetchPriority="high"
        />
        <div className="hero-overlay" />
        <div className="hero-grain" />
        <div className="hero-content">
          <p className="eyebrow">
            <span className="eyebrow-line" /> SIGNAGE / PRINTING / BRANDING / FABRICATION
          </p>
          <h1 id="hero-title">
            WE TURN IDEAS
            <br />
            INTO <span className="gradient-text">VISUAL IMPACT.</span>
          </h1>
          <div className="hero-bottom">
            <p>
              From illuminated signage and vehicle branding to large-format printing and custom
              fabrication, we create visual solutions that make brands impossible to ignore.
            </p>
            <div className="hero-actions">
              <Link className="button button-light" to="/work">
                Explore our work <ArrowDown size={15} />
              </Link>
              <Link className="text-link" to="/contact">
                Start a project <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-side-note">
          <span>16 YEARS OF EXPERIENCE</span>
          <span>{contactInfo.coordinates}</span>
        </div>
        <div className="hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line" />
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
            <p className="intro-lead">
              A sign is more than a name on a wall. It is the first hello, the landmark people
              remember and the impression your business leaves behind.
            </p>
            <p>
              At Ultimate Graphics, we bring 16 years of hands-on experience to signage, printing,
              branding and fabrication. From the first conversation to production and installation,
              we help turn ideas into clear, confident visual communication.
            </p>
            <Link className="underlined-link" to="/about">
              More about who we are <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="intro-stats">
          <div>
            <strong>
              16<span>+</span>
            </strong>
            <small>YEARS OF EXPERIENCE</small>
          </div>
          <div>
            <strong>08</strong>
            <small>SERVICE CATEGORIES</small>
          </div>
          <div>
            <strong>01</strong>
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
              Every project has its own context, material and purpose. These image slots are
              temporary visual placeholders and will be replaced with actual Ultimate Graphics
              project photography.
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
                  <span className="project-placeholder">IMAGE PLACEHOLDER</span>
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
            const Icon = service.icon;
            return (
              <article className="service-row" key={service.n}>
                <span className="service-num">{service.n}</span>
                <div className="service-icon">
                  <Icon size={21} strokeWidth={1.45} />
                </div>
                <div className="service-main">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <small>{service.items}</small>
                </div>
                <Link
                  to="/services"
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
            const Icon = cap.icon;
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
              We keep each stage practical and collaborative, so you know what happens next and
              what the finished work needs to deliver.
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
              <a className="button button-light contact-call" href={`tel:${contactInfo.phone}`}>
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
              <a href={`tel:${contactInfo.phone}`}>
                {contactInfo.phoneDisplay} <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="contact-detail">
              <span>VISIT US</span>
              <p>{contactInfo.address}</p>
              <a
                className="directions-link"
                href={contactInfo.directions}
                target="_blank"
                rel="noreferrer"
              >
                Get directions <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="contact-detail">
              <span>BASED IN</span>
              <p>
                JP Nagar 9th Phase, Bengaluru
                <br />
                Karnataka, India
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
