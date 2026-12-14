import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { useCmsData } from "@/lib/cms-context";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Selected Work | Ultimate Graphics — Bengaluru" },
      {
        name: "description",
        content:
          "Explore visual directions across vehicle branding, dimensional signage, and illuminated LED displays by Ultimate Graphics.",
      },
      { property: "og:url", content: "https://ultimate-graphics.netlify.app/work" },
    ],
    links: [{ rel: "canonical", href: "https://ultimate-graphics.netlify.app/work" }],
  }),
  component: WorkPage,
});

function WorkPage() {
  const { projects } = useCmsData();
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <SiteLayout>
      <PageHero
        kickerLeft="02 / SELECTED WORK"
        kickerRight="VISUAL DIRECTIONS"
        title={
          <>
            MADE TO BE
            <br />
            <span className="gradient-text">NOTICED.</span>
          </>
        }
        lead="Every project has its own context, material, and purpose—from commercial fleet wraps and architectural 3D lettering to illuminated night signage built in our Bengaluru workshop."
      />

      <section className="work-section">
        <div className="work-filter-bar" role="tablist" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={activeCategory === category ? "filter-pill is-active" : "filter-pill"}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="work-showcase-grid">
          {filteredProjects.map((project, index) => (
            <article className="project-card work-detail-card" key={project.id}>
              <div className="project-image">
                <img src={project.image} alt={project.alt} loading="lazy" />
                <span className="project-index">0{index + 1}</span>
                <Link
                  to="/contact"
                  className="project-open"
                  aria-label={`Enquire about ${project.title}`}
                >
                  <ArrowUpRight size={19} />
                </Link>
              </div>

              <div className="work-detail-body">
                <div className="project-meta">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.category}</p>
                  </div>
                  <span>{project.year}</span>
                </div>
                <p className="work-summary">{project.summary}</p>
                <div className="work-specs">
                  <div>
                    <span>MATERIALS</span>
                    <strong>{project.materials}</strong>
                  </div>
                  <div>
                    <span>SCOPE</span>
                    <strong>{project.scope}</strong>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="intro-section">
        <div className="section-kicker">
          <span>NEXT STEP</span>
          <span>HAVE A SIMILAR BRIEF?</span>
        </div>
        <div className="services-head">
          <h2>
            Ready to build
            <br />
            <em>your next sign?</em>
          </h2>
          <p>
            Share your dimensions, site photo, or reference direction and we will recommend the
            right materials and finish.
          </p>
        </div>
        <div className="inner-cta-row">
          <Link className="button button-dark" to="/contact">
            Start a project <ArrowUpRight size={15} />
          </Link>
          <Link className="underlined-link" to="/services">
            Browse all services <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
