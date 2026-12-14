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
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import { CustomCursor } from "../components/CustomCursor";
import { ReloadingCurtain } from "../components/ReloadingCurtain";
import { SmoothScroll } from "../components/SmoothScroll";
import { getPublicCmsFn } from "../lib/admin-fns";
import { CmsProvider } from "../lib/cms-context";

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
          "Custom signage, LED displays, vehicle branding, flex and vinyl printing, CNC and laser-cut signage in Bengaluru. 16 years of experience.",
      },
      { name: "author", content: "Ultimate Graphics" },
      { property: "og:title", content: "Ultimate Graphics | We create, we illuminate." },
      {
        property: "og:description",
        content: "Signage, printing, branding and fabrication in Bengaluru, India.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Ultimate Graphics" },
      { property: "og:image", content: "https://ultimate-graphics.netlify.app/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://ultimate-graphics.netlify.app/og-image.jpg" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Ultimate Graphics",
  url: "https://ultimate-graphics.netlify.app",
  image: "https://ultimate-graphics.netlify.app/og-image.jpg",
  telephone: "+918050093019",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Shop No. 1, Avalahalli Anjanapura Post, JP Nagar 9th Phase",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560108",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 12.8667,
    longitude: 77.5833,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:30",
      closes: "19:30",
    },
  ],
};

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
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

  return (
    <QueryClientProvider client={queryClient}>
      <CmsProvider value={cmsData}>
        <svg
          width={0}
          height={0}
          style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ug-arrow-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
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
        {!isAdmin ? <SmoothScroll /> : null}
        {!isAdmin ? <CustomCursor /> : null}
        <Outlet />
      </CmsProvider>
    </QueryClientProvider>
  );
}
