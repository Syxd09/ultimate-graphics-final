import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { useCmsData } from "@/lib/cms-context";
import { buildBreadcrumbSchema, buildPageHead, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title: "Who We Are | Ultimate Graphics — Bengaluru",
      description:
        "12+ years of hands-on signage, printing, branding and metal fabrication expertise in JP Nagar 9th Phase, Bengaluru. Established 2014 by Syed Matheen.",
      path: "/about",
      keywords:
        "Ultimate Graphics Bengaluru, signage company JP Nagar, Syed Matheen Ultimate Graphics, architectural signage studio Bengaluru, printing and fabrication since 2014",
    }),
  component: AboutPage,
});

function AboutPage() {
  const { about, companyValues, contact } = useCmsData();
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Who We Are — Ultimate Graphics Bengaluru",
    url: `${SITE_URL}/about`,
    description: about.heroLead,
    mainEntity: { "@id": `${SITE_URL}/#localbusiness` },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Who We Are", path: "/about" },
  ]);

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([aboutSchema, breadcrumbSchema]) }}
      />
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
        lead={about.heroLead}
      />

      <section className="intro-section">
        <div className="section-kicker">
          <span>OUR STORY</span>
          <span>12 YEARS IN BENGALURU</span>
        </div>

        <div className="intro-grid">
          <h2>{about.storyHeading}</h2>
          <div className="intro-copy">
            <p className="intro-lead">{about.storyLead}</p>
            <p>{about.storyBody}</p>
            <Link className="underlined-link" to="/services">
              Explore our {about.servicesStat} services <ArrowUpRight size={15} />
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

      <section className="capabilities-section">
        <div className="capabilities-copy">
          <div className="section-kicker light">
            <span>WHY ULTIMATE GRAPHICS</span>
            <span>OUR PRINCIPLES</span>
          </div>
          <h2>
            Practical thinking.
            <br />
            <span className="gradient-text">Sharp execution.</span>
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
          <span>{contact.coordinates}</span>
        </div>
        <div className="process-head">
          <h2>
            Rooted in
            <br />
            <span className="gradient-text">JP Nagar 9th Phase.</span>
          </h2>
          <p>
            Visit our Bengaluru studio to inspect material samples, acrylic finishes, LED brightness
            options, and vinyl swatches in person.
          </p>
        </div>
        <div className="inner-cta-row">
          <Link className="button button-dark" to="/contact">
            Start a project <ArrowUpRight size={15} />
          </Link>
          <a className="underlined-link" href={contact.directions} target="_blank" rel="noreferrer">
            Get workshop directions <ArrowUpRight size={15} />
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}
