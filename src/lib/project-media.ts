import type { CmsProjectItem } from "@/data/cms-types";
import { SITE_URL } from "@/lib/seo";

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

export function getProjectShareUrl(project: CmsProjectItem): string {
  return `${SITE_URL}/work/${encodeURIComponent(project.id)}`;
}

export function buildProjectShareMessage(project: CmsProjectItem, shareUrl: string): string {
  return [
    `*${project.title}* — Ultimate Graphics`,
    `${project.category} · ${project.materials}`,
    "",
    shareUrl,
  ].join("\n");
}
