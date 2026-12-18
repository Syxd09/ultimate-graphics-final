import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { useCmsData } from "@/lib/cms-context";
import { buildBreadcrumbSchema, buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/process")({
  head: () =>
    buildPageHead({
      title: "How We Work | Ultimate Graphics — Bengaluru",
      description:
        "Our 4-stage signage and branding workflow: Discover, Design, Produce, and Install — from brief and site measurement to fabrication and installation in Bengaluru.",
      path: "/process",
      keywords:
        "signage installation process Bengaluru, site survey signage, custom sign fabrication workflow, LED sign installation JP Nagar",
    }),
  component: ProcessPage,
});

function ProcessPage() {
  const { processSteps } = useCmsData();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "How We Work", path: "/process" },
  ]);
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How Ultimate Graphics Designs, Fabricates, and Installs Custom Signage",
    description:
      "Our 4-step signage and branding workflow in Bengaluru: Discover, Design, Produce, and Install.",
    step: processSteps.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.title,
      text: s.detail || s.copy,
    })),
  };

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, howToSchema]) }}
      />
      <PageHero
        kickerLeft="05 / HOW WE WORK"
        kickerRight="FROM BRIEF TO BUILT"
        title={
          <>
            A CLEAR PROCESS.
            <br />
            <span className="gradient-text">A BETTER RESULT.</span>
          </>
        }
        lead="We keep each stage practical and collaborative, so you always know what happens next, what we need from you, and what the finished work will deliver."
      />

      <section className="process-section">
        <div className="section-kicker">
          <span>04 STAGES</span>
          <span>PREDICTABLE DELIVERY</span>
        </div>

        <div className="process-detail-list">
          {processSteps.map((step) => (
            <article className="process-detail-row" key={step.n}>
              <div className="process-detail-left">
                <span className="process-number">{step.n}</span>
                <span className="process-rule" />
                <h2>{step.title}</h2>
                <p>{step.copy}</p>
              </div>

              <div className="process-detail-right">
                <p className="process-detail-copy">{step.detail}</p>
                <div className="process-io-grid">
                  <div>
                    <span>WHAT WE NEED</span>
                    <p>{step.clientInput}</p>
                  </div>
                  <div>
                    <span>WHAT YOU GET</span>
                    <p>{step.output}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="inner-cta-row">
          <Link className="button button-dark" to="/contact">
            Start stage 01 — Discover <ArrowUpRight size={15} />
          </Link>
          <Link className="underlined-link" to="/work">
            View selected work <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
