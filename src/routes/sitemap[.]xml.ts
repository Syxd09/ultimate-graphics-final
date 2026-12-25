import { createFileRoute } from "@tanstack/react-router";
import { loadPublicCmsData } from "@/lib/admin-store.server";
import { SITE_URL } from "@/lib/seo";

const CONTENT_LASTMOD = "2026-12-25";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function resolveCanonicalOrigin(requestUrl: string): string {
  try {
    const reqOrigin = new URL(requestUrl).origin;
    const configured = new URL(SITE_URL);
    // If the live request is on www.ultimategraphics.in while env is non-www (or vice versa),
    // align sitemap <loc> with the served canonical host to avoid redirect-hop mismatches.
    if (
      reqOrigin !== configured.origin &&
      reqOrigin.replace("://www.", "://") === configured.origin.replace("://www.", "://")
    ) {
      return reqOrigin;
    }
  } catch {
    // fallback to SITE_URL
  }
  return SITE_URL;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const cms = await loadPublicCmsData();
        const origin = resolveCanonicalOrigin(request.url);

        const staticUrls = [
          { path: "/", lastmod: CONTENT_LASTMOD },
          { path: "/services", lastmod: CONTENT_LASTMOD },
          { path: "/work", lastmod: CONTENT_LASTMOD },
          { path: "/capabilities", lastmod: CONTENT_LASTMOD },
          { path: "/about", lastmod: "2026-12-21" },
          { path: "/process", lastmod: "2026-12-19" },
          { path: "/contact", lastmod: "2026-12-22" },
          { path: "/journal", lastmod: CONTENT_LASTMOD },
        ];

        const serviceUrls = cms.services.map((s) => ({
          path: `/services/${encodeURIComponent(s.slug)}`,
          lastmod: CONTENT_LASTMOD,
        }));

        const workUrls = cms.projects.map((p) => ({
          path: `/work/${encodeURIComponent(p.id)}`,
          lastmod: "2026-12-19",
        }));

        const journalUrls = cms.journalPosts.map((post) => ({
          path: `/journal/${encodeURIComponent(post.slug)}`,
          lastmod: post.publishedAt?.slice(0, 10) || CONTENT_LASTMOD,
        }));

        const allUrls = [...staticUrls, ...serviceUrls, ...workUrls, ...journalUrls];

        const entries = allUrls
          .map((item) => {
            const loc = item.path === "/" ? `${origin}/` : `${origin}${item.path}`;
            return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${escapeXml(item.lastmod)}</lastmod>\n  </url>`;
          })
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`;

        return new Response(xml, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
