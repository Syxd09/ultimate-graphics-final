import { createFileRoute, notFound } from "@tanstack/react-router";
import { WorkShowcase } from "@/components/WorkShowcase";
import { projects as defaultProjects } from "@/data/site-data";
import { getPublicCmsFn } from "@/lib/admin-fns";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/seo";

function resolveOgImage(imagePath: string): string {
  if (!imagePath || imagePath.startsWith("data:")) {
    return `${SITE_URL}/og-image.jpg`;
  }
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }
  return `${SITE_URL}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;
}

export const Route = createFileRoute("/work/$id")({
  loader: async ({ params }) => {
    try {
      const cms = await getPublicCmsFn();
      const found = cms.projects.find((p) => p.id === params.id);
      if (found) return found;
    } catch {
      // fallback to static defaults
    }
    const fallback = defaultProjects.find((p) => p.id === params.id);
    if (!fallback) throw notFound();
    return fallback;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Selected Work | Ultimate Graphics" }] };
    }
    const pageUrl = `${SITE_URL}/work/${encodeURIComponent(loaderData.id)}`;
    const ogImage = resolveOgImage(loaderData.image);
    const title = `${loaderData.title} — ${loaderData.category} | Ultimate Graphics`;
    const description = `${loaderData.summary} (${loaderData.materials})`;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        {
          name: "robots",
          content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
        },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "Ultimate Graphics" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: ogImage },
        { property: "og:url", content: pageUrl },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: ogImage },
      ],
      links: [{ rel: "canonical", href: pageUrl }],
    };
  },
  component: WorkDetailPage,
});

function WorkDetailPage() {
  const project = Route.useLoaderData();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Our Work", path: "/work" },
    { name: project.title, path: `/work/${encodeURIComponent(project.id)}` },
  ]);
  const workSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: `${project.summary} Materials: ${project.materials}.`,
    genre: project.category,
    url: `${SITE_URL}/work/${encodeURIComponent(project.id)}`,
    creator: { "@id": `${SITE_URL}/#localbusiness` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([workSchema, breadcrumbSchema]) }}
      />
      <WorkShowcase initialProjectId={project.id} />
    </>
  );
}
