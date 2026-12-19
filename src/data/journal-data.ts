import dimensionalImage from "@/assets/dimensional-sign-project.webp";
import neonImage from "@/assets/neon-sign-project.webp";
import vehicleImage from "@/assets/vehicle-branding-project.webp";

export interface JournalPost {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    body: string[];
  }[];
}

export const journalPosts: JournalPost[] = [
  {
    slug: "front-lit-back-lit-halo-lit-led-signage-bengaluru",
    title:
      "Front-Lit, Back-Lit & Halo-Lit LED Signage: Choosing the Right Glow for Your Storefront",
    category: "Illuminated Signage",
    publishedAt: "2026-12-01",
    readTime: "5 min read",
    excerpt:
      "A practical breakdown of 3D channel letter illumination styles, acrylic grades, and IP67 LED spacing for Bengaluru storefronts.",
    image: neonImage,
    imageAlt: "Illuminated LED channel signage crafted by Ultimate Graphics in Bengaluru",
    keyTakeaways: [
      "Front-lit acrylic letters maximize readability from 50+ feet on busy arterial roads.",
      "Halo-lit brushed steel letters create architectural depth on textured ACP or stone facades.",
      "IP65/IP67 waterproof LED modules and sealed power routing prevent monsoon dimming.",
    ],
    sections: [
      {
        heading: "1. Front-Lit 3D Channel Letters for Street Visibility",
        body: [
          "When your shop faces fast-moving traffic on roads like Bannerghatta Road or JP Nagar, raw legibility comes first. Front-lit letters pair a solid aluminum or stainless-steel return with a cast opal-acrylic face that diffuses light evenly without visible LED hotspots.",
          "Using 3mm–4mm cast acrylic instead of extruded sheet prevents yellowing under harsh UV exposure over multi-year runs.",
        ],
      },
      {
        heading: "2. Halo-Lit (Reverse-Lit) Signage for Architectural Contrast",
        body: [
          "Halo-lit letters mount slightly off the wall on concealed standoffs so LED modules cast a warm or cool ring onto the facade behind the letter. This works best on matte dark ACP, concrete, or wood-textured cladding where the background surface reflects soft light cleanly.",
        ],
      },
      {
        heading: "3. Wiring & Power Supply Placement for Monsoon Durability",
        body: [
          "Most premature sign failures happen at transformer joints, not the LEDs themselves. We spec IP67-rated modules, drip-looped concealed wiring, and ventilated power-supply boxes mounted away from direct water runoff.",
        ],
      },
    ],
  },
  {
    slug: "vehicle-wraps-vs-cut-vinyl-graphics-durability",
    title: "Full Vehicle Wraps vs. Cut-Vinyl Fleet Graphics: What Lasts Longer in Sun & Monsoon",
    category: "Vehicle Branding",
    publishedAt: "2026-11-22",
    readTime: "4 min read",
    excerpt:
      "How to pick between full cast-vinyl wraps and precision-plotted fleet decals based on vehicle curves, budget, and 3–5 year outdoor life.",
    image: vehicleImage,
    imageAlt: "Commercial fleet vehicle branding wrap installed by Ultimate Graphics",
    keyTakeaways: [
      "Cast vinyl conforms to deep body channels and rivets without lifting.",
      "UV overlamination protects printed inks from fading and high-pressure washes.",
      "Cut-vinyl lettering offers high contrast and fast panel replacement for service fleets.",
    ],
    sections: [
      {
        heading: "1. Cast vs. Calendered Vinyl Around Curves",
        body: [
          "Delivery vans and commercial vehicles have recessed panels, door handles, and wheel arches. Cast vinyl is manufactured in a relaxed state so it wraps around compound curves cleanly without shrinking back over time.",
        ],
      },
      {
        heading: "2. Why UV Overlamination Is Non-Negotiable",
        body: [
          "Unlaminated digital prints fade quickly in Bengaluru's afternoon sun and scuff during routine washes. Pairing high-resolution eco-solvent print with a matte or gloss UV laminate adds abrasion resistance and keeps brand colours consistent across your fleet.",
        ],
      },
    ],
  },
  {
    slug: "cnc-routing-vs-metal-laser-cutting-3d-signage",
    title: "CNC Routing vs. Metal Laser Cutting for Custom 3D Shop Letters",
    category: "Fabrication",
    publishedAt: "2026-11-12",
    readTime: "5 min read",
    excerpt:
      "Understanding when to use CNC routing for thick acrylic and ACP, and when fiber-laser cutting delivers sharper brushed steel and brass edges.",
    image: dimensionalImage,
    imageAlt: "3D CNC-routed and laser-cut dimensional signage by Ultimate Graphics",
    keyTakeaways: [
      "CNC routing handles thick cast acrylic (up to 25mm+), ACP grooving, and WPC jali panels.",
      "Fiber laser cutting produces mirror-clean edges on stainless steel, mild steel, and brass.",
      "Combining laser-cut metal faces with CNC-routed acrylic diffusers creates layered depth.",
    ],
    sections: [
      {
        heading: "1. Where CNC Routing Shines",
        body: [
          "For bold dimensional acrylic letters, ACP tray folding, and multi-depth decorative panels, CNC routing gives exact step-cuts and clean V-grooves that fold into rigid sign boxes without visible corner seams.",
        ],
      },
      {
        heading: "2. Precision Metal Laser Cutting",
        body: [
          "When a reception wall or building facade calls for fine serifs, intricate emblems, or brushed 304 stainless steel and brass plaques, fiber laser cutting holds tight tolerances with zero burring.",
        ],
      },
    ],
  },
  {
    slug: "viewing-distance-letter-height-storefront-signage",
    title: "Viewing Distance & Letter Height: Why Most Storefront Signs Are Hard to Read",
    category: "Signage Design",
    publishedAt: "2026-11-02",
    readTime: "4 min read",
    excerpt:
      "A simple rule of thumb for sizing fascia typography, stroke weight, and contrast ratios so passing traffic reads your brand in under two seconds.",
    image: dimensionalImage,
    imageAlt: "High-contrast storefront dimensional lettering scaled for street visibility",
    keyTakeaways: [
      "Allow roughly 1 inch of letter height per 10 feet of viewing distance.",
      "Avoid ultra-thin hairlines on illuminated signs—light halation blurs thin strokes at night.",
      "High foreground-to-background contrast outperforms decorative fonts every time.",
    ],
    sections: [
      {
        heading: "1. The 1-Inch-per-10-Feet Rule",
        body: [
          "A driver passing your storefront 100 feet away needs letters at least 10 inches tall to read your primary name effortlessly. Cramming taglines and phone numbers onto the main fascia shrinks the brand name below readable scale.",
        ],
      },
      {
        heading: "2. Nighttime Halation & Stroke Weight",
        body: [
          "Bright LED faces naturally bloom slightly at night. Medium-to-bold geometric typefaces with open counters stay crisp after dark, whereas ultra-thin scripts tend to merge together from across the street.",
        ],
      },
    ],
  },
];

export function getJournalPost(slug: string): JournalPost | undefined {
  return journalPosts.find((post) => post.slug === slug);
}
