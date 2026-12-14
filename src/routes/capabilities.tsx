import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { capabilities as defaultCapabilities } from "@/data/site-data";
import { useCmsData } from "@/lib/cms-context";

export const Route = createFileRoute("/capabilities")({
  head: () => ({
    meta: [
      { title: "Our Capabilities | Ultimate Graphics — Bengaluru" },
      {
        name: "description",
        content:
          "In-house print & graphics, CNC & laser fabrication, LED illumination engineering, and on-site installation across Bengaluru.",
      },
      { property: "og:url", content: "https://ultimate-graphics.netlify.app/capabilities" },
    ],
    links: [{ rel: "canonical", href: "https://ultimate-graphics.netlify.app/capabilities" }],
  }),
  component: CapabilitiesPage,
});

const materialMatrix = [
  { name: "Cast & Extruded Acrylic", use: "Channel letters, backlit fascias, laser-cut logos" },
  { name: "ACP (Aluminum Composite)", use: "Weatherproof exterior cladding, structural backing" },
  { name: "Brushed Steel & Brass", use: "Architectural plaques, corporate receptions, 3D letters" },
  { name: "Cast & Calendered Vinyl", use: "Vehicle wraps, glass frosting, wall graphics" },
  { name: "Star & Backlit Flex", use: "High-impact hoardings, shop boards, event banners" },
  { name: "IP65 / IP67 LED Modules", use: "Uniform low-power illumination built for outdoors" },
];

function CapabilitiesPage() {
  const { capabilities } = useCmsData();
  return (
    <SiteLayout>
      <PageHero
        kickerLeft="04 / OUR CAPABILITIES"
        kickerRight="THE WORK BEHIND THE RESULT"
        title={
          <>
            FROM RAW MATERIAL
            <br />
            TO <span className="gradient-text">REAL-WORLD IMPACT.</span>
          </>
        }
        lead="Good signage depends on more than a good idea. It takes calibrated machinery, honest materials, careful fabrication and a finish built for real environments."
      />

      <section className="intro-section">
        <div className="section-kicker">
          <span>CORE PILLARS</span>
          <span>IN-HOUSE PRODUCTION</span>
        </div>

        <div className="capabilities-detail-grid">
          {capabilities.map((cap) => {
            const def = defaultCapabilities.find((c) => c.n === cap.n);
            const Icon = def?.icon ?? ArrowUpRight;
            const imgSrc = cap.image || def?.image || "";
            const imgAlt = cap.imageAlt || def?.imageAlt || cap.title;
            return (
              <article className="capability-detail-card" key={cap.n}>
                <div className="service-card-media">
                  <img src={imgSrc} alt={imgAlt} loading="lazy" />
                  <span className="service-card-num">{cap.n}</span>
                  <div className="service-card-icon">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                </div>
                <div className="service-detail-body">
                  <h3>{cap.title}</h3>
                  <p>{cap.longDesc}</p>
                  <ul className="capability-spec-list">
                    {cap.specs.map((spec) => (
                      <li key={spec}>{spec}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="work-section">
        <div className="work-head">
          <div>
            <div className="section-kicker light">
              <span>SUBSTRATES &amp; FINISHES</span>
              <span>MATERIALS WE WORK WITH</span>
            </div>
            <h2>
              Engineered for
              <br />
              <em>longevity.</em>
            </h2>
          </div>
          <p>
            Every material is selected around viewing distance, exposure to sun and rain, and the
            architectural character of your space.
          </p>
        </div>

        <div className="materials-grid">
          {materialMatrix.map((mat, i) => (
            <div className="material-card" key={mat.name}>
              <span>0{i + 1}</span>
              <h3>{mat.name}</h3>
              <p>{mat.use}</p>
            </div>
          ))}
        </div>

        <div className="inner-cta-row dark-cta">
          <Link className="button button-light" to="/process">
            See how we work <ArrowUpRight size={15} />
          </Link>
          <Link className="text-link" to="/contact">
            Discuss your requirements <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
