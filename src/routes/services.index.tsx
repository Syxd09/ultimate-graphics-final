import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { services as defaultServices } from "@/data/site-data";
import { useCmsData } from "@/lib/cms-context";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageHead, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () =>
    buildPageHead({
      title: "LED Signage, Neon & RGB Backlit LED Boards, ACP Cladding | Ultimate Graphics",
      description:
        "In-house LED signage & branding in Bengaluru: neon LED signs, RGB & backlit LED boards, 3D channel letters, ACP cladding, metal fabrication, vehicle wraps, flex/vinyl printing & CNC laser cutting.",
      path: "/services",
      keywords:
        "LED signage Bengaluru, LED sign boards, neon LED signs, RGB LED boards, backlit LED boards, halo lit channel letters, ACP cladding Bengaluru, ACP cladding elevation, steel letter creation, stainless steel letters, metal sign fabrication, vehicle wraps, flex printing, vinyl printing, eco-solvent printing, solvent printing, CNC laser signage",
    }),
  component: ServicesPage,
});

function ServicesPage() {
  const { services } = useCmsData();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Signage, Printing & Fabrication Services in Bengaluru",
    url: `${SITE_URL}/services`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: services.map((s, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: s.title,
        url: `${SITE_URL}/services/${s.slug}`,
      })),
    },
  };
  const faqSchema = buildFaqSchema([
    {
      question: "What types of LED sign boards does Ultimate Graphics build in Bengaluru?",
      answer:
        "We manufacture front-lit 3D acrylic channel letters, halo-lit stainless steel letters, flex-face lightboxes, and LED neon flex signs with IP67 waterproof LED modules.",
    },
    {
      question: "Does Ultimate Graphics provide on-site installation across Bengaluru?",
      answer:
        "Yes. From our JP Nagar 9th Phase workshop, our rigging and electrical team handles site surveys, mounting, ACP cladding, and sign installation across all Bengaluru commercial hubs.",
    },
  ]);

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, collectionSchema, faqSchema]),
        }}
      />
      <PageHero
        kickerLeft="03 / WHAT WE DO"
        kickerRight="IDEA TO INSTALLATION"
        title={
          <>
            ONE PARTNER.
            <br />
            <span className="gradient-text">MANY WAYS TO STAND OUT.</span>
          </>
        }
        lead="Whether you need a single illuminated storefront sign or a complete fleet and interior branding rollout, we bring print, graphics and fabrication together."
      />

      <section className="services-section">
        <div className="section-kicker">
          <span>08 SERVICE CATEGORIES</span>
          <span>TAILORED TO YOUR SPACE</span>
        </div>

        <div className="services-detail-grid">
          {services.map((service) => {
            const Icon = defaultServices.find((s) => s.n === service.n)?.icon ?? ArrowUpRight;
            return (
              <article className="service-detail-card" key={service.n}>
                <Link
                  to="/services/$slug"
                  params={{ slug: service.slug }}
                  className="service-card-media"
                  aria-label={`Explore ${service.title}`}
                >
                  <img src={service.image} alt={service.imageAlt} loading="lazy" />
                  <span className="service-card-num">{service.n}</span>
                  <div className="service-card-icon">
                    <Icon size={18} strokeWidth={1.5} />
                  </div>
                </Link>

                <div className="service-detail-body">
                  <h3>
                    <Link to="/services/$slug" params={{ slug: service.slug }}>
                      {service.title}
                    </Link>
                  </h3>
                  <p className="service-detail-lead">{service.desc}</p>

                  <div className="service-tags">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  <div className="service-detail-footer">
                    <Link
                      className="underlined-link"
                      to="/services/$slug"
                      params={{ slug: service.slug }}
                    >
                      Explore {service.title} <ArrowUpRight size={14} />
                    </Link>
                    <Link
                      to="/services/$slug"
                      params={{ slug: service.slug }}
                      className="service-link"
                      aria-label={`Full details for ${service.title}`}
                    >
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="capabilities-section">
        <div className="capabilities-copy">
          <div className="section-kicker light">
            <span>NEED A CUSTOM COMBINATION?</span>
            <span>MULTI-DISCIPLINE EXECUTION</span>
          </div>
          <h2>
            From facade
            <br />
            to <span className="gradient-text">interior finish.</span>
          </h2>
          <p>
            Most businesses combine multiple services—an illuminated main board, frosted glass
            vinyls inside, and branded delivery vehicles outside.
          </p>
          <Link className="button button-outline" to="/capabilities">
            See our capabilities <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="capability-stack">
          <div className="capability-item">
            <span>01</span>
            <div>
              <h3>Site measurement</h3>
              <p>Accurate on-site sizing before design or fabrication begins.</p>
            </div>
            <ArrowUpRight size={18} />
          </div>
          <div className="capability-item">
            <span>02</span>
            <div>
              <h3>Material guidance</h3>
              <p>Honest recommendations on acrylic, ACP, vinyl, and LED grades.</p>
            </div>
            <ArrowUpRight size={18} />
          </div>
          <div className="capability-item">
            <span>03</span>
            <div>
              <h3>Clean installation</h3>
              <p>Coordinated delivery and fitting across Bengaluru.</p>
            </div>
            <ArrowUpRight size={18} />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
