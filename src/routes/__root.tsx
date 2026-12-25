import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { ReloadingCurtain } from "../components/ReloadingCurtain";
import { getPublicCmsFn } from "../lib/admin-fns";
import { CmsProvider } from "../lib/cms-context";
import { DEFAULT_OG_IMAGE, SITE_URL } from "../lib/seo";
import { sanitizeHttpUrl } from "../lib/validation";
import type { CmsData } from "../data/cms-types";

const LazyCustomCursor = lazy(() =>
  import("../components/CustomCursor").then((m) => ({ default: m.CustomCursor })),
);
const LazySmoothScroll = lazy(() =>
  import("../components/SmoothScroll").then((m) => ({ default: m.SmoothScroll })),
);

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: async () => {
    try {
      return await getPublicCmsFn();
    } catch {
      return undefined;
    }
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Ultimate Graphics | Signage, Printing & Branding — Bengaluru" },
      {
        name: "description",
        content:
          "Custom signage, LED displays, vehicle branding, flex and vinyl printing, CNC and laser-cut signage in Bengaluru. 12 years of experience.",
      },
      { name: "author", content: "Ultimate Graphics" },
      { name: "theme-color", content: "#000000" },
      { name: "geo.region", content: "IN-KA" },
      { name: "geo.placename", content: "Bengaluru" },
      { name: "geo.position", content: "12.8705827;77.5660544" },
      { name: "ICBM", content: "12.8705827, 77.5660544" },
      { property: "og:locale", content: "en_IN" },
      {
        property: "og:title",
        content: "Ultimate Graphics | Signage, ACP Cladding, LED Boards & Printing — Bengaluru",
      },
      {
        property: "og:description",
        content:
          "LED sign boards, ACP cladding, metal fabrication, 3D channel letters, vehicle wraps, flex & vinyl printing in JP Nagar, Bengaluru.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Ultimate Graphics" },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "96x96" },
      { rel: "icon", href: "/logo.png", type: "image/png", sizes: "192x192" },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "apple-touch-icon", href: "/logo.png" },
      { rel: "alternate", type: "text/plain", href: "/llms.txt", title: "LLMs.txt" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function buildLocalBusinessSchema(contact?: CmsData["contact"]) {
  const sameAs = [
    sanitizeHttpUrl(contact?.instagramUrl),
    sanitizeHttpUrl(contact?.youtubeUrl),
    sanitizeHttpUrl(contact?.facebookUrl),
    sanitizeHttpUrl(contact?.pinterestUrl),
  ].filter((u): u is string => Boolean(u));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Ultimate Graphics",
        description:
          "Custom signage, LED sign boards, ACP cladding, metal fabrication, vehicle branding, and flex & vinyl printing in Bengaluru.",
        inLanguage: "en-IN",
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#localbusiness`,
        name: "Ultimate Graphics",
        foundingDate: "2014",
        founder: {
          "@type": "Person",
          name: "Syed Shazeem",
        },
        description:
          "Signage, LED sign boards, ACP cladding, metal fabrication, 3D channel letters, CNC & laser cutting, vehicle branding, and large-format flex & vinyl printing in Bengaluru.",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
          width: 192,
          height: 192,
        },
        image: DEFAULT_OG_IMAGE,
        telephone: contact?.phone || "+918050096486",
        email: contact?.email || "ultimategraphics93@gmail.com",
        priceRange: "₹₹",
        ...(sameAs.length > 0 ? { sameAs } : {}),
        address: {
          "@type": "PostalAddress",
          streetAddress:
            contact?.address || "Shop No. 1, Avalahalli Anjanapura Post, JP Nagar 9th Phase",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          postalCode: "560108",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 12.8705827,
          longitude: 77.5660544,
        },
        areaServed: [
          { "@type": "City", name: "Bengaluru" },
          { "@type": "State", name: "Karnataka" },
        ],
        knowsAbout: [
          "Signage",
          "LED Signage",
          "LED Sign Boards",
          "Neon LED Signs",
          "RGB LED Boards",
          "Backlit & Halo-Lit LED Boards",
          "ACP Cladding",
          "Steel Letter Creation",
          "Stainless Steel 3D Letters",
          "Metal Fabrication",
          "3D Channel Letters",
          "CNC Routing",
          "Laser Cutting",
          "Vehicle Branding & Wraps",
          "Flex Printing",
          "Vinyl Printing",
          "Eco-Solvent Printing",
          "Solvent Printing",
          "Outdoor Hoardings & Billboards",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Signage, Printing & Fabrication Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: "Signage & LED Displays" },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Custom Signage Fabrication & ACP Cladding",
              },
            },
            {
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: "CNC & Laser-Cut Signage" },
            },
            {
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: "Vehicle Branding & Wraps" },
            },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Flex Printing" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Vinyl Printing" } },
            {
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: "Graphics, Decals & Displays" },
            },
            {
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: "Billboard & Outdoor Advertising" },
            },
          ],
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:30",
            closes: "19:30",
          },
        ],
      },
    ],
  };
}

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          media="print"
          onLoad={(e) => {
            e.currentTarget.media = "all";
          }}
        />
        <noscript>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          />
        </noscript>
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const cmsData = Route.useLoaderData();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdmin = pathname.startsWith("/admin");
  const [enableDesktopEnhancements, setEnableDesktopEnhancements] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (finePointer && !reducedMotion) {
      setEnableDesktopEnhancements(true);
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <CmsProvider value={cmsData}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildLocalBusinessSchema(cmsData?.contact)),
          }}
        />
        <svg
          width={0}
          height={0}
          style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="ug-arrow-gradient"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="24"
              y2="24"
            >
              <stop offset="0%" stopColor="#31d6e8" />
              <stop offset="22%" stopColor="#3977ff" />
              <stop offset="43%" stopColor="#8d4dff" />
              <stop offset="64%" stopColor="#ec3e9c" />
              <stop offset="82%" stopColor="#ff4f4f" />
              <stop offset="100%" stopColor="#ff9b36" />
            </linearGradient>
          </defs>
        </svg>
        {!isAdmin ? <ReloadingCurtain /> : null}
        {!isAdmin && enableDesktopEnhancements ? (
          <Suspense fallback={null}>
            <LazySmoothScroll />
            <LazyCustomCursor />
          </Suspense>
        ) : null}
        <Outlet />
      </CmsProvider>
    </QueryClientProvider>
  );
}
