import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "ug_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 1000 * 60 * 15; // 15 minutes

const failedAttempts = new Map<string, { count: number; lockedUntil: number }>();
const bucketAttempts = new Map<string, { count: number; resetAt: number }>();

const globalForAuth = globalThis as typeof globalThis & {
  __ugEphemeralSecret?: string;
  __ugWarnedMissingEnv?: boolean;
};

function getEphemeralSecret(): string {
  if (!globalForAuth.__ugEphemeralSecret) {
    globalForAuth.__ugEphemeralSecret = randomBytes(32).toString("hex");
  }
  return globalForAuth.__ugEphemeralSecret;
}

function getAdminCredentials() {
  const envUser = process.env["ADMIN_USERNAME"]?.trim();
  const envPass = process.env["ADMIN_PASSWORD"]?.trim();
  const envSecret = process.env["ADMIN_SESSION_SECRET"]?.trim();

  if (
    process.env["NODE_ENV"] === "production" &&
    !process.env["VITEST"] &&
    (!envPass || !envSecret) &&
    !globalForAuth.__ugWarnedMissingEnv
  ) {
    globalForAuth.__ugWarnedMissingEnv = true;
    console.warn(
      "[security] ADMIN_PASSWORD or ADMIN_SESSION_SECRET is not set. Configure both in your hosting environment variables.",
    );
  }

  return {
    username: envUser || "admin",
    password: envPass || "UG@Bengaluru2026!",
    secret: envSecret || getEphemeralSecret(),
  };
}

export function normalizeClientIp(rawIp?: string | null): string {
  if (!rawIp) return "local";
  const first = rawIp.split(",")[0]?.trim() || "local";
  return first.slice(0, 64);
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

function signPayload(payloadB64: string, secret: string): string {
  return createHmac("sha256", secret).update(payloadB64).digest("base64url");
}

export function checkRateLimit(key: string): { allowed: boolean; retryAfterSec: number } {
  const entry = failedAttempts.get(key);
  if (!entry) return { allowed: true, retryAfterSec: 0 };
  const now = Date.now();
  if (entry.lockedUntil > now) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.lockedUntil - now) / 1000) };
  }
  if (entry.lockedUntil !== 0 && entry.lockedUntil <= now) {
    failedAttempts.delete(key);
  }
  return { allowed: true, retryAfterSec: 0 };
}

export function consumeWindowRateLimit(
  bucketKey: string,
  maxRequests: number,
  windowMs: number,
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = bucketAttempts.get(bucketKey);
  if (!entry || entry.resetAt <= now) {
    bucketAttempts.set(bucketKey, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (entry.count >= maxRequests) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  entry.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function recordFailedAttempt(key: string): void {
  const current = failedAttempts.get(key) ?? { count: 0, lockedUntil: 0 };
  const nextCount = current.count + 1;
  failedAttempts.set(key, {
    count: nextCount,
    lockedUntil: nextCount >= MAX_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0,
  });
}

export function clearFailedAttempts(key: string): void {
  failedAttempts.delete(key);
}

export function verifyCredentials(username: string, password: string): boolean {
  const creds = getAdminCredentials();
  return safeEqual(username.trim(), creds.username) && safeEqual(password, creds.password);
}

export function createSessionToken(username: string): string {
  const { secret } = getAdminCredentials();
  const payload = Buffer.from(
    JSON.stringify({ u: username, exp: Date.now() + SESSION_TTL_MS }),
    "utf8",
  ).toString("base64url");
  const sig = signPayload(payload, secret);
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): {
  valid: boolean;
  username?: string;
} {
  if (!token) return { valid: false };
  const parts = token.split(".");
  if (parts.length !== 2) return { valid: false };
  const [payloadB64, sig] = parts;
  if (!payloadB64 || !sig) return { valid: false };

  const { secret } = getAdminCredentials();
  const expectedSig = signPayload(payloadB64, secret);
  if (!safeEqual(sig, expectedSig)) return { valid: false };

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8")) as {
      u?: string;
      exp?: number;
    };
    if (!parsed.u || !parsed.exp || Date.now() > parsed.exp) {
      return { valid: false };
    }
    return { valid: true, username: parsed.u };
  } catch {
    return { valid: false };
  }
}

export function parseCookieHeader(cookieHeader: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    out[k] = decodeURIComponent(v);
  }
  return out;
}

export function buildSessionCookie(token: string, maxAgeSec = SESSION_TTL_MS / 1000): string {
  const isProd = process.env["NODE_ENV"] === "production";
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${Math.floor(maxAgeSec)}`,
  ];
  if (isProd) parts.push("Secure");
  return parts.join("; ");
}

export function buildClearSessionCookie(): string {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

export { COOKIE_NAME };
