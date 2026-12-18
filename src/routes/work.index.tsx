import { createFileRoute } from "@tanstack/react-router";
import { WorkShowcase } from "@/components/WorkShowcase";
import { buildBreadcrumbSchema, buildPageHead, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/work/")({
  head: () =>
    buildPageHead({
      title: "Selected Work & Signage Portfolio | Ultimate Graphics — Bengaluru",
      description:
        "Explore completed projects across commercial vehicle branding, 3D dimensional signage, ACP cladding, and illuminated LED displays by Ultimate Graphics in Bengaluru.",
      path: "/work",
      keywords:
        "signage portfolio Bengaluru, LED sign board projects, vehicle branding portfolio, ACP cladding work JP Nagar, 3D channel letters Bengaluru",
    }),
  component: WorkIndexPage,
});

function WorkIndexPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Selected Work", path: "/work" },
  ]);
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Selected Signage, Branding & Fabrication Work — Ultimate Graphics",
    url: `${SITE_URL}/work`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, collectionSchema]) }}
      />
      <WorkShowcase />
    </>
  );
}
