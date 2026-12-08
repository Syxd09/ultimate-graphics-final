import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { companyValues, contactInfo } from "@/data/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Who We Are | Ultimate Graphics — Bengaluru" },
      {
        name: "description",
        content:
          "16+ years of hands-on signage, printing, branding and fabrication expertise in JP Nagar 9th Phase, Bengaluru.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        kickerLeft="01 / WHO WE ARE"
        kickerRight="THE FIRST IMPRESSION MATTERS"
        title={
          <>
            WE MAKE YOUR
            <br />
            BRAND <span className="gradient-text">VISIBLE.</span>
          </>
        }
        lead="A sign is more than a name on a wall. It is the first hello, the landmark people remember and the impression your business leaves behind."
      />

      <section className="intro-section">
        <div className="section-kicker">
          <span>OUR STORY</span>
          <span>16 YEARS IN BENGALURU</span>
        </div>

        <div className="intro-grid">
          <h2>
            Hands-on craft,
            <br />
            <em>built to endure.</em>
          </h2>
          <div className="intro-copy">
            <p className="intro-lead">
              At Ultimate Graphics, we bring 16 years of hands-on experience to signage, printing,
              branding and fabrication.
            </p>
            <p>
              Operating from JP Nagar 9th Phase in Bengaluru, we work directly with business owners,
              architects, retail teams, and institutions. From the first site measurement to
              large-format printing, CNC routing, LED wiring, and final installation, we keep every
              detail under one coordinated roof.
            </p>
            <Link className="underlined-link" to="/services">
              Explore our 08 services <ArrowUpRight size={15} />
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

      <section className="capabilities-section">
        <div className="capabilities-copy">
          <div className="section-kicker light">
            <span>WHY ULTIMATE GRAPHICS</span>
            <span>OUR PRINCIPLES</span>
          </div>
          <h2>
            Practical thinking.
            <br />
            <em>Sharp execution.</em>
          </h2>
          <p>
            Good signage balances design clarity with structural durability. Every project is
            planned for the real street, wall, or vehicle it will live on.
          </p>
          <Link className="button button-outline" to="/work">
            View selected work <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="capability-stack">
          {companyValues.map((value) => (
            <div className="capability-item" key={value.n}>
              <span>{value.n}</span>
              <div>
                <h3>{value.title}</h3>
                <p>{value.copy}</p>
              </div>
              <ArrowUpRight size={18} />
            </div>
          ))}
        </div>
      </section>

      <section className="process-section">
        <div className="section-kicker">
          <span>WORKSHOP &amp; LOCATION</span>
          <span>{contactInfo.coordinates}</span>
        </div>
        <div className="process-head">
          <h2>
            Rooted in
            <br />
            <em>JP Nagar 9th Phase.</em>
          </h2>
          <p>
            Visit our Bengaluru studio to inspect material samples, acrylic finishes, LED
            brightness options, and vinyl swatches in person.
          </p>
        </div>
        <div className="inner-cta-row">
          <Link className="button button-dark" to="/contact">
            Start a project <ArrowUpRight size={15} />
          </Link>
          <a
            className="underlined-link"
            href={contactInfo.directions}
            target="_blank"
            rel="noreferrer"
          >
            Get workshop directions <ArrowUpRight size={15} />
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}
