import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import ugIcon from "@/assets/ug-icon.png";
import ugWordmark from "@/assets/ug-wordmark.webp";
import { InnerHeroGif } from "@/components/InnerHeroGif";
import { ProjectCardMedia } from "@/components/ProjectCardMedia";
import { ProjectLightbox } from "@/components/ProjectLightbox";
import { getProjectMedia } from "@/lib/project-media";
import { EnquiryForm, SiteLayout } from "@/components/SiteLayout";
import { SocialLinks } from "@/components/SocialLinks";
import type { CmsProjectItem } from "@/data/cms-types";
import { capabilities as defaultCapabilities, services as defaultServices } from "@/data/site-data";
import { useCmsData } from "@/lib/cms-context";
import { buildFaqSchema, buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      title: "Ultimate Graphics Bengaluru | LED Signage, Neon, RGB & Backlit LED Boards",
      description:
        "Custom LED signage, neon LED signs, RGB & backlit LED boards, 3D channel letters, ACP cladding, metal fabrication & vehicle branding in JP Nagar, Bengaluru. Call 080500 96486.",
      path: "/",
      keywords:
        "LED signage Bengaluru, LED sign boards Bengaluru, neon LED signs Bengaluru, RGB LED boards, backlit LED sign board, halo lit LED letters, front lit LED signage, glow sign board, 3D channel letters, ACP cladding Bengaluru, ACP sign board, steel letter creation, stainless steel 3D letters, metal fabrication signage, vehicle branding Bengaluru, flex printing, vinyl printing, eco-solvent printing, solvent printing, frosted glass film, CNC routing, laser cut letters, JP Nagar",
    }),
  component: HomePage,
});

function HomePage() {
  const cms = useCmsData();
  const { hero, about, contact, projects, services, capabilities, processSteps } = cms;
  const [localTime, setLocalTime] = useState("");
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<CmsProjectItem | null>(null);
  const [videoSrc, setVideoSrc] = useState<string | undefined>(undefined);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const conn = (
      navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
    ).connection;
    if (conn?.saveData || conn?.effectiveType === "slow-2g" || conn?.effectiveType === "2g") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      setVideoSrc("/assets/ug-background-video.mp4");
      window.requestAnimationFrame(() => {
        void videoRef.current?.play().catch(() => {});
      });
    }, 2400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setLocalTime(
        now.toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
          month: "short",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }),
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const homeFaqSchema = buildFaqSchema([
    {
      question:
        "What signage and fabrication services does Ultimate Graphics provide in Bengaluru?",
      answer:
        "Ultimate Graphics provides LED sign boards, 3D acrylic and stainless steel channel letters, ACP cladding, custom metal fabrication, CNC routing, laser cutting, vehicle branding and fleet wraps, flex printing, vinyl printing, decals, and outdoor billboard hoardings.",
    },
    {
      question: "Where is Ultimate Graphics located and which areas do you serve?",
      answer:
        "Our workshop is in Shop No. 1, Avalahalli Anjanapura Post, JP Nagar 9th Phase, Bengaluru 560108. We serve businesses across Bengaluru and Karnataka including Jayanagar, Koramangala, Indiranagar, HSR Layout, Electronic City, Whitefield, and Peenya.",
    },
    {
      question: "How do I get a signage quote or book a site measurement?",
      answer:
        "Call or WhatsApp +91 80500 96486, email ultimategraphics93@gmail.com, or submit the enquiry form with your site photo, approximate width/height, and lit or non-lit preference.",
    },
  ]);

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <section className="hero hero-studio" aria-labelledby="hero-title">
        {videoSrc && (
          <video
            ref={videoRef}
            className="hero-video"
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          >
            <track
              kind="captions"
              src="/assets/hero-captions.vtt"
              srcLang="en"
              label="Background workshop visuals"
            />
          </video>
        )}
        <div className="hero-overlay" />
        <div className="hero-grain" />

        <div className="hero-frame">
          <span className="frame-line top" aria-hidden="true" />
          <span className="frame-line bottom" aria-hidden="true" />
          <span className="frame-line left" aria-hidden="true" />
          <span className="frame-line right" aria-hidden="true" />
          <div className="hero-frame-blur" aria-hidden="true" />
          <span className="hero-frame-noise" aria-hidden="true" />
          <span className="hero-corner tl" aria-hidden="true" />
          <span className="hero-corner tr" aria-hidden="true" />
          <span className="hero-corner bl" aria-hidden="true" />
          <span className="hero-corner br" aria-hidden="true" />

          <div className="hero-frame-inner">
            <p className="hero-frame-kicker">{hero.kicker}</p>
            <div className="hero-frame-title">
              <h1 id="hero-title" className="hero-wordmark-heading">
                <span className="sr-only">
                  Ultimate Graphics — Custom Signage, LED Sign Boards, ACP Cladding, Metal
                  Fabrication &amp; Printing in Bengaluru
                </span>
                <img
                  src={ugWordmark}
                  alt={`${hero.title} ${hero.subtitle}`}
                  className="hero-wordmark-img"
                  width={760}
                  height={132}
                  decoding="async"
                  fetchPriority="high"
                />
              </h1>
            </div>

            <div className="hero-frame-mid">
              <p className="hero-frame-manifesto">
                {hero.manifestoLead} <strong>{hero.manifestoBold1}</strong>{" "}
                {hero.manifestoMid === "12 YEARS OF HANDS-ON WORK" &&
                hero.manifestoBold2 === "BUILT TO STAND OUT DAY AND NIGHT." ? (
                  <>
                    12 YEARS OF HANDS-ON WORK ACROSS LED BOARDS, ACP CLADDING, RETAIL GRAPHICS &amp;
                    FLEET BRANDING — <strong>BUILT IN-HOUSE TO STAND OUT DAY AND NIGHT.</strong>
                  </>
                ) : (
                  <>
                    {hero.manifestoMid} <strong>{hero.manifestoBold2}</strong>
                  </>
                )}
              </p>

              <div className="hero-founder">
                <div className="hero-founder-avatar">
                  <img src={ugIcon} alt="Ultimate Graphics" width={36} height={36} />
                </div>
                <div>
                  <strong>{hero.founderName}</strong>
                  <span>{hero.founderRole}</span>
                </div>
              </div>
            </div>

            <svg
              className="hero-signature"
              viewBox="0 0 420 165"
              fill="none"
              aria-label="Syed Shazeem signature"
              role="img"
            >
              <path
                d="M126 42 C122 22, 102 12, 90 26 C78 40, 88 76, 102 104 C112 124, 58 134, 24 122 C8 116, 12 94, 42 88 C74 82, 104 94, 122 86 C130 82, 134 72, 136 68 C132 82, 130 92, 136 90 C144 88, 150 74, 152 68 C144 96, 132 132, 126 150 C124 140, 138 106, 156 84 C164 74, 154 68, 150 78 C146 88, 158 94, 170 82 C178 74, 168 70, 166 82 C164 92, 176 92, 188 64 C198 40, 206 20, 202 18 C196 16, 182 54, 178 86 C176 102, 194 98, 212 92 C232 86, 266 56, 270 30 C274 14, 252 12, 238 28 C222 46, 236 86, 246 108 C254 126, 200 136, 168 124 C152 118, 158 96, 188 90 C220 84, 248 94, 264 80 C280 66, 294 34, 288 26 C282 20, 266 56, 260 92 C264 78, 276 72, 278 84 C280 94, 290 92, 298 80 C304 72, 292 72, 290 82 C288 92, 300 92, 308 78 C314 76, 324 74, 324 78 C318 88, 306 112, 302 122 C310 106, 322 92, 332 86 C340 80, 348 74, 344 74 C338 74, 332 84, 338 90 C344 94, 356 84, 360 76 C354 74, 348 84, 354 90 C360 94, 370 82, 372 76 C370 84, 368 90, 372 86 C376 80, 382 74, 384 76 C382 84, 380 90, 384 86 C388 80, 394 74, 396 78 C394 86, 396 90, 408 82"
                pathLength={1200}
                stroke="#FF4E26"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="hero-frame-disciplines">
              {(hero.disciplines.length === 3 &&
              hero.disciplines[0] === "SIGNAGE" &&
              hero.disciplines[1] === "PRINTING" &&
              hero.disciplines[2] === "FABRICATION"
                ? ["SIGNAGE", "PRINTING", "BRANDING", "FABRICATION"]
                : hero.disciplines
              ).map((item, idx) => (
                <span key={item} style={{ display: "contents" }}>
                  {idx > 0 ? <i>/</i> : null}
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-hud">
          <div className="hero-hud-slots">
            <span>{hero.locationLeft}</span>
            <span className="hero-hud-sep" aria-hidden="true">
              ·
            </span>
            <strong>{hero.locationRight}</strong>
          </div>

          <a className="hero-hud-cue" href="#about">
            <span>SCROLL</span>
            <span className="scroll-line" />
          </a>

          <div className="hero-hud-right">
            <div className="hero-hud-badge">
              <InnerHeroGif
                src="/assets/hero-accent-sm.gif"
                className=""
                alt=""
                width={26}
                height={26}
              />
              <div className="hero-hud-badge-copy">
                <strong>{hero.badgeTitle.replace(/®/g, "")}</strong>
                <span>{hero.badgeSubtitle}</span>
              </div>
            </div>
            <div className="hero-hud-time">
              <span>LOCAL TIME:</span>
              <strong>{localTime || "BENGALURU, IST"}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="intro-section" id="about">
        <div className="section-kicker">
          <span>01 / WHO WE ARE</span>
          <span>THE FIRST IMPRESSION MATTERS</span>
        </div>
        <div className="intro-grid">
          <h2>
            We make your
            <br />
            brand <span className="gradient-text">visible.</span>
          </h2>
          <div className="intro-copy">
            <p className="intro-lead">{about.storyLead}</p>
            <p>{about.storyBody}</p>
            <Link className="underlined-link" to="/about">
              More about who we are <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="intro-stats">
          <div>
            <strong>
              {about.yearsStat}
              <span>+</span>
            </strong>
            <small>YEARS OF EXPERIENCE</small>
          </div>
          <div>
            <strong>{about.servicesStat}</strong>
            <small>SERVICE CATEGORIES</small>
          </div>
          <div>
            <strong>{about.focusStat}</strong>
            <small>FOCUS — YOUR VISIBILITY</small>
          </div>
          <p>
            WE CREATE.
            <br />
            WE ILLUMINATE.
          </p>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="work-head">
          <div>
            <div className="section-kicker light">
              <span>02 / SELECTED WORK</span>
              <span>VISUAL DIRECTIONS</span>
            </div>
            <h2>
              Made to be
              <br />
              <span className="gradient-text">noticed.</span>
            </h2>
          </div>
          <div className="section-head-side">
            <p>
              Every sign, wrap, and display is built around its site, viewing distance, and
              materials—designed to stay sharp in real Bengaluru weather.
            </p>
            <Link className="text-link" to="/work">
              View all selected work <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="project-grid">
          {projects.map((project, i) => {
            const media = getProjectMedia(project);
            const videoCount = media.filter((m) => m.type === "video").length;
            return (
              <div
                className={`project-card project-${project.size} is-interactive`}
                key={project.id || project.title}
                onMouseEnter={() => setHoveredProjectId(project.id)}
                onMouseLeave={() =>
                  setHoveredProjectId((prev) => (prev === project.id ? null : prev))
                }
                onClick={() => setActiveProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveProject(project);
                  }
                }}
              >
                <div className="project-image">
                  <ProjectCardMedia project={project} isHovered={hoveredProjectId === project.id} />
                  <span className="project-index">0{i + 1}</span>
                  {media.length > 1 || videoCount > 0 ? (
                    <div className="project-media-badges">
                      <span>{media.length} MEDIA</span>
                    </div>
                  ) : null}
                  <span className="project-open">
                    <ArrowUpRight size={19} />
                  </span>
                </div>
                <div className="project-meta">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.category}</p>
                  </div>
                  <span>{project.year}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-kicker">
          <span>03 / WHAT WE DO</span>
          <span>IDEA TO INSTALLATION</span>
        </div>
        <div className="services-head">
          <h2>
            One partner.
            <br />
            <span className="gradient-text">Many ways to stand out.</span>
          </h2>
          <div className="section-head-side">
            <p>
              Whether you need a single sign or a complete visual branding solution, we bring the
              right mix of print, graphics and fabrication to the brief.
            </p>
            <Link className="underlined-link" to="/services">
              Explore all 08 services <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="services-list">
          {services.map((service) => {
            const Icon = defaultServices.find((s) => s.n === service.n)?.icon ?? ArrowUpRight;
            return (
              <article className="service-row" key={service.n}>
                <span className="service-num">{service.n}</span>
                <div className="service-icon">
                  <Icon size={21} strokeWidth={1.45} />
                </div>
                <div className="service-main">
                  <h3>
                    <Link to="/services/$slug" params={{ slug: service.slug }}>
                      {service.title}
                    </Link>
                  </h3>
                  <p>{service.desc}</p>
                  <small>{service.items}</small>
                </div>
                <Link
                  to="/services/$slug"
                  params={{ slug: service.slug }}
                  aria-label={`More details about ${service.title}`}
                  className="service-link"
                >
                  <ArrowUpRight size={19} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="capabilities-section">
        <div className="capabilities-copy">
          <div className="section-kicker light">
            <span>04 / OUR CAPABILITIES</span>
            <span>THE WORK BEHIND THE RESULT</span>
          </div>
          <h2>
            From raw material
            <br />
            to <span className="gradient-text">real-world impact.</span>
          </h2>
          <p>
            Good signage depends on more than a good idea. It takes the right process, careful
            production and a finish that works in the real environment.
          </p>
          <Link className="button button-outline" to="/capabilities">
            Explore our capabilities <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="capability-stack">
          {capabilities.map((cap) => {
            const Icon = defaultCapabilities.find((c) => c.n === cap.n)?.icon ?? ArrowUpRight;
            return (
              <div className="capability-item" key={cap.n}>
                <span>{cap.n}</span>
                <div>
                  <h3>{cap.title}</h3>
                  <p>{cap.shortDesc}</p>
                </div>
                <Icon />
              </div>
            );
          })}
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section-kicker">
          <span>05 / HOW WE WORK</span>
          <span>FROM BRIEF TO BUILT</span>
        </div>
        <div className="process-head">
          <h2>
            A clear process.
            <br />
            <span className="gradient-text">A better result.</span>
          </h2>
          <div className="section-head-side">
            <p>
              We keep each stage practical and collaborative, so you know what happens next and what
              the finished work needs to deliver.
            </p>
            <Link className="underlined-link" to="/process">
              See full process <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="process-grid">
          {processSteps.map((step, i) => (
            <article className="process-step" key={step.n}>
              <span className="process-number">{step.n}</span>
              <span className="process-rule" />
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
              <span className="process-next">
                {i === 3 ? "READY FOR THE REAL WORLD" : "NEXT STAGE →"}
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-topline">
          <span>06 / LET'S TALK</span>
          <span>HAVE A PROJECT IN MIND?</span>
        </div>
        <div className="contact-layout">
          <div>
            <h2>
              LET'S MAKE
              <br />
              SOMETHING
              <br />
              <span className="gradient-text">IMPOSSIBLE TO IGNORE.</span>
            </h2>
            <p>
              Tell us what you are planning. We’ll help you work out the right signage, print or
              fabrication solution.
            </p>
            <div className="hero-actions">
              <a className="button button-light contact-call" href={`tel:${contact.phone}`}>
                Call Ultimate Graphics <Phone size={16} />
              </a>
              <Link className="text-link" to="/contact">
                Full contact details <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
          <div className="contact-details">
            <EnquiryForm />
            <div className="contact-detail">
              <span>CALL US</span>
              <a href={`tel:${contact.phone}`}>
                {contact.phoneDisplay} <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="contact-detail">
              <span>EMAIL US</span>
              <a href={`mailto:${contact.email || "ultimategraphics93@gmail.com"}`}>
                {contact.email || "ultimategraphics93@gmail.com"} <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="contact-detail">
              <span>VISIT US</span>
              <p>{contact.address}</p>
              <a
                className="directions-link"
                href={contact.directions}
                target="_blank"
                rel="noreferrer"
              >
                Get directions <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="contact-detail">
              <span>BASED IN</span>
              <p>{contact.shortLocation}</p>
            </div>
            <SocialLinks variant="contact" />
          </div>
        </div>
      </section>
      <ProjectLightbox project={activeProject} onClose={() => setActiveProject(null)} />
    </SiteLayout>
  );
}
