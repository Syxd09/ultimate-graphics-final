import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { contactInfo, services } from "@/data/site-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "What We Do | Ultimate Graphics — Signage & Printing Bengaluru" },
      {
        name: "description",
        content:
          "Explore 8 specialized signage, LED display, vehicle branding, flex/vinyl printing, CNC/laser-cut and outdoor advertising services.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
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
            const Icon = service.icon;
            return (
              <article className="service-detail-card" key={service.n}>
                <div className="service-detail-top">
                  <span className="service-num">{service.n}</span>
                  <div className="service-icon">
                    <Icon size={21} strokeWidth={1.45} />
                  </div>
                </div>

                <h3>{service.title}</h3>
                <p className="service-detail-lead">{service.longDesc}</p>

                <div className="service-deliverables">
                  <span>WHAT WE PRODUCE</span>
                  <ul>
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="service-tags">
                  {service.applications.map((app) => (
                    <span key={app}>{app}</span>
                  ))}
                </div>

                <div className="service-detail-footer">
                  <Link className="underlined-link" to="/contact">
                    Enquire about this service <ArrowUpRight size={14} />
                  </Link>
                  <a
                    href={`tel:${contactInfo.phone}`}
                    className="service-link"
                    aria-label={`Call about ${service.title}`}
                  >
                    <ArrowUpRight size={17} />
                  </a>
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
