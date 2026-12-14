import { createServerFn } from "@tanstack/react-start";
import { deleteCookie, getCookie, getRequestIP, setCookie } from "@tanstack/react-start/server";
import type { CmsData, LeadStatus } from "@/data/cms-types";
import {
  checkRateLimit,
  clearFailedAttempts,
  COOKIE_NAME,
  createSessionToken,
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
  .inputValidator(
    (data: { name: string; phone?: string; service: string; details: string; source?: string }) =>
      data,
  )
  .handler(async ({ data }) => {
    if (!data.name?.trim() || !data.details?.trim()) {
      throw new Error("Name and project details are required.");
    }
    return await addLead(data);
  });

export const getAdminSessionFn = createServerFn({ method: "GET" }).handler(async () => {
  const token = getCookie(COOKIE_NAME);
  return verifySessionToken(token);
});

export const adminLoginFn = createServerFn({ method: "POST" })
  .inputValidator((data: { username: string; password: string }) => data)
  .handler(async ({ data }) => {
    const ip = getRequestIP({ xForwardedFor: true }) || "local";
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
  .inputValidator((data: CmsData) => data)
  .handler(async ({ data }) => {
    requireAdminSession();
    return await updateCmsData(data);
  });

export const resetCmsDataFn = createServerFn({ method: "POST" }).handler(async () => {
  requireAdminSession();
  return await resetCmsToDefaults();
});

export const updateLeadFn = createServerFn({ method: "POST" })
  .inputValidator((data: { id: string; status?: LeadStatus; notes?: string }) => data)
  .handler(async ({ data }) => {
    requireAdminSession();
    return await updateLead(data.id, {
      ...(data.status ? { status: data.status } : {}),
      ...(data.notes !== undefined ? { notes: data.notes } : {}),
    });
  });

export const deleteLeadFn = createServerFn({ method: "POST" })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    requireAdminSession();
    return await deleteLead(data.id);
  });
