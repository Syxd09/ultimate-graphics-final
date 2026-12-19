import { createFileRoute } from "@tanstack/react-router";
import { loadPublicCmsData } from "@/lib/admin-store.server";
import { SITE_URL } from "@/lib/seo";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const cms = await loadPublicCmsData();
        const today = new Date().toISOString().slice(0, 10);

        const staticUrls = [
          { path: "/", changefreq: "weekly", priority: "1.0", withImage: true },
          { path: "/services", changefreq: "weekly", priority: "0.95", withImage: true },
          { path: "/work", changefreq: "weekly", priority: "0.85", withImage: true },
          { path: "/capabilities", changefreq: "monthly", priority: "0.85", withImage: false },
          { path: "/about", changefreq: "monthly", priority: "0.8", withImage: false },
          { path: "/process", changefreq: "monthly", priority: "0.75", withImage: false },
          { path: "/contact", changefreq: "monthly", priority: "0.9", withImage: false },
          { path: "/journal", changefreq: "weekly", priority: "0.9", withImage: false },
        ];

        const serviceUrls = cms.services.map((s) => ({
          path: `/services/${encodeURIComponent(s.slug)}`,
          changefreq: "monthly",
          priority: "0.9",
          withImage: false,
        }));

        const workUrls = cms.projects.map((p) => ({
          path: `/work/${encodeURIComponent(p.id)}`,
          changefreq: "monthly",
          priority: "0.75",
          withImage: false,
        }));

        const journalUrls = cms.journalPosts.map((post) => ({
          path: `/journal/${encodeURIComponent(post.slug)}`,
          changefreq: "monthly",
          priority: "0.8",
          withImage: false,
          lastmod: post.publishedAt?.slice(0, 10) || today,
        }));

        const allUrls = [...staticUrls, ...serviceUrls, ...workUrls, ...journalUrls];

        const entries = allUrls
          .map((item) => {
            const loc = item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`;
            const lastmod =
              "lastmod" in item && typeof item.lastmod === "string" && item.lastmod
                ? item.lastmod
                : today;
            const imageBlock = item.withImage
              ? `\n    <image:image>\n      <image:loc>${SITE_URL}/og-image.jpg</image:loc>\n      <image:title>Ultimate Graphics — Signage, Printing, Branding &amp; Fabrication in Bengaluru</image:title>\n    </image:image>`
              : "";
            return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${escapeXml(lastmod)}</lastmod>\n    <changefreq>${item.changefreq}</changefreq>\n    <priority>${item.priority}</priority>${imageBlock}\n  </url>`;
          })
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset\n  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"\n>\n${entries}\n</urlset>`;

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
