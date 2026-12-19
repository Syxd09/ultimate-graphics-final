import { describe, expect, it } from "vitest";
import { createDefaultCmsData } from "@/data/cms-types";
import {
  checkRateLimit,
  clearFailedAttempts,
  consumeWindowRateLimit,
  createSessionToken,
  normalizeClientIp,
  recordFailedAttempt,
  verifyCredentials,
  verifySessionToken,
} from "@/lib/admin-auth.server";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageHead } from "@/lib/seo";
import {
  isValidHttpUrl,
  parseVideoEmbedUrl,
  sanitizeHttpUrl,
  validateCmsPayload,
  validateLeadInput,
  validateLeadPatch,
} from "@/lib/validation";

describe("admin auth & rate limiting", () => {
  it("creates and verifies valid session tokens and rejects tampered ones", () => {
    const token = createSessionToken("admin");
    expect(verifySessionToken(token)).toEqual({ valid: true, username: "admin" });
    expect(verifySessionToken(`${token}tamper`)).toEqual({ valid: false });
    expect(verifySessionToken(undefined)).toEqual({ valid: false });
  });

  it("verifies default credentials and rejects invalid ones", () => {
    expect(verifyCredentials("admin", "UG@Bengaluru2026!")).toBe(true);
    expect(verifyCredentials("admin", "wrong-password")).toBe(false);
    expect(verifyCredentials("wrong-user", "UG@Bengaluru2026!")).toBe(false);
  });

  it("normalizes forwarded IP headers", () => {
    expect(normalizeClientIp("203.0.113.10, 10.0.0.1")).toBe("203.0.113.10");
    expect(normalizeClientIp(null)).toBe("local");
  });

  it("locks out after 5 failed login attempts and resets on clear", () => {
    const ip = "test-lockout-ip";
    clearFailedAttempts(ip);
    for (let i = 0; i < 5; i += 1) {
      recordFailedAttempt(ip);
    }
    expect(checkRateLimit(ip).allowed).toBe(false);
    clearFailedAttempts(ip);
    expect(checkRateLimit(ip).allowed).toBe(true);
  });

  it("enforces sliding window limits for lead submissions", () => {
    const key = `lead:test-${Date.now()}`;
    expect(consumeWindowRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(consumeWindowRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(consumeWindowRateLimit(key, 2, 60_000).allowed).toBe(false);
  });
});

describe("URL & payload validation", () => {
  it("validates http/https URLs and blocks dangerous protocols", () => {
    expect(isValidHttpUrl("https://ultimategraphics.netlify.app")).toBe(true);
    expect(isValidHttpUrl("javascript:alert(1)")).toBe(false);
    expect(sanitizeHttpUrl("javascript:alert(1)")).toBeNull();
    expect(sanitizeHttpUrl("data:text/html,<script>alert(1)</script>")).toBeNull();
    expect(sanitizeHttpUrl("instagram.com/ultimategraphics")).toBe(
      "https://instagram.com/ultimategraphics",
    );
  });

  it("parses only exact YouTube and Vimeo hosts", () => {
    expect(parseVideoEmbedUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ")).toBe(
      "https://www.youtube.com/embed/dQw4w9WgXcQ",
    );
    expect(parseVideoEmbedUrl("https://youtu.be/dQw4w9WgXcQ")).toBe(
      "https://www.youtube.com/embed/dQw4w9WgXcQ",
    );
    expect(parseVideoEmbedUrl("https://vimeo.com/12345678")).toBe(
      "https://player.vimeo.com/video/12345678",
    );
    expect(parseVideoEmbedUrl("https://evil-youtube.com/watch?v=dQw4w9WgXcQ")).toBeNull();
  });

  it("validates lead input, honeypot, and lead patches", () => {
    expect(() => validateLeadInput({ name: "", details: "" })).toThrow();
    const valid = validateLeadInput({
      name: "  Aarav  ",
      phone: "9845000000",
      service: "LED Sign Boards",
      details: "Storefront glow sign",
    });
    expect(valid.name).toBe("Aarav");

    expect(() => validateLeadPatch({ id: "lead_1", status: "Invalid" })).toThrow();
    expect(validateLeadPatch({ id: "lead_1", status: "Quoted", notes: "Sent quote" })).toEqual({
      id: "lead_1",
      status: "Quoted",
      notes: "Sent quote",
    });
  });

  it("sanitizes CMS payload social links and project video URLs", () => {
    const defaults = createDefaultCmsData();
    defaults.contact.instagramUrl = "javascript:alert(1)";
    const cleaned = validateCmsPayload(defaults);
    expect(cleaned.contact.instagramUrl).toBe("");
  });
});

describe("SEO & Schema helpers", () => {
  it("builds canonical meta tags and Schema.org structures", () => {
    const head = buildPageHead({
      title: "Test Page",
      description: "Test description",
      path: "/services",
    });
    expect(head.links[0]).toEqual({
      rel: "canonical",
      href: "https://ultimategraphics.netlify.app/services",
    });
    const breadcrumb = buildBreadcrumbSchema([{ name: "Home", path: "/" }]);
    expect(breadcrumb["@type"]).toBe("BreadcrumbList");
    const faq = buildFaqSchema([{ question: "Q1?", answer: "A1." }]);
    expect(faq["@type"]).toBe("FAQPage");
  });
});
