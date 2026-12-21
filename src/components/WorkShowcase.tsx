import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Film, Images } from "lucide-react";
import { useEffect, useState } from "react";
import { ProjectCardMedia } from "@/components/ProjectCardMedia";
import { ProjectLightbox } from "@/components/ProjectLightbox";
import { getProjectMedia } from "@/lib/project-media";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import type { CmsProjectItem } from "@/data/cms-types";
import { useCmsData } from "@/lib/cms-context";

interface WorkShowcaseProps {
  initialProjectId?: string;
}

export function WorkShowcase({ initialProjectId }: WorkShowcaseProps) {
  const { projects } = useCmsData();
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<CmsProjectItem | null>(() => {
    if (!initialProjectId) return null;
    return projects.find((p) => p.id === initialProjectId) ?? null;
  });

  useEffect(() => {
    if (initialProjectId) {
      const match = projects.find((p) => p.id === initialProjectId);
      if (match) {
        setActiveProject(match);
        return;
      }
    }
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const projectId = params.get("project");
    if (projectId) {
      const match = projects.find((p) => p.id === projectId);
      if (match) setActiveProject(match);
    }
  }, [projects, initialProjectId]);

  const openProject = (project: CmsProjectItem) => {
    setActiveProject(project);
    if (typeof window !== "undefined") {
      window.history.replaceState({}, "", `/work/${encodeURIComponent(project.id)}`);
    }
  };

  const closeProject = () => {
    setActiveProject(null);
    if (typeof window !== "undefined") {
      window.history.replaceState({}, "", "/work");
    }
  };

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
          {filteredProjects.map((project, index) => {
            const media = getProjectMedia(project);
            const photoCount = media.filter((m) => m.type === "image").length;
            const videoCount = media.filter((m) => m.type === "video").length;
            return (
              <div
                className="project-card work-detail-card is-interactive"
                key={project.id}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === project.id ? null : prev))}
                onClick={() => openProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openProject(project);
                  }
                }}
              >
                <div className="project-image">
                  <ProjectCardMedia project={project} isHovered={hoveredId === project.id} />
                  <span className="project-index">0{index + 1}</span>
                  <div className="project-media-badges">
                    <span>
                      <Images size={11} /> {photoCount} {photoCount === 1 ? "PHOTO" : "PHOTOS"}
                    </span>
                    {videoCount > 0 ? (
                      <span>
                        <Film size={11} /> {videoCount} {videoCount === 1 ? "VIDEO" : "VIDEOS"}
                      </span>
                    ) : null}
                  </div>
                  <span className="project-open" aria-label={`View ${project.title}`}>
                    <ArrowUpRight size={19} />
                  </span>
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
              </div>
            );
          })}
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
            <span className="gradient-text">your next sign?</span>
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

      <ProjectLightbox project={activeProject} onClose={closeProject} />
    </SiteLayout>
  );
}
