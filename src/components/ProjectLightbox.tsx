import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Film,
  MessageCircle,
  RotateCcw,
  Share2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import type { CmsProjectItem } from "@/data/cms-types";

export interface ProjectMediaItem {
  type: "image" | "video";
  src: string;
}

export function getProjectMedia(project: CmsProjectItem): ProjectMediaItem[] {
  const items: ProjectMediaItem[] = [];
  const seen = new Set<string>();

  const pushUnique = (type: "image" | "video", src?: string) => {
    const clean = src?.trim();
    if (!clean || seen.has(`${type}:${clean}`)) return;
    seen.add(`${type}:${clean}`);
    items.push({ type, src: clean });
  };

  pushUnique("image", project.image);
  for (const img of project.gallery ?? []) {
    pushUnique("image", img);
  }
  for (const vid of project.videos ?? []) {
    pushUnique("video", vid);
  }

  return items;
}

function getEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtube.com")) {
      const id = parsed.searchParams.get("v");
      if (id) return `https://www.youtube.com/embed/${id}`;
      if (parsed.pathname.startsWith("/shorts/")) {
        const shortId = parsed.pathname.split("/")[2];
        if (shortId) return `https://www.youtube.com/embed/${shortId}`;
      }
    }
    if (parsed.hostname === "youtu.be") {
      const id = parsed.pathname.replace("/", "");
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    if (parsed.hostname.includes("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}`;
    }
  } catch {
    // local path or data URL
  }
  return null;
}

export function getProjectShareUrl(project: CmsProjectItem): string {
  return `https://ultimategraphics.netlify.app/work/${encodeURIComponent(project.id)}`;
}

export function buildProjectShareMessage(project: CmsProjectItem, shareUrl: string): string {
  return [
    `*${project.title}* — Ultimate Graphics`,
    `${project.category} · ${project.materials}`,
    "",
    shareUrl,
  ].join("\n");
}

interface ProjectLightboxProps {
  project: CmsProjectItem | null;
  onClose: () => void;
}

export function ProjectLightbox({ project, onClose }: ProjectLightboxProps) {
  const media = useMemo(() => (project ? getProjectMedia(project) : []), [project]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [panOrigin, setPanOrigin] = useState("50% 50%");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setZoom(1);
    setPanOrigin("50% 50%");
    setCopied(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight" && media.length > 1) {
        setZoom(1);
        setActiveIndex((prev) => (prev + 1) % media.length);
      }
      if (event.key === "ArrowLeft" && media.length > 1) {
        setZoom(1);
        setActiveIndex((prev) => (prev - 1 + media.length) % media.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, media.length, onClose]);

  useEffect(() => {
    if (!project || typeof document === "undefined") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project]);

  if (!project || typeof document === "undefined") return null;

  const activeMedia = media[activeIndex] ?? media[0];
  const shareUrl = getProjectShareUrl(project);
  const shareMessage = buildProjectShareMessage(project, shareUrl);
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

  const handleImageMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
    setPanOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  };

  const toggleImageZoom = () => {
    setZoom((prev) => (prev === 1 ? 1.85 : prev < 2.5 ? 2.6 : 1));
  };

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(shareMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `${project.title} — Ultimate Graphics`,
          text: shareMessage,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or unsupported
      }
    }
    await handleCopyShare();
  };

  const embedUrl = activeMedia?.type === "video" ? getEmbedUrl(activeMedia.src) : null;

  return createPortal(
    <div
      className="project-lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} project gallery`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="project-lightbox">
        <div className="project-lightbox-top">
          <div className="project-lightbox-kicker">
            <span>{project.id}</span>
            <span>/</span>
            <span>{project.category.toUpperCase()}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>
          <button
            type="button"
            className="project-lightbox-close"
            onClick={onClose}
            aria-label="Close project viewer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="project-lightbox-body">
          <div className="project-lightbox-stage-wrap">
            <div
              className={
                activeMedia?.type === "image" && zoom > 1
                  ? "project-lightbox-stage is-zoomed"
                  : "project-lightbox-stage"
              }
              onMouseMove={handleImageMouseMove}
            >
              {activeMedia?.type === "video" ? (
                embedUrl ? (
                  <iframe
                    src={embedUrl}
                    title={`${project.title} video`}
                    className="project-lightbox-video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video
                    key={activeMedia.src}
                    src={activeMedia.src}
                    controls
                    playsInline
                    autoPlay
                    muted
                    loop
                    className="project-lightbox-video"
                  />
                )
              ) : activeMedia ? (
                <img
                  src={activeMedia.src}
                  alt={project.alt || project.title}
                  onClick={toggleImageZoom}
                  style={{
                    transform: `scale(${zoom})`,
                    transformOrigin: panOrigin,
                    cursor: zoom > 1 ? "zoom-out" : "zoom-in",
                  }}
                />
              ) : null}

              {media.length > 1 ? (
                <>
                  <button
                    type="button"
                    className="project-stage-nav prev"
                    aria-label="Previous media"
                    onClick={() => {
                      setZoom(1);
                      setActiveIndex((prev) => (prev - 1 + media.length) % media.length);
                    }}
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="project-stage-nav next"
                    aria-label="Next media"
                    onClick={() => {
                      setZoom(1);
                      setActiveIndex((prev) => (prev + 1) % media.length);
                    }}
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              ) : null}

              {activeMedia?.type === "image" ? (
                <div className="project-zoom-toolbar">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(2))))}
                    disabled={zoom <= 1}
                    aria-label="Zoom out"
                  >
                    <ZoomOut size={14} />
                  </button>
                  <span>{Math.round(zoom * 100)}%</span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(3, Number((z + 0.5).toFixed(2))))}
                    disabled={zoom >= 3}
                    aria-label="Zoom in"
                  >
                    <ZoomIn size={14} />
                  </button>
                  {zoom > 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setZoom(1);
                        setPanOrigin("50% 50%");
                      }}
                      aria-label="Reset zoom"
                    >
                      <RotateCcw size={13} />
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>

            {media.length > 1 ? (
              <div className="project-lightbox-thumbs">
                {media.map((item, idx) => (
                  <button
                    key={`${item.type}-${idx}`}
                    type="button"
                    className={
                      idx === activeIndex ? "project-thumb-btn is-active" : "project-thumb-btn"
                    }
                    onClick={() => {
                      setZoom(1);
                      setActiveIndex(idx);
                    }}
                    aria-label={`View ${item.type} ${idx + 1}`}
                  >
                    {item.type === "video" ? (
                      <span className="project-thumb-video">
                        <Film size={16} />
                        <small>VIDEO</small>
                      </span>
                    ) : (
                      <img src={item.src} alt="" />
                    )}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="project-lightbox-info">
            <h2>{project.title}</h2>
            <p className="project-lightbox-summary">{project.summary}</p>

            <div className="project-lightbox-specs">
              <div>
                <span>MATERIALS</span>
                <strong>{project.materials}</strong>
              </div>
              <div>
                <span>SCOPE</span>
                <strong>{project.scope}</strong>
              </div>
            </div>

            <div className="project-share-box">
              <span className="project-share-label">SHARE THIS PROJECT</span>
              <div className="project-share-actions">
                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-light project-share-wa"
                >
                  <MessageCircle size={15} />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  className="button button-outline project-share-btn"
                  onClick={handleNativeShare}
                >
                  <Share2 size={14} />
                  <span>Share</span>
                </button>
                <button
                  type="button"
                  className="button button-outline project-share-btn"
                  onClick={handleCopyShare}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? "Copied message" : "Copy link & text"}</span>
                </button>
              </div>
            </div>

            <Link to="/contact" className="underlined-link" onClick={onClose}>
              Enquire about a similar project <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
