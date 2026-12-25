import type { CmsServiceItem } from "./cms-types";

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceSpec {
  label: string;
  value: string;
}

export interface ServiceSection {
  heading: string;
  body: string;
}

export interface ServiceSeoDetails {
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  heroTag: string;
  turnaround: string;
  durability: string;
  idealFor: string;
  overviewSections: ServiceSection[];
  specs: ServiceSpec[];
  faqs: ServiceFaq[];
}

export const serviceSeoMap: Record<string, ServiceSeoDetails> = {
  "signage-led-displays": {
    seoTitle:
      "LED Signage, Neon LED, RGB & Backlit LED Sign Boards in Bengaluru | Ultimate Graphics",
    seoDescription:
      "Custom LED signage, neon LED signs, RGB LED boards, backlit & halo-lit 3D channel letters, glow sign boards, and ACP LED boards fabricated and installed in Bengaluru.",
    keywords:
      "LED signage Bengaluru, LED sign board Bengaluru, neon LED signs Bengaluru, RGB LED board, backlit LED sign board, halo lit LED sign board, front lit 3D channel letters, glow sign board Bengaluru, ACP LED sign board, acrylic neon LED sign JP Nagar",
    heroTag: "LED BOARDS · NEON LED · RGB & BACKLIT SIGNAGE",
    turnaround: "5 – 8 working days",
    durability: "IP67 waterproof LEDs · 2-year electrical warranty",
    idealFor: "Retail storefronts, clinics, restaurants, showrooms & corporate lobbies",
    overviewSections: [
      {
        heading: "Engineered for Day & Night Street Visibility",
        body: "An illuminated sign has to look crisp in harsh afternoon sunlight and glow evenly after dark without hotspots. We fabricate 3D acrylic, stainless-steel, and aluminum channel letters paired with high-lumen IP67 LED modules and branded Mean Well or equivalent constant-voltage power supplies.",
      },
      {
        heading: "Front-Lit, Back-Lit Halo, RGB & Neon LED Options",
        body: "Whether your brand calls for bold front-lit acrylic letters on an ACP fascia, warm architectural halo-lit stainless steel, dynamic RGB color-changing LED boards, backlit lightboxes, or custom neon LED flex signs, our workshop handles routing, bending, wiring, and weather-sealed assembly in-house.",
      },
      {
        heading: "Structural Mounting & Clean Concealed Wiring",
        body: "Every exterior board is engineered around your facade—mounted onto MS square-tube subframes, ACP cladding, or glass mullions with concealed waterproof conduits, timer/photocell support, and neat silicon sealing against Bengaluru monsoon rain.",
      },
    ],
    specs: [
      { label: "Face Material", value: "3mm – 5mm Cast Acrylic (UV-stabilized)" },
      { label: "Returns & Backing", value: "304 Stainless Steel, Aluminum Channel, or ACP" },
      { label: "LED Modules", value: "IP67 Waterproof SMD LEDs (Warm, Cool, RGB)" },
      { label: "Power Supply", value: "12V IP67 outdoor drivers with concealed routing" },
      { label: "Mounting", value: "ACP fascia, MS frame, or concealed stud standoffs" },
    ],
    faqs: [
      {
        q: "How long do your outdoor LED sign boards last in Bengaluru weather?",
        a: "We use UV-stabilized cast acrylic and IP67 waterproof LED modules with sealed power supplies, giving outdoor boards a typical service life of 5+ years with minimal colour fade.",
      },
      {
        q: "What is the difference between front-lit and halo-lit channel letters?",
        a: "Front-lit letters illuminate through the acrylic face for maximum street readability, while halo-lit (back-lit) metal letters cast a soft glow onto the wall behind them for a refined architectural look.",
      },
      {
        q: "Do you handle site measurement and installation?",
        a: "Yes. Our team visits your site anywhere in Bengaluru to measure the facade, check electrical points, fabricate the board at our JP Nagar 9th Phase workshop, and install it cleanly.",
      },
      {
        q: "Can you repair or upgrade an existing non-lit board to LED?",
        a: "Yes, if the existing ACP fascia or frame is structurally sound, we can fabricate new 3D LED letters or retrofit LED modules onto your storefront.",
      },
    ],
  },
  "vehicle-branding-wraps": {
    seoTitle: "Vehicle Branding & Commercial Fleet Wraps in Bengaluru | Ultimate Graphics",
    seoDescription:
      "Full and partial vehicle wraps, fleet graphics, reflective safety markings, and vinyl stickering in Bengaluru. UV-laminated & weather-resistant.",
    keywords:
      "vehicle branding Bengaluru, car wrap Bengaluru, delivery van branding, fleet graphics India, commercial vehicle stickering",
    heroTag: "FULL WRAPS · FLEET GRAPHICS · CUT VINYL",
    turnaround: "2 – 4 working days per vehicle",
    durability: "UV-laminated polymeric & cast vinyl · 3–5 years outdoor",
    idealFor: "Delivery vans, logistics fleets, service cars, food trucks & tempo travellers",
    overviewSections: [
      {
        heading: "High-Impact Moving Billboards Across Bengaluru",
        body: "Commercial vehicles spend hours in Bengaluru traffic every day. Properly proportioned vehicle graphics turn daily deliveries into thousands of local impressions—at a fraction of recurring outdoor media costs.",
      },
      {
        heading: "Contour-Friendly Vinyl & Protective UV Lamination",
        body: "We never use brittle sticker vinyl on curved vehicle panels. Depending on your coverage and budget, we print on air-release polymeric or cast wrap vinyl and seal every print with UV-protective gloss or matte lamination so colours resist sun fade, pressure washing, and monsoon grime.",
      },
      {
        heading: "Consistent Multi-Vehicle Fleet Rollouts",
        body: "Whether you have one service van or a 25-vehicle logistics fleet across different makes and models, we scale artwork to exact vehicle templates so logos, phone numbers, and QR codes align cleanly across doors, panels, and rear tailgates.",
      },
    ],
    specs: [
      {
        label: "Wrap Media",
        value: "Air-release polymeric & cast wrap vinyl (3M / Avery / Oracal grades)",
      },
      { label: "Protection", value: "Clear UV gloss or matte overlamination" },
      { label: "Print Ink", value: "High-gamut eco-solvent / UV-cured weatherproof inks" },
      { label: "Window Option", value: "Perforated One-Way Vision film for rear glass" },
      { label: "Safety Add-ons", value: "AIS-compliant reflective conspicuity tape & decals" },
    ],
    faqs: [
      {
        q: "Will a vinyl wrap damage my vehicle's original factory paint?",
        a: "No. Quality wrap vinyl actually shields original OEM paint from minor scratches and UV fade, and can be cleanly removed later with controlled heat.",
      },
      {
        q: "What is the difference between a full wrap and partial stickering?",
        a: "A full wrap covers all painted panels for a complete colour/graphic transformation, while partial branding combines strategic printed panels with precision-cut vinyl lettering—offering 80% of the impact at a lower cost.",
      },
      {
        q: "How long does installation take?",
        a: "Partial door and rear graphics typically take half a day; a full commercial van wrap takes 1.5 to 2 days including surface prep, panel application, and edge post-heating.",
      },
      {
        q: "Can we wash the vehicle after wrapping?",
        a: "Yes, after a 48-hour curing window you can wash normally. We recommend avoiding direct high-pressure jet nozzles aimed right at vinyl seams.",
      },
    ],
  },
  "flex-printing": {
    seoTitle: "Large-Format Flex, Solvent & Eco-Solvent Printing in Bengaluru | Ultimate Graphics",
    seoDescription:
      "High-DPI solvent printing, eco-solvent printing, star flex, backlit flex, blackout banners, MS-framed shop boards, and event backdrops in Bengaluru.",
    keywords:
      "flex printing Bengaluru, solvent printing Bengaluru, eco-solvent printing Bengaluru, solvent print, eco solvent print, star flex banner JP Nagar, backlit flex board, shop flex board printing, event backdrop printing Bengaluru",
    heroTag: "SOLVENT & ECO-SOLVENT · STAR FLEX · BACKLIT",
    turnaround: "Same day – 48 hours",
    durability: "High-GSM tear-resistant PVC flex with UV-stable ink",
    idealFor: "Storefront promotions, real estate sites, events, expos & retail launches",
    overviewSections: [
      {
        heading: "Sharp Large-Format Output Without Banding",
        body: "Promotional banners only work when text is crisp and brand colours stay accurate at full scale. Our wide-format printers output clean gradients, deep blacks, and readable typography across frontlit star flex, backlit media, and light-blocking blackout flex.",
      },
      {
        heading: "Reinforced Finishing & MS Frame Fabrication",
        body: "A banner is only as strong as its finishing. We provide heavy-duty hemmed edges, rust-resistant brass/metal eyelets for rope tying, pole pockets for stage backdrops, and welded MS square-tube frames for permanent or semi-permanent shop boards.",
      },
      {
        heading: "Rapid Turnaround for Launches & Events",
        body: "Retail offers, weekend exhibitions, and corporate events run on tight deadlines. With printing and frame welding under one roof in JP Nagar 9th Phase, we deliver print-ready banners, roll-up standees, and stage backdrops quickly.",
      },
    ],
    specs: [
      { label: "Media Grades", value: "Normal Flex, Heavy Star Flex, Backlit Flex, Blackout Flex" },
      { label: "Print Width", value: "Up to 10 ft seamless (tiled/welded for larger hoardings)" },
      { label: "Resolution", value: "Up to 1440 DPI calibrated eco-solvent output" },
      { label: "Finishing", value: "Heat-welded hems, metal eyelets, pole pockets, or MS frames" },
      {
        label: "Display Hardware",
        value: "Aluminum roll-up standees, canopy tents & backdrop trusses",
      },
    ],
    faqs: [
      {
        q: "What is the difference between normal flex and star flex?",
        a: "Star flex has a smoother, thicker PVC weave that holds sharper print detail, lays flatter without curling, and lasts significantly longer outdoors than economy flex.",
      },
      {
        q: "When should I choose blackout flex?",
        a: "Choose blackout flex (black-backed media) when sunlight hits behind the banner or when mounting over an older sign so nothing shows through.",
      },
      {
        q: "Do you provide MS iron frames and installation for shop flex boards?",
        a: "Yes, we fabricate custom MS frames, stretch and staple the flex cleanly, and mount the board at your shop or site.",
      },
      {
        q: "How fast can I get flex banners printed in Bengaluru?",
        a: "Standard print-only banners are usually ready the same day or within 24 hours once artwork is approved.",
      },
    ],
  },
  "vinyl-printing": {
    seoTitle:
      "Vinyl Printing, Eco-Solvent & Solvent Print & Frosted Glass in Bengaluru | Ultimate Graphics",
    seoDescription:
      "Custom vinyl printing, eco-solvent vinyl print, solvent print, frosted etched glass films, wall graphics, and one-way vision window prints in Bengaluru.",
    keywords:
      "vinyl printing Bengaluru, eco-solvent vinyl printing, solvent vinyl print, eco solvent print Bengaluru, solvent print Bengaluru, frosted glass film office Bengaluru, wall graphics printing, one way vision vinyl, custom vinyl stickers",
    heroTag: "ECO-SOLVENT VINYL · WALL WRAPS · GLASS FROSTING",
    turnaround: "2 – 4 working days",
    durability: "Matte/gloss laminated · Clean bubble-free application",
    idealFor: "Office glass partitions, retail shopfronts, clinic walls & showroom interiors",
    overviewSections: [
      {
        heading: "Transform Glass Partitions & Interior Walls",
        body: "Plain glass cabins and blank drywall are missed branding opportunities. We produce precision-plotted frosted privacy bands, custom geometric glass patterns, and seamless full-wall vinyl murals that elevate offices, clinics, and retail interiors.",
      },
      {
        heading: "One-Way Vision & Retail Window Campaigns",
        body: "For street-facing glass storefronts, perforated one-way vision vinyl displays bold promotional graphics to passersby outside while preserving daylight and outward visibility for staff inside.",
      },
      {
        heading: "Precision Contour Plotting & Lamination",
        body: "Every wall graphic and sticker sheet is laminated in matte, gloss, or anti-scuff finish to prevent glare under office LEDs and withstand regular cleaning.",
      },
    ],
    specs: [
      {
        label: "Vinyl Types",
        value: "Monomeric, Polymeric, Frosted/Etched Glass, Clear, One-Way Vision",
      },
      { label: "Lamination", value: "Matte (anti-glare), Gloss, or Textured Floor Overlaminate" },
      { label: "Cutting", value: "Optical-eye contour plotting for custom shapes & lettering" },
      { label: "Surface Prep", value: "Degreased, dust-free wet or dry squeegee installation" },
      {
        label: "Removability",
        value: "Clean-peel options available for leased retail & office spaces",
      },
    ],
    faqs: [
      {
        q: "Can you cut our company logo out of frosted glass film?",
        a: "Yes. We use optical-precision vinyl plotters to reverse-cut logos, stripes, and patterns into frosted film for glass conference rooms and doors.",
      },
      {
        q: "Should I pick matte or gloss lamination for indoor office walls?",
        a: "Matte lamination is ideal indoors because it eliminates harsh reflections from ceiling lights and photographs cleanly.",
      },
      {
        q: "Will wall vinyl stick to painted walls?",
        a: "Yes, on smooth putty-finished interior walls painted with standard emulsion (after paint has cured for at least 2 weeks). Very rough textured walls require high-tack vinyl or rigid sunboard mounting.",
      },
      {
        q: "Do you install glass frosting across Bengaluru offices?",
        a: "Yes, our installation crew measures and applies office glass films and wall graphics across Bengaluru, including weekend scheduling to avoid office disruption.",
      },
    ],
  },
  "custom-signage-fabrication": {
    seoTitle:
      "ACP Cladding, Steel Letter Creation & Metal Signage Fabrication in Bengaluru | Ultimate Graphics",
    seoDescription:
      "Bespoke ACP cladding, ACP facade elevation, 3D stainless steel letter creation, SS & brass channel letters, MS frames, and pylon totems fabricated in Bengaluru.",
    keywords:
      "ACP cladding Bengaluru, ACP elevation cladding, ACP sign board Bengaluru, steel letter creation, stainless steel letters Bengaluru, 3D SS channel letters, metal fabrication signage, brushed steel letters, brass nameplates Bengaluru, MS frame signage, pylon totem signage",
    heroTag: "ACP CLADDING · STEEL LETTER CREATION · PYLONS",
    turnaround: "6 – 10 working days",
    durability: "Architectural 304 SS, aluminum, brass & exterior ACP",
    idealFor: "Commercial buildings, apartment entrances, villas, campuses & industrial units",
    overviewSections: [
      {
        heading: "Built From Raw Sheet Metal, ACP & Cast Acrylic",
        body: "When template boards won't match your architecture, our fabrication floor builds from raw material up—combining CNC-routed ACP cladding, welded mild-steel structural frames, brushed 304 stainless steel, titanium gold finishes, and solid brass accents.",
      },
      {
        heading: "Dimensional Letters, Totems & Engraved Plaques",
        body: "From heavy-gauge apartment entrance totems and directional campus pylons to laser-etched steel safety plaques and villa nameplates, every joint, return, and standoff pin is finished for crisp inspection at arm's length.",
      },
      {
        heading: "Site-Specific Engineering & Weather Resistance",
        body: "We account for wind load, wall masonry or cladding anchors, corrosion protection, and concealed fasteners so architectural installations stay rigid and rust-free year after year.",
      },
    ],
    specs: [
      {
        label: "Metals",
        value: "304 Stainless Steel (Brushed/Mirror), Brass, Aluminum, Mild Steel",
      },
      { label: "Cladding", value: "3mm / 4mm Exterior-grade ACP (PVDF coated)" },
      {
        label: "Finishes",
        value: "Hairline brushed, mirror polish, PVD gold/rose-gold, PU spray paint",
      },
      { label: "Etching", value: "Chemical etching & laser engraving with enamel colour fill" },
      { label: "Hardware", value: "Concealed threaded studs, SS spacers & chemical anchors" },
    ],
    faqs: [
      {
        q: "What grade of stainless steel do you use for outdoor metal letters?",
        a: "We use genuine 304-grade stainless steel for outdoor signage so letters resist rust and pitting during Bengaluru's monsoon season.",
      },
      {
        q: "Can you match custom brand Pantone colours on fabricated metal signs?",
        a: "Yes, we automotive-PU spray paint aluminum and MS fabricated letters to match your brand colour palette with matte or satin clearcoat.",
      },
      {
        q: "Do you build freestanding directional pylons and apartment entrance signs?",
        a: "Yes, we fabricate freestanding MS-framed ACP and metal pylons including foundation bolt plates and optional internal LED illumination.",
      },
      {
        q: "Can you work from architect CAD/DXF drawings?",
        a: "Yes, share your architect's elevation or DXF/PDF drawings and we will fabricate directly to spec after a site verification.",
      },
    ],
  },
  "cnc-laser-cut-signage": {
    seoTitle:
      "CNC Routing, Steel Letter Cutting & Laser-Cut Signage in Bengaluru | Ultimate Graphics",
    seoDescription:
      "Precision CNC routing, fiber laser steel letter creation, and laser cutting in stainless steel, brass, acrylic, MDF, and ACP for 3D logos in Bengaluru.",
    keywords:
      "CNC cutting Bengaluru, steel letter creation Bengaluru, laser cut stainless steel letters, SS letter fabrication, laser cut acrylic letters, CNC routing signage JP Nagar, 3D reception logo wall, laser cut metal signage",
    heroTag: "CNC ROUTING · LASER CUTTING · 3D EMBLEMS",
    turnaround: "3 – 5 working days",
    durability: "Flame-polished & burr-free precision cut edges",
    idealFor: "Reception feature walls, boutique signage, architectural jali & display cutouts",
    overviewSections: [
      {
        heading: "Razor-Sharp Geometry Across Acrylic, Wood & Metal",
        body: "Sharp typography and intricate brand emblems demand machine accuracy. Our CNC routers and fiber/CO2 laser cutters turn vector artwork into cleanly beveled, polished, and repeatable components across cast acrylic, MDF, WPC, ACP, and sheet metal.",
      },
      {
        heading: "Reception Logos & Layered 3D Interior Signs",
        body: "For office reception walls and clinic lobbies, we layer laser-cut acrylic or brushed metal faces over spacer standoffs or thicker backing blocks—creating crisp depth and architectural shadow lines without needing bulky lightboxes.",
      },
      {
        heading: "Custom Jali Panels, Stencils & Display Fixtures",
        body: "Beyond signage lettering, we route decorative architectural jali partitions, stencil-cut illuminated fascia plates, and custom product display risers for retail and exhibitions.",
      },
    ],
    specs: [
      {
        label: "Laser Materials",
        value: "Cast Acrylic (2mm–20mm), Stainless Steel, Mild Steel, Brass",
      },
      { label: "CNC Router Materials", value: "ACP, MDF, HDHMR, WPC, PVC Foam Board, Aluminum" },
      {
        label: "Edge Finish",
        value: "Diamond/flame-polished acrylic, burr-free fiber laser steel",
      },
      { label: "Mounting", value: "1:1 paper drilling templates, 3M VHB tape, or brass standoffs" },
      { label: "File Formats", value: "CDR, AI, DXF, SVG, or vector PDF" },
    ],
    faqs: [
      {
        q: "What thickness of acrylic works best for a reception wall logo?",
        a: "For non-lit reception logos, 5mm to 10mm cast acrylic looks substantial and clean, or we can layer 3mm coloured acrylic over an 8mm clear acrylic base.",
      },
      {
        q: "Do you supply a mounting template if we want to install it ourselves?",
        a: "Yes, every cut-letter set comes with a 1:1 plotted installation template so spacing and alignment are effortless—or our team can install it for you.",
      },
      {
        q: "Can you cut intricate Tamil, Kannada, or Devanagari script logos?",
        a: "Yes, as long as the artwork is converted to vector curves (or we can trace/prepare it for you), laser and CNC cutting reproduce regional scripts accurately.",
      },
      {
        q: "Do you handle job-work cutting if we supply our own material?",
        a: "Yes, we support both full-service fabrication and precision CNC/laser job-work depending on sheet specifications.",
      },
    ],
  },
  "graphics-decals-displays": {
    seoTitle: "Graphics, Sunboard Displays, Decals & Print Collateral | Ultimate Graphics",
    seoDescription:
      "Sunboard & foam-board displays, die-cut decals, POS counter branding, and corporate print cards in Bengaluru.",
    keywords:
      "sunboard printing Bengaluru, die cut stickers Bengaluru, POS counter display, custom decals, corporate business cards JP Nagar",
    heroTag: "SUNBOARD · DIE-CUT DECALS · POS DISPLAYS",
    turnaround: "2 – 4 working days",
    durability: "High-density 3mm–5mm sunboard & laminated vinyl",
    idealFor: "Retail counters, cafes, clinics, trade shows & product packaging",
    overviewSections: [
      {
        heading: "Consistent Visual Touchpoints Inside Your Space",
        body: "A customer's impression doesn't stop at your storefront sign. Directional plaques, menu boards, shelf talkers, counter displays, and branded packaging stickers carry the same visual polish down to every hand-held and eye-level detail.",
      },
      {
        heading: "Rigid Sunboard Mounts & Cutout Standees",
        body: "We mount high-resolution laminated vinyl onto rigid 3mm, 5mm, or 8mm PVC foam/sunboard—flush-trimmed or contour-cut into custom shapes for retail displays, clinic information boards, and exhibition kiosks.",
      },
      {
        heading: "Custom Die-Cut Decals & Print Stationery",
        body: "From waterproof product labels and asset tags to textured business cards, tent cards, and warranty stickers, we produce crisp short-to-medium runs with consistent colour calibration.",
      },
    ],
    specs: [
      { label: "Board Options", value: "3mm, 5mm, 8mm Rigid PVC Sunboard / Acrylic Backing" },
      { label: "Sticker Stock", value: "Matte, Gloss, Clear, Metallic & Waterproof Vinyl" },
      {
        label: "Cut Styles",
        value: "Kiss-cut sheets, individual die-cut decals, or custom CNC shapes",
      },
      { label: "Finishing", value: "Matte/gloss lamination, velvet touch, spot UV for cards" },
      { label: "Hardware", value: "Tabletop acrylic easels, chrome standoffs & hanging channels" },
    ],
    faqs: [
      {
        q: "What thickness of sunboard should I choose for wall displays?",
        a: "3mm sunboard is great for lightweight indoor posters and menu boards; 5mm is ideal for rigid counter displays, directional signs, and larger panels up to 4×3 ft.",
      },
      {
        q: "Are your product stickers waterproof and oil-resistant?",
        a: "Yes, our vinyl decals printed with eco-solvent/UV inks and laminated are waterproof and suitable for bottles, jars, and outdoor equipment.",
      },
      {
        q: "Can you produce small trial batches for a new product launch?",
        a: "Yes, digital print-and-cut workflows let us produce small-to-medium quantities without expensive die-making setup fees.",
      },
      {
        q: "Do you also design the layout if we only have a logo and text?",
        a: "Yes, share your logo, text, and dimensions and our studio team will lay out print-ready artwork for approval.",
      },
    ],
  },
  "billboard-outdoor-advertising": {
    seoTitle: "Billboard, Hoarding & Outdoor Advertising Signage in Bengaluru | Ultimate Graphics",
    seoDescription:
      "High-visibility outdoor hoardings, rooftop billboards, backlit sign boxes, and directional totems engineered for traffic readability in Bengaluru.",
    keywords:
      "billboard printing Bengaluru, hoarding graphics Bengaluru, rooftop sign board, outdoor advertising signage, pole kiosk printing",
    heroTag: "HOARDINGS · ROOFTOP SIGNS · PYLONS",
    turnaround: "5 – 10 working days",
    durability: "Wind-braced MS frames · Weatherproof UV & backlit media",
    idealFor: "Highways, arterial junctions, commercial plazas, showrooms & property launches",
    overviewSections: [
      {
        heading: "Designed Around Viewing Distance & Traffic Speed",
        body: "Drivers and commuters have two to three seconds to read an outdoor hoarding. We plan letter height, stroke weight, colour contrast, and clean negative space so your headline and location cue remain legible from 50 to 200+ feet away.",
      },
      {
        heading: "Heavy-Duty Framing & Rooftop Structures",
        body: "Outdoor installations face high wind gusts, intense UV, and heavy rain. Our fabrication crew welds gusseted MS angle and square-tube structures, uses high-GSM blackout or backlit flex, and secures tensioned mounting hardware built for safety.",
      },
      {
        heading: "Showroom Facades, Pole Kiosks & Site Totems",
        body: "From multi-story showroom rooftop signs and arterial junction hoardings to real-estate boundary branding and directional totems, we coordinate survey, print, structure, and crane/ladder installation.",
      },
    ],
    specs: [
      {
        label: "Print Media",
        value: "Heavy Star Flex, Blackout Flex, Backlit Flex, Sav Vinyl on ACP",
      },
      { label: "Structure", value: "Welded MS Square Tube / Angle Iron with anti-rust primer" },
      { label: "Illumination", value: "IP66 LED floodlights or internal backlit cabinet boxes" },
      { label: "Readability", value: "Scaled typography & contrast tested for 50–250 ft viewing" },
      { label: "Deployment", value: "On-site survey, fabrication, tensioning & elevated mounting" },
    ],
    faqs: [
      {
        q: "How big should lettering be on a roadside billboard or rooftop sign?",
        a: "As a rule of thumb, 1 inch of letter height gives roughly 10 feet of clear readability. For a sign viewed from 100 feet away, main headline text should be at least 10–14 inches tall.",
      },
      {
        q: "Do you fabricate the metal frame as well as print the hoarding?",
        a: "Yes, we handle structural MS framing, anti-corrosion priming, banner tensioning, and floodlight bracket mounting.",
      },
      {
        q: "What is better for a large outdoor board: backlit flex box or front-lit floodlights?",
        a: "Backlit boxes look sleeker at medium storefront/plaza sizes (up to ~20×6 ft), while massive highway or rooftop hoardings are typically front-lit with IP66 LED floodlights for easier maintenance.",
      },
      {
        q: "Can you re-skin an existing billboard frame with new campaign graphics?",
        a: "Yes, we can measure your existing frame, print new high-GSM flex, and replace the skin cleanly on-site.",
      },
    ],
  },
};

export function getServiceSeoDetails(service: CmsServiceItem): ServiceSeoDetails {
  const existing = serviceSeoMap[service.slug];
  if (existing) return existing;

  return {
    seoTitle: `${service.title} in Bengaluru | Ultimate Graphics`,
    seoDescription: `${service.desc} Custom ${service.title.toLowerCase()} fabricated and installed in Bengaluru by Ultimate Graphics.`,
    keywords: `${service.title}, ${service.title} Bengaluru, custom signage JP Nagar, Ultimate Graphics`,
    heroTag: service.items.toUpperCase(),
    turnaround: "3 – 7 working days",
    durability: "Commercial-grade outdoor & indoor materials",
    idealFor: service.applications.join(", ") || "Retail, commercial & office spaces",
    overviewSections: [
      {
        heading: `Custom ${service.title} Built to Spec`,
        body: service.longDesc || service.desc,
      },
      {
        heading: "End-to-End Survey, Production & Installation",
        body: "Every project starts with accurate site measurements and material guidance, followed by in-house production at our JP Nagar 9th Phase, Bengaluru workshop and coordinated on-site installation.",
      },
    ],
    specs: [
      {
        label: "Core Deliverables",
        value: service.deliverables.join(" · ") || service.items,
      },
      {
        label: "Ideal Applications",
        value: service.applications.join(", ") || "Commercial & retail spaces",
      },
      {
        label: "Service Coverage",
        value: "JP Nagar, Bengaluru & across Karnataka",
      },
    ],
    faqs: [
      {
        q: `How do I get a quote for ${service.title}?`,
        a: "Share your approximate dimensions, location, and a quick site photo via our enquiry form or WhatsApp, and our team will prepare an estimate.",
      },
      {
        q: "Do you handle installation in Bengaluru?",
        a: "Yes, our installation crew manages site measurement, delivery, and final mounting across Bengaluru.",
      },
    ],
  };
}
