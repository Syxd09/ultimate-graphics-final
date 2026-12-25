import {
  CarFront,
  Layers3,
  Lightbulb,
  MoveUpRight,
  Printer,
  Ruler,
  ScanLine,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import dimensionalImage from "@/assets/dimensional-sign-project.webp";
import neonImage from "@/assets/neon-sign-project.webp";
import serviceBillboardImage from "@/assets/service-billboard-outdoor.webp";
import serviceCncLaserImage from "@/assets/service-cnc-laser.webp";
import serviceDecalsImage from "@/assets/service-decals-displays.webp";
import serviceFlexImage from "@/assets/service-flex-printing.webp";
import serviceVinylImage from "@/assets/service-vinyl-printing.webp";
import vehicleImage from "@/assets/vehicle-branding-project.webp";

export const contactInfo = {
  phone: "+918050096486",
  phoneDisplay: "080500 96486",
  whatsappNumber: "918050096486",
  email: "ultimategraphics93@gmail.com",
  instagramUrl: "",
  youtubeUrl: "",
  facebookUrl: "",
  pinterestUrl: "",
  address:
    "Shop No. 1, Avalahalli Anjanapura Post, JP Nagar 9th Phase, Bengaluru, Karnataka 560108, India",
  shortLocation: "JP Nagar 9th Phase, Bengaluru, Karnataka, India",
  coordinates: "12° 52' N — 77° 35' E",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Shop%20No.%201%2C%20Avalahalli%20Anjanapura%20Post%2C%20JP%20Nagar%209th%20Phase%2C%20Bengaluru%2C%20Karnataka%20560108%2C%20India",
};

export interface ServiceItem {
  n: string;
  slug: string;
  title: string;
  desc: string;
  longDesc: string;
  image: string;
  imageAlt: string;
  items: string;
  deliverables: string[];
  applications: string[];
  icon: LucideIcon;
}

export const services: ServiceItem[] = [
  {
    n: "01",
    slug: "signage-led-displays",
    title: "Signage & LED Displays",
    desc: "Make your location easier to find and harder to forget with custom LED signage, neon LED signs, RGB & backlit LED boards, 3D channel letters, and illuminated cabinet displays.",
    longDesc:
      "We engineer all types of LED signage and LED boards built for Bengaluru's weather and high-traffic streets. From front-lit, back-lit, and halo-lit 3D channel letters to custom neon LED signs, programmable RGB LED boards, and modular backlit cabinets, every sign is wired for uniform brightness and long service life.",
    image: neonImage,
    imageAlt:
      "Illuminated LED signage, neon LED, RGB and backlit LED boards crafted by Ultimate Graphics",
    items: "LED boards · Neon LED · RGB · Backlit & halo-lit · Channel letters",
    deliverables: [
      "3D acrylic & stainless-steel LED channel letters",
      "Front-lit, back-lit, halo-lit & RGB LED boards",
      "Custom neon LED flex & interior feature signs",
      "Backlit LED lightboxes, wayfinding & directory systems",
    ],
    applications: ["Storefronts", "Clinics & Hospitals", "Restaurants", "Corporate Lobbies"],
    icon: Lightbulb,
  },
  {
    n: "02",
    slug: "vehicle-branding-wraps",
    title: "Vehicle Branding & Wraps",
    desc: "Turn everyday journeys into moving brand visibility with vehicle graphics, custom stickers and branded wraps.",
    longDesc:
      "Your fleet travels across the city every day. We design, print, laminate, and apply weather-resistant vehicle wraps and cut-vinyl graphics that hug body contours cleanly without peeling or fading under harsh sun and monsoon rain.",
    image: vehicleImage,
    imageAlt: "Commercial van wrapped in full-color branded vinyl graphics",
    items: "Vehicle wraps · Stickering · Fleet graphics · Custom decals",
    deliverables: [
      "Full & partial commercial vehicle wraps",
      "Fleet-wide consistent branding rollouts",
      "Reflective safety & night-visibility graphics",
      "Precision-cut vinyl lettering & logos",
    ],
    applications: ["Delivery Vans", "Service Fleets", "Commercial Cars", "Food Trucks"],
    icon: CarFront,
  },
  {
    n: "03",
    slug: "flex-printing",
    title: "Flex Printing",
    desc: "Large-format printed graphics for promotions, storefronts, events and outdoor communication.",
    longDesc:
      "High-resolution large-format printing on star flex, backlit flex, and blackout media. Ideal for bold street-level visibility, seasonal campaigns, retail launches, and sturdy outdoor banners finished with reinforced eyelets and framing.",
    image: serviceFlexImage,
    imageAlt: "Wide-format industrial flex printer producing vibrant commercial banners",
    items: "Flex banners · Large-format graphics · Promotional displays",
    deliverables: [
      "Frontlit & backlit star flex banners",
      "MS-framed hoardings & shop boards",
      "Event backdrops & stage branding",
      "Roll-up standees & promo displays",
    ],
    applications: ["Retail Promotions", "Events & Expos", "Real Estate Sites", "Shop Facades"],
    icon: Printer,
  },
  {
    n: "04",
    slug: "vinyl-printing",
    title: "Vinyl Printing",
    desc: "Crisp, versatile graphics for windows, walls, surfaces and branded environments.",
    longDesc:
      "From frosted glass privacy films in modern offices to vibrant full-wall murals and laminated floor decals, our vinyl solutions transform plain surfaces into cohesive brand environments with clean edges and bubble-free application.",
    image: serviceVinylImage,
    imageAlt: "Frosted glass office partition with precision-cut vinyl branding graphics",
    items: "Vinyl graphics · Glass frosting · Plotting · Stickers",
    deliverables: [
      "Etched & frosted glass office films",
      "One-way vision window graphics",
      "Matte & gloss laminated wall wraps",
      "Custom die-cut stickers & labels",
    ],
    applications: ["Office Partitions", "Retail Windows", "Showroom Walls", "Product Packaging"],
    icon: ScanLine,
  },
  {
    n: "05",
    slug: "custom-signage-fabrication",
    title: "Custom Signage Fabrication",
    desc: "Purpose-built signage made to suit your space, dimensions, materials and brand identity.",
    longDesc:
      "When off-the-shelf templates aren't enough, our fabrication workshop builds custom structures from ACP, mild steel, brass, brushed stainless steel, and cast acrylic—tailored to your architectural proportions and mounting surface.",
    image: dimensionalImage,
    imageAlt: "3D brushed metal dimensional letters fabricated for a storefront facade",
    items: "Custom signs · Metal letters · Engraved signs · Station signs",
    deliverables: [
      "ACP cladding & structural sign frames",
      "Brushed steel, titanium & brass letters",
      "Engraved nameplates & safety plaques",
      "Pylon & totem directory structures",
    ],
    applications: ["Commercial Buildings", "Apartments & Villas", "Campuses", "Industrial Units"],
    icon: Wrench,
  },
  {
    n: "06",
    slug: "cnc-laser-cut-signage",
    title: "CNC & Laser-Cut Signage",
    desc: "Accurately cut shapes, lettering and components for distinctive signage and display work.",
    longDesc:
      "Computer-controlled routing and laser cutting ensure razor-sharp edges, tight tolerances, and repeatable precision across acrylic, MDF, WPC, aluminum composite, and sheet metal—whether for a single bespoke emblem or bulk architectural letters.",
    image: serviceCncLaserImage,
    imageAlt: "CNC and laser cutter shaping 3D metal and acrylic signage letters",
    items: "CNC routing · Metal laser cutting · Cut lettering",
    deliverables: [
      "Precision laser-cut acrylic & metal logos",
      "2D & 3D CNC-routed decorative panels",
      "Stencil-cut illuminated fascia plates",
      "Custom display stands & cutouts",
    ],
    applications: [
      "Interior Feature Walls",
      "Boutique Signage",
      "Architectural Jali",
      "Reception Desks",
    ],
    icon: Ruler,
  },
  {
    n: "07",
    slug: "graphics-decals-displays",
    title: "Graphics, Decals & Displays",
    desc: "Branded visual details that bring consistency to products, spaces and customer touchpoints.",
    longDesc:
      "Every touchpoint reinforces trust. We produce crisp sunboard mounts, point-of-sale displays, custom decals, and print collateral so your in-store and hand-held materials match the quality of your main signage.",
    image: serviceDecalsImage,
    imageAlt: "Custom die-cut stickers, sunboard counter displays, and branded print cards",
    items: "Graphics · Decals · Sun board · Business cards",
    deliverables: [
      "Foam-board & sunboard mounted displays",
      "Point-of-sale & counter branding",
      "Equipment & asset identification decals",
      "Business cards & print stationery",
    ],
    applications: ["Retail Counters", "Cafes & Studios", "Trade Shows", "Corporate Kits"],
    icon: Layers3,
  },
  {
    n: "08",
    slug: "billboard-outdoor-advertising",
    title: "Billboard & Outdoor Advertising",
    desc: "High-visibility outdoor communication designed around the viewing distance, location and message.",
    longDesc:
      "Outdoor media has seconds to register. We plan typography scale, contrast, and structural durability around real viewing distances and traffic angles—delivering hoardings, pole kiosks, and rooftop displays that command attention.",
    image: serviceBillboardImage,
    imageAlt: "Illuminated commercial roadside billboard and architectural pylon sign at dusk",
    items: "Outdoor displays · Billboard graphics · Flex signage",
    deliverables: [
      "Highway & arterial hoarding graphics",
      "Rooftop & facade-mounted sign structures",
      "Weatherproof backlit outdoor boxes",
      "Site-surveyed directional totems",
    ],
    applications: ["Highways & Junctions", "Commercial Plazas", "Showrooms", "Property Launches"],
    icon: MoveUpRight,
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  alt: string;
  size: "wide" | "tall";
  summary: string;
  materials: string;
  scope: string;
  gallery?: string[];
  videos?: string[];
  placeholder?: boolean;
}

export const projects: ProjectItem[] = [
  {
    id: "01",
    title: "On the move",
    category: "Vehicle branding",
    year: "UG / 2026",
    image: vehicleImage,
    alt: "Custom full commercial vehicle branding wrap produced by Ultimate Graphics in Bengaluru",
    size: "wide",
    summary:
      "Full commercial fleet wrap engineered with UV-laminated cast vinyl for crisp legibility at street speed and long-term weather durability.",
    materials: "Cast print vinyl + matte UV overlaminate",
    scope: "Layout adaptation, print production & contour installation",
    placeholder: true,
  },
  {
    id: "02",
    title: "Built to be seen",
    category: "Dimensional signage",
    year: "UG / 2026",
    image: dimensionalImage,
    alt: "3D architectural dimensional signage lettering fabricated by Ultimate Graphics",
    size: "tall",
    summary:
      "Architectural 3D fabricated lettering mounted onto a textured facade, balancing daytime shadow depth with clean structural anchoring.",
    materials: "CNC-routed acrylic, brushed SS returns & concealed studs",
    scope: "Site survey, fabrication & elevation mounting",
    placeholder: true,
  },
  {
    id: "03",
    title: "After dark",
    category: "Illuminated signage",
    year: "UG / 2026",
    image: neonImage,
    alt: "Illuminated LED and neon night signage crafted by Ultimate Graphics in Bengaluru",
    size: "tall",
    summary:
      "High-contrast illuminated night signage crafted for evening visibility, featuring uniform LED diffusion and weather-sealed power routing.",
    materials: "Laser-cut acrylic face, aluminum channel & IP67 LED modules",
    scope: "Lighting layout, electrical assembly & night testing",
    placeholder: true,
  },
];

export interface ProcessStep {
  n: string;
  title: string;
  copy: string;
  detail: string;
  clientInput: string;
  output: string;
}

export const processSteps: ProcessStep[] = [
  {
    n: "01",
    title: "Discover",
    copy: "We understand your space, audience, brand and what the finished sign needs to achieve.",
    detail:
      "Every site has unique viewing angles, ambient lighting, and mounting constraints. We start with a practical conversation and site assessment so nothing is guessed.",
    clientInput: "Brand guidelines, site photos or location pin, and rough dimensions.",
    output: "Clear brief, material recommendations, and transparent estimate.",
  },
  {
    n: "02",
    title: "Design",
    copy: "We shape the idea into a practical direction, considering scale, materials and visibility.",
    detail:
      "We translate your brand into real-world proportions—checking letter thickness, contrast ratios, illumination spread, and structural feasibility before cutting a single sheet.",
    clientInput: "Feedback on layout, typography scale, and finish preferences.",
    output: "Production-ready artwork, material specs, and sign-off proof.",
  },
  {
    n: "03",
    title: "Produce",
    copy: "Printing and fabrication bring the approved direction into physical form.",
    detail:
      "Inside our Bengaluru workshop, large-format printers, CNC routers, laser cutters, and fabrication benches work in sequence with strict quality checks on colour and wiring.",
    clientInput: "Approval of proof and material sample if required.",
    output: "Finished, tested signage or print graphics packed for transit.",
  },
  {
    n: "04",
    title: "Install",
    copy: "The finished work is delivered and installed with attention to fit and finish.",
    detail:
      "Our installation crew handles safe rigging, level alignment, concealed wiring, and surface finishing—leaving your storefront, vehicle, or interior clean and ready.",
    clientInput: "Site access window and power point availability for lit signs.",
    output: "Installed, inspected signage built to last.",
  },
];

export interface CapabilityItem {
  n: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  image: string;
  imageAlt: string;
  specs: string[];
  icon: LucideIcon;
}

export const capabilities: CapabilityItem[] = [
  {
    n: "01",
    title: "Print & graphics",
    shortDesc: "Large-format output, vinyl graphics, plotting and branded surfaces.",
    longDesc:
      "Colour-calibrated eco-solvent and UV large-format printing paired with precision vinyl plotting and protective lamination for indoor and outdoor longevity.",
    image: serviceFlexImage,
    imageAlt: "Large-format commercial printing and graphic production in Bengaluru",
    specs: ["High-DPI large-format print", "Contour vinyl plotting", "Matte & gloss UV lamination"],
    icon: Printer,
  },
  {
    n: "02",
    title: "Cut & fabrication",
    shortDesc: "CNC routing, metal laser work, lettering and custom sign construction.",
    longDesc:
      "In-house routing, laser cutting, bending, and structural framing across acrylic, ACP, mild steel, and stainless steel for crisp edges and rigid builds.",
    image: serviceCncLaserImage,
    imageAlt: "CNC routing and metal laser cutting of custom 3D signage letters",
    specs: [
      "CNC & laser precision cutting",
      "3D channel & metal fabrication",
      "ACP & structural subframes",
    ],
    icon: Ruler,
  },
  {
    n: "03",
    title: "Light & visibility",
    shortDesc: "Illuminated signage and display solutions designed to be seen.",
    longDesc:
      "Uniform LED module spacing, weather-rated power supplies, and optical acrylic diffusion engineered for even glow without hotspots.",
    image: neonImage,
    imageAlt: "Illuminated LED channel signage glowing evenly at night",
    specs: ["IP65/IP67 LED modules", "Front-lit, halo & edge-lit", "Thermal & power-safe wiring"],
    icon: Lightbulb,
  },
  {
    n: "04",
    title: "On-site installation",
    shortDesc: "Coordinated delivery and installation for a clean, considered result.",
    longDesc:
      "Experienced installation teams equipped for facade mounting, glass film application, vehicle wrapping, and clean site handover across Bengaluru.",
    image: dimensionalImage,
    imageAlt: "Installed architectural dimensional signage mounted cleanly on a building facade",
    specs: [
      "Laser-leveled facade mounting",
      "Bubble-free vinyl & wrap fitting",
      "Post-install illumination check",
    ],
    icon: Wrench,
  },
];

export const companyValues = [
  {
    n: "01",
    title: "Built for real conditions",
    copy: "Bengaluru sun, dust, and monsoon rain test every material. We spec substrates, adhesives, and LEDs that hold their finish long after installation day.",
  },
  {
    n: "02",
    title: "Craft without guesswork",
    copy: "Twelve years on the shop floor means we know how typography scales at 50 feet, how acrylic diffuses light, and how frames stay true on uneven walls.",
  },
  {
    n: "03",
    title: "Single-partner accountability",
    copy: "Design, print, cutting, wiring, and installation happen under one coordinated roof—eliminating handoff delays and mismatched finishes.",
  },
];
