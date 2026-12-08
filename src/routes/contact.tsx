import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useState } from "react";
import { EnquiryForm, PageHero, SiteLayout } from "@/components/SiteLayout";
import { contactInfo, services } from "@/data/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Let's Talk | Ultimate Graphics — JP Nagar 9th Phase, Bengaluru" },
      {
        name: "description",
        content:
          "Start a signage, printing, vehicle branding, or fabrication project with Ultimate Graphics in Bengaluru. Call 080500 93019 or enquire on WhatsApp.",
      },
    ],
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
  const [selectedService, setSelectedService] = useState(services[0]?.title ?? "");
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <SiteLayout>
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
          <a className="contact-quick-card" href={`tel:${contactInfo.phone}`}>
            <div className="contact-quick-top">
              <span>01 / DIRECT CALL</span>
              <Phone size={18} />
            </div>
            <strong>{contactInfo.phoneDisplay}</strong>
            <p>Speak directly with our workshop team for quick guidance.</p>
          </a>

          <a
            className="contact-quick-card"
            href={`https://wa.me/${contactInfo.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
          >
            <div className="contact-quick-top">
              <span>02 / WHATSAPP</span>
              <MessageCircle size={18} />
            </div>
            <strong>Instant Project Chat</strong>
            <p>Send site photos, logos, or rough sizes on WhatsApp.</p>
          </a>

          <div className="contact-quick-card">
            <div className="contact-quick-top">
              <span>03 / STUDIO HOURS</span>
              <Clock size={18} />
            </div>
            <strong>Mon – Sat · 9:30 AM – 7:30 PM</strong>
            <p>Site measurements &amp; installations scheduled across Bengaluru.</p>
          </div>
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
                      selectedService === service.title
                        ? "filter-pill is-active"
                        : "filter-pill"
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
              <p>{contactInfo.address}</p>
              <div className="contact-detail-actions">
                <a
                  className="directions-link"
                  href={contactInfo.directions}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get directions <ArrowUpRight size={15} />
                </a>
                <button type="button" className="copy-address-btn" onClick={copyAddress}>
                  {copied ? (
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
              <span>SERVICE COVERAGE &amp; COORDINATES</span>
              <p>
                JP Nagar 9th Phase &amp; across Bengaluru, Karnataka
                <br />
                <MapPin size={13} style={{ display: "inline", marginRight: 6 }} />
                {contactInfo.coordinates}
              </p>
            </div>

            <div className="contact-map-frame">
              <iframe
                title="Ultimate Graphics Bengaluru Location"
                src="https://www.google.com/maps?q=JP%20Nagar%209th%20Phase%2C%20Bengaluru%2C%20Karnataka%20560108&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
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
            <em>Accurate quote.</em>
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
