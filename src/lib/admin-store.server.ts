import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import {
  createDefaultAdminStore,
  createDefaultCmsData,
  type AdminStoreState,
  type CmsData,
  type LeadRecord,
  type LeadStatus,
} from "@/data/cms-types";

const LEGACY_LOCAL_STORE_PATH = resolve(process.cwd(), ".data", "ug-admin-store.json");
const LOCAL_CMS_PATH = resolve(process.cwd(), ".data", "ug-cms.json");
const LOCAL_LEADS_PATH = resolve(process.cwd(), ".data", "ug-leads.json");

const BLOB_STORE_NAME = "ug-admin-cms";
const LEGACY_BLOB_KEY = "store-v1";
const CMS_BLOB_KEY = "cms-v1";
const LEADS_BLOB_KEY = "leads-v1";

const VERCEL_CMS_PATH = "ug-cms/cms-v1.json";
const VERCEL_LEADS_PATH = "ug-cms/leads-v1.json";

interface CmsDoc {
  cms: CmsData;
  updatedAt: string;
}

interface LeadsDoc {
  leads: LeadRecord[];
  updatedAt: string;
}

const globalForStore = globalThis as typeof globalThis & {
  __ugMemoryCms?: CmsDoc;
  __ugMemoryLeads?: LeadsDoc;
  __ugWarnedVercelBlob?: boolean;
};

function isVercelBlobConfigured(): boolean {
  return Boolean(process.env["BLOB_READ_WRITE_TOKEN"]?.trim());
}

function isNetlifyRuntime(): boolean {
  return Boolean(process.env["NETLIFY"] || process.env["NETLIFY_BLOBS_CONTEXT"]);
}

async function readVercelBlob<T>(pathname: string): Promise<T | null> {
  try {
    const { get } = await import("@vercel/blob");
    const result = await get(pathname, { access: "private", useCache: false });
    if (!result || result.statusCode !== 200 || !result.stream) return null;
    const text = await new Response(result.stream).text();
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

async function writeVercelBlob<T>(pathname: string, value: T): Promise<boolean> {
  try {
    const { put } = await import("@vercel/blob");
    await put(pathname, JSON.stringify(value), {
      access: "private",
      allowOverwrite: true,
      addRandomSuffix: false,
      contentType: "application/json",
    });
    return true;
  } catch {
    return false;
  }
}

async function readNetlifyBlob<T>(key: string): Promise<T | null> {
  try {
    const { getStore } = await import("@netlify/blobs");
    const store = getStore(BLOB_STORE_NAME);
    return (await store.get(key, { type: "json" })) as T | null;
  } catch {
    return null;
  }
}

async function writeNetlifyBlob<T>(key: string, value: T): Promise<boolean> {
  try {
    const { getStore } = await import("@netlify/blobs");
    const store = getStore(BLOB_STORE_NAME);
    await store.setJSON(key, value);
    return true;
  } catch {
    return false;
  }
}

function readLocalJson<T>(path: string): T | null {
  try {
    if (!existsSync(path)) return null;
    const raw = readFileSync(path, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeLocalJson<T>(path: string, value: T): boolean {
  try {
    const dir = dirname(path);
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    writeFileSync(path, JSON.stringify(value, null, 2), "utf8");
    return true;
  } catch {
    return false;
  }
}

function warnMissingVercelBlobOnce(): void {
  if (process.env["VERCEL"] && !isVercelBlobConfigured() && !globalForStore.__ugWarnedVercelBlob) {
    globalForStore.__ugWarnedVercelBlob = true;
    console.warn(
      "[storage] BLOB_READ_WRITE_TOKEN is not set on Vercel. Connect a Vercel Blob store in Storage so CMS edits and leads persist across deployments.",
    );
  }
}

function isLegacyAssetPath(url: string | undefined): boolean {
  if (!url) return false;
  return (
    url.startsWith("/src/assets/") ||
    /^\/assets\/(dimensional-sign-project|neon-sign-project|vehicle-branding-project|service-.*)\.jpg$/i.test(
      url,
    )
  );
}

function normalizeCms(rawCms?: Partial<CmsData> | null): CmsData {
  const defaults = createDefaultCmsData();
  if (!rawCms) return defaults;

  const mergedCapabilities = Array.isArray(rawCms.capabilities)
    ? rawCms.capabilities.map((cap, idx) => {
        const def = defaults.capabilities.find((d) => d.n === cap.n) ?? defaults.capabilities[idx];
        const image = isLegacyAssetPath(cap.image)
          ? def?.image || ""
          : cap.image || def?.image || "";
        return {
          ...def,
          ...cap,
          image,
          imageAlt: cap.imageAlt || def?.imageAlt || "",
        };
      })
    : defaults.capabilities;

  const mergedServices = Array.isArray(rawCms.services)
    ? rawCms.services.map((srv, idx) => {
        const def = defaults.services.find((d) => d.n === srv.n) ?? defaults.services[idx];
        const image = isLegacyAssetPath(srv.image)
          ? def?.image || ""
          : srv.image || def?.image || "";
        return {
          ...def,
          ...srv,
          image,
          imageAlt: srv.imageAlt || def?.imageAlt || "",
        };
      })
    : defaults.services;

  const mergedProjects = Array.isArray(rawCms.projects)
    ? rawCms.projects.map((proj, idx) => {
        const def = defaults.projects.find((d) => d.id === proj.id) ?? defaults.projects[idx];
        const image = isLegacyAssetPath(proj.image)
          ? def?.image || ""
          : proj.image || def?.image || "";
        const gallery = Array.isArray(proj.gallery)
          ? proj.gallery.map((g, gIdx) =>
              isLegacyAssetPath(g) ? def?.gallery?.[gIdx] || def?.image || "" : g,
            )
          : (def?.gallery ?? []);
        return {
          ...def,
          ...proj,
          image,
          gallery: gallery.filter(Boolean),
        };
      })
    : defaults.projects;

  const mergedJournal = Array.isArray(rawCms.journalPosts)
    ? rawCms.journalPosts.map((post, idx) => {
        const def =
          defaults.journalPosts.find((d) => d.slug === post.slug) ?? defaults.journalPosts[idx];
        const image = isLegacyAssetPath(post.image)
          ? def?.image || ""
          : post.image || def?.image || "";
        return {
          ...def,
          ...post,
          image,
        };
      })
    : defaults.journalPosts;

  const mergedHero = {
    ...defaults.hero,
    ...(rawCms.hero ?? {}),
    founderName:
      !rawCms.hero?.founderName || rawCms.hero.founderName === "Syed Matheen"
        ? defaults.hero.founderName
        : rawCms.hero.founderName,
  };

  return {
    ...defaults,
    ...rawCms,
    hero: mergedHero,
    about: { ...defaults.about, ...(rawCms.about ?? {}) },
    contact: { ...defaults.contact, ...(rawCms.contact ?? {}) },
    capabilities: mergedCapabilities,
    services: mergedServices,
    projects: mergedProjects,
    journalPosts: mergedJournal,
  };
}

async function loadCmsDoc(): Promise<CmsDoc> {
  if (isVercelBlobConfigured()) {
    const vercelCms = await readVercelBlob<CmsDoc>(VERCEL_CMS_PATH);
    if (vercelCms?.cms) {
      return {
        cms: normalizeCms(vercelCms.cms),
        updatedAt: vercelCms.updatedAt || new Date().toISOString(),
      };
    }
  }

  if (isNetlifyRuntime()) {
    const cmsBlob = await readNetlifyBlob<CmsDoc>(CMS_BLOB_KEY);
    if (cmsBlob?.cms) {
      return {
        cms: normalizeCms(cmsBlob.cms),
        updatedAt: cmsBlob.updatedAt || new Date().toISOString(),
      };
    }
    const legacyBlob = await readNetlifyBlob<AdminStoreState>(LEGACY_BLOB_KEY);
    if (legacyBlob?.cms) {
      return {
        cms: normalizeCms(legacyBlob.cms),
        updatedAt: legacyBlob.updatedAt || new Date().toISOString(),
      };
    }
  }

  if (globalForStore.__ugMemoryCms) {
    return globalForStore.__ugMemoryCms;
  }

  const localCms = readLocalJson<CmsDoc>(LOCAL_CMS_PATH);
  if (localCms?.cms) {
    return {
      cms: normalizeCms(localCms.cms),
      updatedAt: localCms.updatedAt || new Date().toISOString(),
    };
  }

  const legacyLocal = readLocalJson<AdminStoreState>(LEGACY_LOCAL_STORE_PATH);
  if (legacyLocal?.cms) {
    return {
      cms: normalizeCms(legacyLocal.cms),
      updatedAt: legacyLocal.updatedAt || new Date().toISOString(),
    };
  }

  const defaults = createDefaultAdminStore();
  return { cms: defaults.cms, updatedAt: defaults.updatedAt };
}

async function saveCmsDoc(cms: CmsData): Promise<CmsDoc> {
  const next: CmsDoc = {
    cms: normalizeCms(cms),
    updatedAt: new Date().toISOString(),
  };

  if (isVercelBlobConfigured()) {
    const ok = await writeVercelBlob(VERCEL_CMS_PATH, next);
    if (ok) return next;
  }

  if (isNetlifyRuntime()) {
    const ok = await writeNetlifyBlob(CMS_BLOB_KEY, next);
    if (ok) return next;
  }

  warnMissingVercelBlobOnce();
  globalForStore.__ugMemoryCms = next;
  writeLocalJson(LOCAL_CMS_PATH, next);
  return next;
}

async function loadLeadsDoc(): Promise<LeadsDoc> {
  if (isVercelBlobConfigured()) {
    const vercelLeads = await readVercelBlob<LeadsDoc>(VERCEL_LEADS_PATH);
    if (vercelLeads && Array.isArray(vercelLeads.leads)) {
      return {
        leads: vercelLeads.leads,
        updatedAt: vercelLeads.updatedAt || new Date().toISOString(),
      };
    }
  }

  if (isNetlifyRuntime()) {
    const leadsBlob = await readNetlifyBlob<LeadsDoc>(LEADS_BLOB_KEY);
    if (leadsBlob && Array.isArray(leadsBlob.leads)) {
      return {
        leads: leadsBlob.leads,
        updatedAt: leadsBlob.updatedAt || new Date().toISOString(),
      };
    }
    const legacyBlob = await readNetlifyBlob<AdminStoreState>(LEGACY_BLOB_KEY);
    if (legacyBlob && Array.isArray(legacyBlob.leads)) {
      return {
        leads: legacyBlob.leads,
        updatedAt: legacyBlob.updatedAt || new Date().toISOString(),
      };
    }
  }

  if (globalForStore.__ugMemoryLeads) {
    return globalForStore.__ugMemoryLeads;
  }

  const localLeads = readLocalJson<LeadsDoc>(LOCAL_LEADS_PATH);
  if (localLeads && Array.isArray(localLeads.leads)) {
    return {
      leads: localLeads.leads,
      updatedAt: localLeads.updatedAt || new Date().toISOString(),
    };
  }

  const legacyLocal = readLocalJson<AdminStoreState>(LEGACY_LOCAL_STORE_PATH);
  if (legacyLocal && Array.isArray(legacyLocal.leads)) {
    return {
      leads: legacyLocal.leads,
      updatedAt: legacyLocal.updatedAt || new Date().toISOString(),
    };
  }

  return { leads: [], updatedAt: new Date().toISOString() };
}

async function saveLeadsDoc(leads: LeadRecord[]): Promise<LeadsDoc> {
  const next: LeadsDoc = {
    leads,
    updatedAt: new Date().toISOString(),
  };

  if (isVercelBlobConfigured()) {
    const ok = await writeVercelBlob(VERCEL_LEADS_PATH, next);
    if (ok) return next;
  }

  if (isNetlifyRuntime()) {
    const ok = await writeNetlifyBlob(LEADS_BLOB_KEY, next);
    if (ok) return next;
  }

  warnMissingVercelBlobOnce();
  globalForStore.__ugMemoryLeads = next;
  writeLocalJson(LOCAL_LEADS_PATH, next);
  return next;
}

export async function loadAdminStore(): Promise<AdminStoreState> {
  const [cmsDoc, leadsDoc] = await Promise.all([loadCmsDoc(), loadLeadsDoc()]);
  return {
    cms: cmsDoc.cms,
    leads: leadsDoc.leads,
    updatedAt: cmsDoc.updatedAt > leadsDoc.updatedAt ? cmsDoc.updatedAt : leadsDoc.updatedAt,
  };
}

export async function loadPublicCmsData(): Promise<CmsData> {
  const cmsDoc = await loadCmsDoc();
  return cmsDoc.cms;
}

export async function addLead(input: {
  name: string;
  phone?: string;
  service: string;
  details: string;
  source?: string;
}): Promise<LeadRecord> {
  const doc = await loadLeadsDoc();
  const lead: LeadRecord = {
    id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: input.name.trim().slice(0, 80),
    phone: input.phone?.trim().slice(0, 30) || "",
    service: input.service.trim().slice(0, 120),
    details: input.details.trim().slice(0, 1000),
    source: input.source || "Website Enquiry",
    status: "New",
    notes: "",
    createdAt: new Date().toISOString(),
  };
  await saveLeadsDoc([lead, ...doc.leads]);
  return lead;
}

export async function updateLead(
  id: string,
  patch: { status?: LeadStatus; notes?: string },
): Promise<LeadRecord[]> {
  const doc = await loadLeadsDoc();
  const nextLeads = doc.leads.map((lead) =>
    lead.id === id
      ? {
          ...lead,
          ...(patch.status ? { status: patch.status } : {}),
          ...(patch.notes !== undefined ? { notes: patch.notes.slice(0, 1000) } : {}),
        }
      : lead,
  );
  const saved = await saveLeadsDoc(nextLeads);
  return saved.leads;
}

export async function deleteLead(id: string): Promise<LeadRecord[]> {
  const doc = await loadLeadsDoc();
  const nextLeads = doc.leads.filter((lead) => lead.id !== id);
  const saved = await saveLeadsDoc(nextLeads);
  return saved.leads;
}

export async function updateCmsData(cms: CmsData): Promise<CmsData> {
  const saved = await saveCmsDoc(cms);
  return saved.cms;
}

export async function resetCmsToDefaults(): Promise<CmsData> {
  const saved = await saveCmsDoc(createDefaultCmsData());
  return saved.cms;
}
