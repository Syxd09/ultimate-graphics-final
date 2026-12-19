import { createServerFn } from "@tanstack/react-start";
import { deleteCookie, getCookie, getRequestIP, setCookie } from "@tanstack/react-start/server";
import type { CmsData, LeadStatus } from "@/data/cms-types";
import {
  checkRateLimit,
  clearFailedAttempts,
  consumeWindowRateLimit,
  COOKIE_NAME,
  createSessionToken,
  normalizeClientIp,
  recordFailedAttempt,
  verifyCredentials,
  verifySessionToken,
} from "@/lib/admin-auth.server";
import {
  addLead,
  deleteLead,
  loadAdminStore,
  loadPublicCmsData,
  resetCmsToDefaults,
  updateCmsData,
  updateLead,
} from "@/lib/admin-store.server";
import { validateCmsPayload, validateLeadInput, validateLeadPatch } from "@/lib/validation";

function requireAdminSession() {
  const token = getCookie(COOKIE_NAME);
  const session = verifySessionToken(token);
  if (!session.valid) {
    throw new Error("UNAUTHORIZED");
  }
  return session;
}

export const getPublicCmsFn = createServerFn({ method: "GET" }).handler(async () => {
  return await loadPublicCmsData();
});

export const submitLeadFn = createServerFn({ method: "POST" })
  .validator(
    (data: {
      name: string;
      phone?: string;
      service: string;
      details: string;
      source?: string;
      website?: string;
    }) => validateLeadInput(data),
  )
  .handler(async ({ data }) => {
    // Honeypot triggered: silently ignore automated bot submission
    if (data.website) {
      return {
        id: `lead_ok_${Date.now()}`,
        name: data.name || "Enquiry",
        phone: "",
        service: data.service,
        details: "",
        source: data.source,
        status: "New" as const,
        notes: "",
        createdAt: new Date().toISOString(),
      };
    }

    const ip = normalizeClientIp(getRequestIP({ xForwardedFor: true }));
    const limit = consumeWindowRateLimit(`lead:${ip}`, 5, 15 * 60 * 1000);
    if (!limit.allowed) {
      throw new Error(
        `Too many enquiries sent. Please wait ${Math.ceil(limit.retryAfterSec / 60)} min or call us directly.`,
      );
    }

    return await addLead(data);
  });

export const getAdminSessionFn = createServerFn({ method: "GET" }).handler(async () => {
  const token = getCookie(COOKIE_NAME);
  return verifySessionToken(token);
});

export const adminLoginFn = createServerFn({ method: "POST" })
  .validator((data: { username: string; password: string }) => data)
  .handler(async ({ data }) => {
    const ip = normalizeClientIp(getRequestIP({ xForwardedFor: true }));
    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      return {
        ok: false as const,
        error: `Too many failed attempts. Try again in ${Math.ceil(limit.retryAfterSec / 60)} min.`,
      };
    }

    if (!verifyCredentials(data.username || "", data.password || "")) {
      recordFailedAttempt(ip);
      return { ok: false as const, error: "Invalid username or password." };
    }

    clearFailedAttempts(ip);
    const token = createSessionToken(data.username.trim());
    setCookie(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env["NODE_ENV"] === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return { ok: true as const };
  });

export const adminLogoutFn = createServerFn({ method: "POST" }).handler(async () => {
  deleteCookie(COOKIE_NAME, { path: "/" });
  return { ok: true as const };
});

export const getAdminDashboardDataFn = createServerFn({ method: "GET" }).handler(async () => {
  requireAdminSession();
  return await loadAdminStore();
});

export const saveCmsDataFn = createServerFn({ method: "POST" })
  .validator((data: CmsData) => validateCmsPayload(data))
  .handler(async ({ data }) => {
    requireAdminSession();
    return await updateCmsData(data);
  });

export const resetCmsDataFn = createServerFn({ method: "POST" }).handler(async () => {
  requireAdminSession();
  return await resetCmsToDefaults();
});

export const updateLeadFn = createServerFn({ method: "POST" })
  .validator((data: { id: string; status?: LeadStatus; notes?: string }) => validateLeadPatch(data))
  .handler(async ({ data }) => {
    requireAdminSession();
    return await updateLead(data.id, {
      ...(data.status ? { status: data.status } : {}),
      ...(data.notes !== undefined ? { notes: data.notes } : {}),
    });
  });

export const deleteLeadFn = createServerFn({ method: "POST" })
  .validator((data: { id: string }) => {
    if (!data?.id?.trim()) throw new Error("Lead ID is required.");
    return { id: data.id.trim().slice(0, 80) };
  })
  .handler(async ({ data }) => {
    requireAdminSession();
    return await deleteLead(data.id);
  });
