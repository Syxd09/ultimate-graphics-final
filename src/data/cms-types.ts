import { journalPosts, type JournalPost } from "@/data/journal-data";
import {
  capabilities,
  companyValues,
  contactInfo,
  processSteps,
  projects,
  services,
} from "@/data/site-data";

export type LeadStatus = "New" | "Contacted" | "Quoted" | "Won" | "Archived";

export interface LeadRecord {
  id: string;
  name: string;
  phone?: string;
  service: string;
  details: string;
  source: string;
  status: LeadStatus;
  notes: string;
  createdAt: string;
}

export interface CmsHeroConfig {
  kicker: string;
  title: string;
  subtitle: string;
  manifestoLead: string;
  manifestoBold1: string;
  manifestoMid: string;
  manifestoBold2: string;
  founderName: string;
  founderRole: string;
  disciplines: string[];
  locationLeft: string;
  locationRight: string;
  badgeTitle: string;
  badgeSubtitle: string;
}

export interface CmsAboutConfig {
  heroTitle: string;
  heroLead: string;
  storyHeading: string;
  storyLead: string;
  storyBody: string;
  yearsStat: string;
  servicesStat: string;
  focusStat: string;
}

export interface CmsServiceItem {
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
}

export interface CmsProjectItem {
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
}

export interface CmsCapabilityItem {
  n: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  image: string;
  imageAlt: string;
  specs: string[];
}

export interface CmsProcessStep {
  n: string;
  title: string;
  copy: string;
  detail: string;
  clientInput: string;
  output: string;
}

export interface CmsData {
  hero: CmsHeroConfig;
  about: CmsAboutConfig;
  contact: typeof contactInfo;
  companyValues: typeof companyValues;
  services: CmsServiceItem[];
  projects: CmsProjectItem[];
  capabilities: CmsCapabilityItem[];
  processSteps: CmsProcessStep[];
  journalPosts: JournalPost[];
}

export interface AdminStoreState {
  cms: CmsData;
  leads: LeadRecord[];
  updatedAt: string;
}

export function createDefaultCmsData(): CmsData {
  return {
    hero: {
      kicker: "(EST. 2014 — PREMIER SIGNAGE & FABRICATION)",
      title: "ULTIMATE",
      subtitle: "GRAPHICS",
      manifestoLead: "CUSTOM SIGNAGE, LARGE-FORMAT PRINTING & PRECISION FABRICATION IN",
      manifestoBold1: "BENGALURU.",
      manifestoMid:
        "12 YEARS OF HANDS-ON WORK ACROSS LED BOARDS, ACP CLADDING, RETAIL GRAPHICS & FLEET BRANDING —",
      manifestoBold2: "BUILT IN-HOUSE TO STAND OUT DAY AND NIGHT.",
      founderName: "Syed Shazeem",
      founderRole: "Founder · Bengaluru",
      disciplines: ["SIGNAGE", "PRINTING", "BRANDING", "FABRICATION"],
      locationLeft: "JP NAGAR 9TH PHASE",
      locationRight: "BENGALURU, INDIA",
      badgeTitle: "Ultimate Graphics®",
      badgeSubtitle: "Est. 2014 · Bengaluru",
    },
    about: {
      heroTitle: "WE MAKE YOUR BRAND VISIBLE.",
      heroLead:
        "A sign is more than a name on a wall. It is the first hello, the landmark people remember and the impression your business leaves behind.",
      storyHeading: "Hands-on craft, built to endure.",
      storyLead:
        "At Ultimate Graphics, we bring 12 years of hands-on experience to signage, printing, branding and fabrication.",
      storyBody:
        "Operating from JP Nagar 9th Phase in Bengaluru, we work directly with business owners, architects, retail teams, and institutions. From the first site measurement to large-format printing, CNC routing, LED wiring, and final installation, we keep every detail under one coordinated roof.",
      yearsStat: "12",
      servicesStat: "08",
      focusStat: "01",
    },
    contact: { ...contactInfo },
    companyValues: companyValues.map((v) => ({ ...v })),
    services: services.map(({ icon: _icon, ...rest }) => ({
      ...rest,
      deliverables: [...rest.deliverables],
      applications: [...rest.applications],
    })),
    projects: projects.map((p) => ({
      id: p.id,
      title: p.title,
      category: p.category,
      year: p.year,
      image: p.image,
      alt: p.alt,
      size: p.size,
      summary: p.summary,
      materials: p.materials,
      scope: p.scope,
    })),
    capabilities: capabilities.map(({ icon: _icon, ...rest }) => ({
      ...rest,
      specs: [...rest.specs],
    })),
    processSteps: processSteps.map((s) => ({ ...s })),
    journalPosts: journalPosts.map((post) => ({
      ...post,
      keyTakeaways: [...post.keyTakeaways],
      sections: post.sections.map((sec) => ({
        heading: sec.heading,
        body: [...sec.body],
      })),
    })),
  };
}

export function createDefaultAdminStore(): AdminStoreState {
  return {
    cms: createDefaultCmsData(),
    leads: [],
    updatedAt: new Date().toISOString(),
  };
}
