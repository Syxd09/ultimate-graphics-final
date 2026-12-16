import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { services as defaultServices } from "@/data/site-data";
import { useCmsData } from "@/lib/cms-context";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "What We Do | Ultimate Graphics — Signage & Printing Bengaluru" },
      {
        name: "description",
        content:
          "Explore 8 specialized signage, LED display, vehicle branding, flex/vinyl printing, CNC/laser-cut and outdoor advertising services.",
      },
      { property: "og:url", content: "https://ultimate-graphics.netlify.app/services" },
    ],
    links: [{ rel: "canonical", href: "https://ultimate-graphics.netlify.app/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const { services } = useCmsData();
  return (
    <SiteLayout>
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
            to <em>interior finish.</em>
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
