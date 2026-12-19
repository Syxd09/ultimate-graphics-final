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

interface CmsDoc {
  cms: CmsData;
  updatedAt: string;
}

interface LeadsDoc {
  leads: LeadRecord[];
  updatedAt: string;
}

function isNetlifyRuntime(): boolean {
  return Boolean(process.env["NETLIFY"] || process.env["NETLIFY_BLOBS_CONTEXT"]);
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

function writeLocalJson<T>(path: string, value: T): void {
  const dir = dirname(path);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(path, JSON.stringify(value, null, 2), "utf8");
}

function normalizeCms(rawCms?: Partial<CmsData> | null): CmsData {
  const defaults = createDefaultCmsData();
  if (!rawCms) return defaults;

  const mergedCapabilities = Array.isArray(rawCms.capabilities)
    ? rawCms.capabilities.map((cap, idx) => {
        const def = defaults.capabilities.find((d) => d.n === cap.n) ?? defaults.capabilities[idx];
        return {
          ...def,
          ...cap,
          image: cap.image || def?.image || "",
          imageAlt: cap.imageAlt || def?.imageAlt || "",
        };
      })
    : defaults.capabilities;

  const mergedServices = Array.isArray(rawCms.services)
    ? rawCms.services.map((srv, idx) => {
        const def = defaults.services.find((d) => d.n === srv.n) ?? defaults.services[idx];
        return {
          ...def,
          ...srv,
          image: srv.image || def?.image || "",
          imageAlt: srv.imageAlt || def?.imageAlt || "",
        };
      })
    : defaults.services;

  return {
    ...defaults,
    ...rawCms,
    hero: { ...defaults.hero, ...(rawCms.hero ?? {}) },
    about: { ...defaults.about, ...(rawCms.about ?? {}) },
    contact: { ...defaults.contact, ...(rawCms.contact ?? {}) },
    capabilities: mergedCapabilities,
    services: mergedServices,
  };
}

async function loadCmsDoc(): Promise<CmsDoc> {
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
  if (isNetlifyRuntime()) {
    const ok = await writeNetlifyBlob(CMS_BLOB_KEY, next);
    if (ok) return next;
  }
  writeLocalJson(LOCAL_CMS_PATH, next);
  return next;
}

async function loadLeadsDoc(): Promise<LeadsDoc> {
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
  if (isNetlifyRuntime()) {
    const ok = await writeNetlifyBlob(LEADS_BLOB_KEY, next);
    if (ok) return next;
  }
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
