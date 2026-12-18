import { useEffect, useMemo, useState } from "react";
import type { CmsProjectItem } from "@/data/cms-types";

interface ProjectCardMediaProps {
  project: CmsProjectItem;
  isHovered: boolean;
}

export function ProjectCardMedia({ project, isHovered }: ProjectCardMediaProps) {
  const images = useMemo(() => {
    const list: string[] = [];
    const seen = new Set<string>();
    const add = (src?: string) => {
      const clean = src?.trim();
      if (!clean || seen.has(clean)) return;
      seen.add(clean);
      list.push(clean);
    };
    add(project.image);
    for (const img of project.gallery ?? []) {
      add(img);
    }
    return list;
  }, [project.image, project.gallery]);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isHovered || images.length <= 1) {
      setActiveIndex(0);
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [isHovered, images.length]);

  return (
    <>
      {images.map((src, idx) => (
        <img
          key={`${idx}-${src.slice(0, 24)}`}
          src={src}
          alt={idx === 0 ? project.alt : `${project.title} — photo ${idx + 1}`}
          loading="lazy"
          className={
            idx === activeIndex ? "project-carousel-img is-active" : "project-carousel-img"
          }
        />
      ))}
      {images.length > 1 ? (
        <div className="project-carousel-dots" aria-hidden="true">
          {images.map((_, idx) => (
            <span key={idx} className={idx === activeIndex ? "is-active" : undefined} />
          ))}
        </div>
      ) : null}
    </>
  );
}
