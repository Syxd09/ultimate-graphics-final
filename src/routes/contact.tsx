import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Clock, Copy, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { EnquiryForm, PageHero, SiteLayout } from "@/components/SiteLayout";
import { SocialLinks } from "@/components/SocialLinks";
import { useCmsData } from "@/lib/cms-context";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageHead, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    buildPageHead({
      title: "Let's Talk | Ultimate Graphics — JP Nagar 9th Phase, Bengaluru",
      description:
        "Start a signage, printing, vehicle branding, ACP cladding, or metal fabrication project with Ultimate Graphics in Bengaluru. Call 080500 96486 or email ultimategraphics93@gmail.com.",
      path: "/contact",
      keywords:
        "contact Ultimate Graphics Bengaluru, signage quote JP Nagar, LED board price Bengaluru, vehicle branding quote, ACP cladding contractor Bengaluru",
    }),
  component: ContactPage,
});

const quoteChecklist = [
  {
    n: "01",
    title: "Site or vehicle photo",
    copy: "A quick phone photo of the storefront, wall, glass partition, or vehicle helps us judge mounting access and proportions immediately.",
  },
  {
    n: "02",
    title: "Approximate dimensions",
    copy: "Even rough width and height in feet or inches lets us estimate sheet usage, framing, and LED module count accurately.",
  },
  {
    n: "03",
    title: "Lit or non-lit preference",
    copy: "Let us know if you need front-lit, halo-lit, neon, or non-illuminated signage so we can recommend the right materials.",
  },
];

function ContactPage() {
  const { contact, services } = useCmsData();
  const contactEmail = contact.email || "ultimategraphics93@gmail.com";
  const [selectedService, setSelectedService] = useState(services[0]?.title ?? "");
  const [copied, setCopied] = useState<"address" | "phone" | "email" | null>(null);

  const copyText = async (text: string, kind: "address" | "phone" | "email") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Ultimate Graphics — Bengaluru",
    url: `${SITE_URL}/contact`,
    mainEntity: { "@id": `${SITE_URL}/#localbusiness` },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);
  const faqSchema = buildFaqSchema(
    quoteChecklist.map((item) => ({
      question: `What should I share about ${item.title.toLowerCase()} for a signage quote?`,
      answer: item.copy,
    })),
  );

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([contactPageSchema, breadcrumbSchema, faqSchema]),
        }}
      />
      <PageHero
        kickerLeft="06 / LET'S TALK"
        kickerRight="HAVE A PROJECT IN MIND?"
        title={
          <>
            LET&apos;S MAKE SOMETHING
            <br />
            <span className="gradient-text">IMPOSSIBLE TO IGNORE.</span>
          </>
        }
        lead="Tell us what you are planning. Share your site location, approximate dimensions, or timeline and we will help you work out the right signage, print, or fabrication solution."
      />

      <section className="contact-section contact-page-section">
        <div className="contact-quick-grid">
          <a className="contact-quick-card" href={`tel:${contact.phone}`}>
            <div className="contact-quick-top">
              <span>01 / DIRECT CALL</span>
              <Phone size={16} />
            </div>
            <strong>{contact.phoneDisplay}</strong>
            <p>Workshop desk · Mon – Sat, 9:30 AM – 7:30 PM</p>
          </a>

          <a
            className="contact-quick-card"
            href={`https://wa.me/${contact.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
          >
            <div className="contact-quick-top">
              <span>02 / WHATSAPP</span>
              <MessageCircle size={16} />
            </div>
            <strong>Message on WhatsApp</strong>
            <p>Share site photos, rough sizes, or logo files.</p>
          </a>

          <div className="contact-quick-card">
            <div className="contact-quick-top">
              <span>03 / WORKSHOP</span>
              <Clock size={16} />
            </div>
            <strong>JP Nagar 9th Phase</strong>
            <p>Site visits &amp; installations across Bengaluru.</p>
          </div>

          <a className="contact-quick-card" href={`mailto:${contactEmail}`}>
            <div className="contact-quick-top">
              <span>04 / EMAIL</span>
              <Mail size={16} />
            </div>
            <strong>{contactEmail}</strong>
            <p>Send artwork files, specs, or RFQ documents.</p>
          </a>
        </div>

        <div className="contact-layout contact-page-layout">
          <div className="contact-form-column">
            <div className="contact-service-picker">
              <span>SELECT A SERVICE TO PRE-FILL</span>
              <div className="contact-service-pills">
                {services.map((service) => (
                  <button
                    key={service.n}
                    type="button"
                    className={
                      selectedService === service.title ? "filter-pill is-active" : "filter-pill"
                    }
                    onClick={() => setSelectedService(service.title)}
                  >
                    {service.title}
                  </button>
                ))}
              </div>
            </div>

            <EnquiryForm key={selectedService} defaultService={selectedService} />
          </div>

          <div className="contact-details">
            <div className="contact-detail">
              <span>VISIT OUR WORKSHOP</span>
              <p>{contact.address}</p>
              <div className="contact-detail-actions">
                <a
                  className="directions-link"
                  href={contact.directions}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get directions <ArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  className="copy-address-btn"
                  onClick={() => copyText(contact.address, "address")}
                >
                  {copied === "address" ? (
                    <>
                      <Check size={13} /> Address copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} /> Copy address
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="contact-detail">
              <span>DIRECT LINE &amp; COVERAGE</span>
              <p>
                {contact.shortLocation}
                <br />
                <MapPin size={13} style={{ display: "inline", marginRight: 6 }} />
                {contact.coordinates}
              </p>
              <div className="contact-detail-actions">
                <a className="directions-link" href={`tel:${contact.phone}`}>
                  Call {contact.phoneDisplay} <ArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  className="copy-address-btn"
                  onClick={() => copyText(contact.phoneDisplay, "phone")}
                >
                  {copied === "phone" ? (
                    <>
                      <Check size={13} /> Number copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} /> Copy number
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="contact-detail">
              <span>EMAIL US</span>
              <p>{contactEmail}</p>
              <div className="contact-detail-actions">
                <a className="directions-link" href={`mailto:${contactEmail}`}>
                  Send email <ArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  className="copy-address-btn"
                  onClick={() => copyText(contactEmail, "email")}
                >
                  {copied === "email" ? (
                    <>
                      <Check size={13} /> Email copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} /> Copy email
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="contact-map-frame">
              <iframe
                title="Ultimate Graphics Bengaluru Location"
                src="https://www.google.com/maps?q=JP%20Nagar%209th%20Phase%2C%20Bengaluru%2C%20Karnataka%20560108&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <SocialLinks variant="contact" />
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="section-kicker">
          <span>FASTER ESTIMATES</span>
          <span>WHAT HELPS US QUOTE QUICKLY</span>
        </div>
        <div className="process-head">
          <h2>
            Three details.
            <br />
            <span className="gradient-text">Accurate quote.</span>
          </h2>
          <p>
            You don&apos;t need finished artwork to start the conversation—just share these basics
            and we&apos;ll guide the rest.
          </p>
        </div>

        <div className="contact-checklist-grid">
          {quoteChecklist.map((item) => (
            <article className="process-step" key={item.n}>
              <span className="process-number">{item.n}</span>
              <span className="process-rule" />
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
