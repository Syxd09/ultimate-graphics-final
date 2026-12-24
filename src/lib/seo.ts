const envSiteUrl =
  (typeof process !== "undefined" ? process.env["VITE_SITE_URL"] : undefined) ||
  (import.meta as { env?: Record<string, string | undefined> }).env?.["VITE_SITE_URL"];

export const SITE_URL = (envSiteUrl?.trim() || "https://ultimategraphics.netlify.app").replace(
  /\/+$/,
  "",
);
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

interface PageHeadOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  type?: "website" | "article";
  image?: string;
}

export function buildPageHead({
  title,
  description,
  path,
  keywords,
  type = "website",
  image = DEFAULT_OG_IMAGE,
}: PageHeadOptions) {
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  const resolvedImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  const meta = [
    { title },
    { name: "description", content: description },
    ...(keywords ? [{ name: "keywords", content: keywords }] : []),
    {
      name: "robots",
      content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { property: "og:type", content: type },
    { property: "og:site_name", content: "Ultimate Graphics" },
    { property: "og:locale", content: "en_IN" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: resolvedImage },
    ...(image === DEFAULT_OG_IMAGE
      ? [
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
        ]
      : []),
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: resolvedImage },
  ];

  return {
    meta,
    links: [{ rel: "canonical", href: url }],
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
