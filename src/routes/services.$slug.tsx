import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import { EnquiryForm, SiteLayout } from "@/components/SiteLayout";
import { getServiceSeoDetails } from "@/data/service-seo-data";
import { services as defaultServices } from "@/data/site-data";
import { getPublicCmsFn } from "@/lib/admin-fns";
import { useCmsData } from "@/lib/cms-context";

export const Route = createFileRoute("/services/$slug")({
  loader: async ({ params }) => {
    try {
      const cms = await getPublicCmsFn();
      const found = cms.services.find((s) => s.slug === params.slug);
      if (found) return found;
    } catch {
      // fallback to static default services
    }
    const fallback = defaultServices.find((s) => s.slug === params.slug);
    if (!fallback) throw notFound();
    return {
      n: fallback.n,
      slug: fallback.slug,
      title: fallback.title,
      desc: fallback.desc,
      longDesc: fallback.longDesc,
      image: fallback.image,
      imageAlt: fallback.imageAlt,
      items: fallback.items,
      deliverables: fallback.deliverables,
      applications: fallback.applications,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Service | Ultimate Graphics" }] };
    const seo = getServiceSeoDetails(loaderData);
    const url = `https://ultimate-graphics.netlify.app/services/${loaderData.slug}`;
    return {
      meta: [
        { title: seo.seoTitle },
        { name: "description", content: seo.seoDescription },
        { name: "keywords", content: seo.keywords },
        { property: "og:type", content: "website" },
        { property: "og:title", content: seo.seoTitle },
        { property: "og:description", content: seo.seoDescription },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const service = Route.useLoaderData();
  const { services, contact } = useCmsData();
  const seo = getServiceSeoDetails(service);
  const Icon = defaultServices.find((s) => s.n === service.n)?.icon ?? ArrowUpRight;
  const relatedServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const pageUrl = `https://ultimate-graphics.netlify.app/services/${service.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: seo.seoDescription,
    serviceType: service.title,
    url: pageUrl,
    areaServed: {
      "@type": "City",
      name: "Bengaluru",
    },
    provider: {
      "@type": "LocalBusiness",
      name: "Ultimate Graphics",
      telephone: contact.phoneDisplay,
      address: {
        "@type": "PostalAddress",
        streetAddress: contact.address,
        addressLocality: "Bengaluru",
        addressRegion: "KA",
        postalCode: "560108",
        addressCountry: "IN",
      },
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: seo.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://ultimate-graphics.netlify.app/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "What We Do",
        item: "https://ultimate-graphics.netlify.app/services",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: pageUrl,
      },
    ],
  };

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([serviceSchema, faqSchema, breadcrumbSchema]),
        }}
      />

      <section className="inner-hero">
        <div className="inner-hero-grain" aria-hidden="true" />
        <div className="inner-hero-inner">
          <div className="section-kicker light">
            <span>SERVICE {service.n} / BENGALURU</span>
            <span>{seo.heroTag}</span>
          </div>
          <h1>{service.title}</h1>
          <div className="inner-hero-bottom">
            <p>{service.longDesc || service.desc}</p>
            <div className="hero-actions">
              <Link className="text-link" to="/services">
                <ArrowLeft size={14} /> All services
              </Link>
              <a className="button button-light" href="#service-enquiry">
                Request quote <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="intro-section">
        <div className="service-seo-facts">
          <div className="service-seo-fact">
            <span>TYPICAL TURNAROUND</span>
            <strong>{seo.turnaround}</strong>
          </div>
          <div className="service-seo-fact">
            <span>BUILD &amp; DURABILITY</span>
            <strong>{seo.durability}</strong>
          </div>
          <div className="service-seo-fact">
            <span>IDEAL FOR</span>
            <strong>{seo.idealFor}</strong>
          </div>
        </div>

        <div className="service-seo-grid">
          <div className="service-seo-main">
            <div className="service-seo-cover">
              <img src={service.image} alt={service.imageAlt} />
              <div className="service-seo-cover-badge">
                <Icon size={18} strokeWidth={1.6} />
                <span>{service.n}</span>
              </div>
            </div>

            <div className="service-seo-sections">
              {seo.overviewSections.map((sec) => (
                <article className="service-seo-article" key={sec.heading}>
                  <h2>{sec.heading}</h2>
                  <p>{sec.body}</p>
                </article>
              ))}
            </div>

            <div className="service-seo-specs">
              <div className="section-kicker dark">
                <span>TECHNICAL SPECIFICATIONS</span>
                <span>JP NAGAR WORKSHOP</span>
              </div>
              <div className="service-specs-table">
                {seo.specs.map((spec) => (
                  <div className="service-spec-row" key={spec.label}>
                    <span>{spec.label}</span>
                    <strong>{spec.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="service-seo-aside">
            <div className="service-aside-box">
              <span>WHAT WE DELIVER</span>
              <ul className="service-aside-list">
                {service.deliverables.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={14} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="service-aside-box">
              <span>COMMON APPLICATIONS</span>
              <div className="service-tags">
                {service.applications.map((app) => (
                  <span key={app}>{app}</span>
                ))}
              </div>
            </div>

            <div className="service-aside-box">
              <span>DIRECT WORKSHOP DESK</span>
              <p>
                Need an urgent site survey or rough estimate for {service.title.toLowerCase()} in
                Bengaluru?
              </p>
              <a className="button button-dark" href={`tel:${contact.phone}`}>
                Call {contact.phoneDisplay} <Phone size={14} />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="services-section">
        <div className="section-kicker">
          <span>FREQUENTLY ASKED QUESTIONS</span>
          <span>{service.title.toUpperCase()}</span>
        </div>

        <div className="service-faq-grid">
          {seo.faqs.map((faq, idx) => (
            <article className="service-faq-card" key={faq.q}>
              <span className="service-faq-num">{String(idx + 1).padStart(2, "0")}</span>
              <h3>{faq.q}</h3>
              <p>{faq.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="capabilities-section">
        <div className="capabilities-copy">
          <div className="section-kicker light">
            <span>EXPLORE MORE SERVICES</span>
            <span>COMPLETE BRANDING</span>
          </div>
          <h2>
            Pair with other
            <br />
            <em>in-house services.</em>
          </h2>
          <p>
            Combine {service.title.toLowerCase()} with our other print, fabrication, and
            installation disciplines for one cohesive rollout.
          </p>
          <Link className="button button-outline" to="/services">
            View all 08 services <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="capability-stack">
          {relatedServices.map((rel) => (
            <Link
              className="capability-item"
              key={rel.slug}
              to="/services/$slug"
              params={{ slug: rel.slug }}
            >
              <span>{rel.n}</span>
              <div>
                <h3>{rel.title}</h3>
                <p>{rel.desc}</p>
              </div>
              <ArrowUpRight size={18} />
            </Link>
          ))}
        </div>
      </section>

      <section className="contact-section" id="service-enquiry">
        <div className="contact-layout">
          <div>
            <div className="section-kicker">
              <span>START YOUR PROJECT</span>
              <span>{service.title.toUpperCase()}</span>
            </div>
            <h2>
              REQUEST A
              <br />
              <span className="gradient-text">CUSTOM QUOTE.</span>
            </h2>
            <p>
              Share your dimensions, site location in Bengaluru, or timeline and our workshop team
              will respond with material options and pricing.
            </p>
          </div>
          <div className="contact-details">
            <EnquiryForm defaultService={service.title} />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
