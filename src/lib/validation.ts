import type { CmsData, LeadStatus } from "@/data/cms-types";

const ALLOWED_LEAD_STATUSES = new Set<LeadStatus>([
  "New",
  "Contacted",
  "Quoted",
  "Won",
  "Archived",
]);

export function isValidHttpUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function sanitizeHttpUrl(raw?: string): string | null {
  const trimmed = (raw ?? "").trim();
  if (!trimmed) return null;
  if (/^(javascript|data|vbscript|file):/i.test(trimmed)) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    if (!parsed.hostname.includes(".")) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function parseVideoEmbedUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed || trimmed.startsWith("data:")) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    const host = parsed.hostname.toLowerCase();

    if (host === "youtube.com" || host === "www.youtube.com" || host === "m.youtube.com") {
      const v = parsed.searchParams.get("v");
      if (v && /^[a-zA-Z0-9_-]{6,20}$/.test(v)) {
        return `https://www.youtube.com/embed/${v}`;
      }
      if (parsed.pathname.startsWith("/shorts/")) {
        const shortId = parsed.pathname.split("/")[2];
        if (shortId && /^[a-zA-Z0-9_-]{6,20}$/.test(shortId)) {
          return `https://www.youtube.com/embed/${shortId}`;
        }
      }
    }

    if (host === "youtu.be") {
      const id = parsed.pathname.replace(/^\/+/, "").split("/")[0];
      if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
        return `https://www.youtube.com/embed/${id}`;
      }
    }

    if (host === "vimeo.com" || host === "www.vimeo.com" || host === "player.vimeo.com") {
      const parts = parsed.pathname.split("/").filter(Boolean);
      const id = host === "player.vimeo.com" && parts[0] === "video" ? parts[1] : parts[0];
      if (id && /^\d{4,15}$/.test(id)) {
        return `https://player.vimeo.com/video/${id}`;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export interface ValidatedLeadInput {
  name: string;
  phone: string;
  service: string;
  details: string;
  source: string;
  website: string;
}

export function validateLeadInput(raw: unknown): ValidatedLeadInput {
  if (!raw || typeof raw !== "object") {
    throw new Error("Invalid enquiry payload.");
  }
  const obj = raw as Record<string, unknown>;
  const name = typeof obj["name"] === "string" ? obj["name"].trim().slice(0, 80) : "";
  const phone = typeof obj["phone"] === "string" ? obj["phone"].trim().slice(0, 30) : "";
  const service =
    typeof obj["service"] === "string" ? obj["service"].trim().slice(0, 120) : "General Enquiry";
  const details = typeof obj["details"] === "string" ? obj["details"].trim().slice(0, 1000) : "";
  const source =
    typeof obj["source"] === "string" ? obj["source"].trim().slice(0, 80) : "Website Enquiry";
  const website = typeof obj["website"] === "string" ? obj["website"].trim().slice(0, 120) : "";

  if (!website && (!name || !details)) {
    throw new Error("Name and project details are required.");
  }

  return { name, phone, service, details, source, website };
}

export function validateLeadPatch(raw: unknown): {
  id: string;
  status?: LeadStatus;
  notes?: string;
} {
  if (!raw || typeof raw !== "object") {
    throw new Error("Invalid lead update payload.");
  }
  const obj = raw as Record<string, unknown>;
  const id = typeof obj["id"] === "string" ? obj["id"].trim().slice(0, 80) : "";
  if (!id) {
    throw new Error("Lead ID is required.");
  }
  let status: LeadStatus | undefined;
  if (obj["status"] !== undefined) {
    if (
      typeof obj["status"] !== "string" ||
      !ALLOWED_LEAD_STATUSES.has(obj["status"] as LeadStatus)
    ) {
      throw new Error("Invalid lead status.");
    }
    status = obj["status"] as LeadStatus;
  }
  const notes = typeof obj["notes"] === "string" ? obj["notes"].slice(0, 1000) : undefined;
  return {
    id,
    ...(status ? { status } : {}),
    ...(notes !== undefined ? { notes } : {}),
  };
}

export function validateCmsPayload(raw: unknown): CmsData {
  if (!raw || typeof raw !== "object") {
    throw new Error("Invalid CMS payload.");
  }
  const data = raw as CmsData;
  if (
    !data.hero ||
    !data.about ||
    !data.contact ||
    !Array.isArray(data.services) ||
    !Array.isArray(data.projects) ||
    !Array.isArray(data.capabilities) ||
    !Array.isArray(data.processSteps) ||
    !Array.isArray(data.journalPosts)
  ) {
    throw new Error("Malformed CMS structure.");
  }

  return {
    ...data,
    contact: {
      ...data.contact,
      instagramUrl: sanitizeHttpUrl(data.contact.instagramUrl) ?? "",
      youtubeUrl: sanitizeHttpUrl(data.contact.youtubeUrl) ?? "",
      facebookUrl: sanitizeHttpUrl(data.contact.facebookUrl) ?? "",
      pinterestUrl: sanitizeHttpUrl(data.contact.pinterestUrl) ?? "",
    },
    projects: data.projects.map((p) => ({
      ...p,
      videos: Array.isArray(p.videos)
        ? p.videos.filter(
            (v) =>
              typeof v === "string" &&
              (v.startsWith("data:video/") || v.startsWith("/media/") || isValidHttpUrl(v)),
          )
        : [],
    })),
  };
}
