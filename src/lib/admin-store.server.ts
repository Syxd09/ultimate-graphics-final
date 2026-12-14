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

const LOCAL_STORE_PATH = resolve(process.cwd(), ".data", "ug-admin-store.json");
const BLOB_STORE_NAME = "ug-admin-cms";
const BLOB_KEY = "store-v1";

function isNetlifyRuntime(): boolean {
  return Boolean(process.env["NETLIFY"] || process.env["NETLIFY_BLOBS_CONTEXT"]);
}

async function readNetlifyBlob(): Promise<AdminStoreState | null> {
  try {
    const { getStore } = await import("@netlify/blobs");
    const store = getStore(BLOB_STORE_NAME);
    return (await store.get(BLOB_KEY, { type: "json" })) as AdminStoreState | null;
  } catch {
    return null;
  }
}

async function writeNetlifyBlob(state: AdminStoreState): Promise<boolean> {
  try {
    const { getStore } = await import("@netlify/blobs");
    const store = getStore(BLOB_STORE_NAME);
    await store.setJSON(BLOB_KEY, state);
    return true;
  } catch {
    return false;
  }
}

function readLocalStore(): AdminStoreState | null {
  try {
    if (!existsSync(LOCAL_STORE_PATH)) return null;
    const raw = readFileSync(LOCAL_STORE_PATH, "utf8");
    return JSON.parse(raw) as AdminStoreState;
  } catch {
    return null;
  }
}

function writeLocalStore(state: AdminStoreState): void {
  const dir = dirname(LOCAL_STORE_PATH);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(LOCAL_STORE_PATH, JSON.stringify(state, null, 2), "utf8");
}

function normalizeStore(raw: AdminStoreState | null): AdminStoreState {
  const defaults = createDefaultAdminStore();
  if (!raw) return defaults;

  const mergedCapabilities = Array.isArray(raw.cms?.capabilities)
    ? raw.cms.capabilities.map((cap, idx) => {
        const def =
          defaults.cms.capabilities.find((d) => d.n === cap.n) ?? defaults.cms.capabilities[idx];
        return {
          ...def,
          ...cap,
          image: cap.image || def?.image || "",
          imageAlt: cap.imageAlt || def?.imageAlt || "",
        };
      })
    : defaults.cms.capabilities;

  const mergedServices = Array.isArray(raw.cms?.services)
    ? raw.cms.services.map((srv, idx) => {
        const def = defaults.cms.services.find((d) => d.n === srv.n) ?? defaults.cms.services[idx];
        return {
          ...def,
          ...srv,
          image: srv.image || def?.image || "",
          imageAlt: srv.imageAlt || def?.imageAlt || "",
        };
      })
    : defaults.cms.services;

  return {
    cms: {
      ...defaults.cms,
      ...(raw.cms ?? {}),
      hero: { ...defaults.cms.hero, ...(raw.cms?.hero ?? {}) },
      about: { ...defaults.cms.about, ...(raw.cms?.about ?? {}) },
      contact: { ...defaults.cms.contact, ...(raw.cms?.contact ?? {}) },
      capabilities: mergedCapabilities,
      services: mergedServices,
    },
    leads: Array.isArray(raw.leads) ? raw.leads : [],
    updatedAt: raw.updatedAt || defaults.updatedAt,
  };
}

export async function loadAdminStore(): Promise<AdminStoreState> {
  if (isNetlifyRuntime()) {
    const blobData = await readNetlifyBlob();
    if (blobData) return normalizeStore(blobData);
  }
  const localData = readLocalStore();
  return normalizeStore(localData);
}

export async function saveAdminStore(state: AdminStoreState): Promise<AdminStoreState> {
  const next: AdminStoreState = {
    ...state,
    updatedAt: new Date().toISOString(),
  };
  if (isNetlifyRuntime()) {
    const ok = await writeNetlifyBlob(next);
    if (ok) return next;
  }
  writeLocalStore(next);
  return next;
}

export async function loadPublicCmsData(): Promise<CmsData> {
  const store = await loadAdminStore();
  return store.cms;
}

export async function addLead(input: {
  name: string;
  phone?: string;
  service: string;
  details: string;
  source?: string;
}): Promise<LeadRecord> {
  const store = await loadAdminStore();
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
  await saveAdminStore({
    ...store,
    leads: [lead, ...store.leads],
  });
  return lead;
}

export async function updateLead(
  id: string,
  patch: { status?: LeadStatus; notes?: string },
): Promise<LeadRecord[]> {
  const store = await loadAdminStore();
  const nextLeads = store.leads.map((lead) =>
    lead.id === id
      ? {
          ...lead,
          ...(patch.status ? { status: patch.status } : {}),
          ...(patch.notes !== undefined ? { notes: patch.notes.slice(0, 1000) } : {}),
        }
      : lead,
  );
  const saved = await saveAdminStore({ ...store, leads: nextLeads });
  return saved.leads;
}

export async function deleteLead(id: string): Promise<LeadRecord[]> {
  const store = await loadAdminStore();
  const nextLeads = store.leads.filter((lead) => lead.id !== id);
  const saved = await saveAdminStore({ ...store, leads: nextLeads });
  return saved.leads;
}

export async function updateCmsData(cms: CmsData): Promise<CmsData> {
  const store = await loadAdminStore();
  const saved = await saveAdminStore({ ...store, cms });
  return saved.cms;
}

export async function resetCmsToDefaults(): Promise<CmsData> {
  const store = await loadAdminStore();
  const saved = await saveAdminStore({
    ...store,
    cms: createDefaultCmsData(),
  });
  return saved.cms;
}
