import { createFileRoute, Link, redirect, useNavigate, useRouter } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Download,
  ExternalLink,
  Inbox,
  Layers,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  RotateCcw,
  Save,
  Search,
  Settings,
  Trash2,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import ugIcon from "@/assets/ug-icon.png";
import {
  AdminImageField,
  AdminMultiImageField,
  AdminVideoListField,
} from "@/components/AdminImageField";
import type { AdminStoreState, CmsData, LeadStatus } from "@/data/cms-types";
import { capabilities as defaultCapabilities, services as defaultServices } from "@/data/site-data";
import {
  adminLogoutFn,
  deleteLeadFn,
  getAdminDashboardDataFn,
  resetCmsDataFn,
  saveCmsDataFn,
  updateLeadFn,
} from "@/lib/admin-fns";
import "@/styles-admin.css";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Admin Panel | Ultimate Graphics" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  loader: async () => {
    try {
      return await getAdminDashboardDataFn();
    } catch {
      throw redirect({ to: "/admin/login" });
    }
  },
  component: AdminDashboardPage,
});

type AdminTab = "overview" | "leads" | "hero" | "services" | "work" | "capabilities" | "journal";
type AddModalKind = "service" | "project" | "capability" | "process" | "journal" | null;

const emptyServiceDraft = {
  title: "",
  desc: "",
  image: "",
  deliverables: "",
};

const emptyProjectDraft = {
  title: "",
  category: "",
  image: "",
  summary: "",
  materials: "",
  scope: "",
  gallery: [] as string[],
  videos: [] as string[],
};

const emptyCapabilityDraft = {
  title: "",
  shortDesc: "",
  longDesc: "",
  image: "",
  specs: "",
};

const emptyProcessDraft = {
  title: "",
  copy: "",
  detail: "",
  clientInput: "",
  output: "",
};

const emptyJournalDraft = {
  title: "",
  slug: "",
  category: "",
  readTime: "4 min read",
  excerpt: "",
  image: "",
  body: "",
};

const leadStatuses: LeadStatus[] = ["New", "Contacted", "Quoted", "Won", "Archived"];

function AdminDashboardPage() {
  const initialStore: AdminStoreState = Route.useLoaderData();
  const navigate = useNavigate();
  const router = useRouter();

  const [tab, setTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [cms, setCms] = useState<CmsData>(initialStore.cms);
  const [savedCmsSnapshot, setSavedCmsSnapshot] = useState(() => JSON.stringify(initialStore.cms));
  const [leads, setLeads] = useState(initialStore.leads);
  const [leadFilter, setLeadFilter] = useState<"All" | LeadStatus>("All");
  const [leadSearch, setLeadSearch] = useState("");
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [addModal, setAddModal] = useState<AddModalKind>(null);
  const [serviceDraft, setServiceDraft] = useState(emptyServiceDraft);
  const [projectDraft, setProjectDraft] = useState(emptyProjectDraft);
  const [capabilityDraft, setCapabilityDraft] = useState(emptyCapabilityDraft);
  const [processDraft, setProcessDraft] = useState(emptyProcessDraft);
  const [journalDraft, setJournalDraft] = useState(emptyJournalDraft);

  useEffect(() => {
    if (!addModal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAddModal(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [addModal]);

  const openAddModal = (kind: Exclude<AddModalKind, null>) => {
    setServiceDraft(emptyServiceDraft);
    setProjectDraft(emptyProjectDraft);
    setCapabilityDraft(emptyCapabilityDraft);
    setProcessDraft(emptyProcessDraft);
    setJournalDraft(emptyJournalDraft);
    setAddModal(kind);
  };

  const handleCreateSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (addModal === "service") {
      const nextNum = String(cms.services.length + 1).padStart(2, "0");
      const slugBase = serviceDraft.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      const deliverables = serviceDraft.deliverables
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      setCms({
        ...cms,
        services: [
          ...cms.services,
          {
            n: nextNum,
            slug: slugBase || `service-${Date.now()}`,
            title: serviceDraft.title.trim(),
            desc: serviceDraft.desc.trim(),
            longDesc: serviceDraft.desc.trim(),
            image: serviceDraft.image,
            imageAlt: `${serviceDraft.title.trim()} by Ultimate Graphics`,
            items: deliverables.join(" · ") || "Custom · Bengaluru",
            deliverables: deliverables.length > 0 ? deliverables : ["Custom fabrication"],
            applications: ["Retail", "Commercial"],
          },
        ],
      });
      showToast("Service added — click Save & Publish to go live.");
    } else if (addModal === "project") {
      const nextId = String(cms.projects.length + 1).padStart(2, "0");
      setCms({
        ...cms,
        projects: [
          ...cms.projects,
          {
            id: nextId,
            title: projectDraft.title.trim(),
            category: projectDraft.category.trim(),
            year: `UG / ${new Date().getFullYear()}`,
            image: projectDraft.image,
            alt: `${projectDraft.title.trim()} — ${projectDraft.category.trim()}`,
            size: "tall",
            summary: projectDraft.summary.trim(),
            materials: projectDraft.materials.trim(),
            scope: projectDraft.scope.trim(),
            gallery: projectDraft.gallery,
            videos: projectDraft.videos,
          },
        ],
      });
      showToast("Project added — click Save & Publish to go live.");
    } else if (addModal === "capability") {
      const nextNum = String(cms.capabilities.length + 1).padStart(2, "0");
      const specs = capabilityDraft.specs
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      setCms({
        ...cms,
        capabilities: [
          ...cms.capabilities,
          {
            n: nextNum,
            title: capabilityDraft.title.trim(),
            shortDesc: capabilityDraft.shortDesc.trim(),
            longDesc: capabilityDraft.longDesc.trim() || capabilityDraft.shortDesc.trim(),
            image: capabilityDraft.image,
            imageAlt: `${capabilityDraft.title.trim()} at Ultimate Graphics`,
            specs: specs.length > 0 ? specs : ["In-house production"],
          },
        ],
      });
      showToast("Capability added — click Save & Publish to go live.");
    } else if (addModal === "process") {
      const nextNum = String(cms.processSteps.length + 1).padStart(2, "0");
      setCms({
        ...cms,
        processSteps: [
          ...cms.processSteps,
          {
            n: nextNum,
            title: processDraft.title.trim(),
            copy: processDraft.copy.trim(),
            detail: processDraft.detail.trim() || processDraft.copy.trim(),
            clientInput: processDraft.clientInput.trim() || "Brief & site measurements",
            output: processDraft.output.trim() || "Approved production deliverable",
          },
        ],
      });
      showToast("Process stage added — click Save & Publish to go live.");
    } else if (addModal === "journal") {
      const slugBase = (journalDraft.slug.trim() || journalDraft.title)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      const paragraphs = journalDraft.body
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean);
      setCms({
        ...cms,
        journalPosts: [
          {
            slug: slugBase || `article-${Date.now()}`,
            title: journalDraft.title.trim(),
            category: journalDraft.category.trim(),
            publishedAt: new Date().toISOString().slice(0, 10),
            readTime: journalDraft.readTime.trim() || "4 min read",
            excerpt: journalDraft.excerpt.trim(),
            image: journalDraft.image,
            imageAlt: `${journalDraft.title.trim()} — Ultimate Graphics`,
            keyTakeaways: [journalDraft.excerpt.trim()],
            sections: [
              {
                heading: "Overview",
                body: paragraphs.length > 0 ? paragraphs : [journalDraft.excerpt.trim()],
              },
            ],
          },
          ...cms.journalPosts,
        ],
      });
      showToast("Article added — click Save & Publish to go live.");
    }
    setAddModal(null);
  };

  const hasUnsavedChanges = useMemo(
    () => JSON.stringify(cms) !== savedCmsSnapshot,
    [cms, savedCmsSnapshot],
  );

  const showToast = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(""), 3200);
  };

  const handleSaveCms = async () => {
    setSaving(true);
    try {
      const saved = await saveCmsDataFn({ data: cms });
      setCms(saved);
      setSavedCmsSnapshot(JSON.stringify(saved));
      await router.invalidate();
      showToast("All changes saved & published live.");
    } catch {
      showToast("Error saving changes. Please re-login if session expired.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm("Reset all CMS text and cards back to defaults? Leads will be kept.")) {
      return;
    }
    setSaving(true);
    try {
      const reset = await resetCmsDataFn();
      setCms(reset);
      setSavedCmsSnapshot(JSON.stringify(reset));
      await router.invalidate();
      showToast("CMS content reset to defaults.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await adminLogoutFn();
    await navigate({ to: "/admin/login" });
  };

  const handleLeadUpdate = async (id: string, patch: { status?: LeadStatus; notes?: string }) => {
    const updated = await updateLeadFn({ data: { id, ...patch } });
    setLeads(updated);
    showToast("Lead updated.");
  };

  const handleLeadDelete = async (id: string) => {
    if (!window.confirm("Delete this lead permanently?")) return;
    const updated = await deleteLeadFn({ data: { id } });
    setLeads(updated);
    showToast("Lead deleted.");
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify({ cms, leads }, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ultimate-graphics-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredLeads = leads.filter((lead) => {
    if (leadFilter !== "All" && lead.status !== leadFilter) return false;
    if (!leadSearch.trim()) return true;
    const q = leadSearch.toLowerCase();
    return (
      lead.name.toLowerCase().includes(q) ||
      lead.service.toLowerCase().includes(q) ||
      lead.details.toLowerCase().includes(q) ||
      (lead.phone ?? "").toLowerCase().includes(q)
    );
  });

  const newLeadCount = leads.filter((l) => l.status === "New").length;

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="admin-topbar-left">
          <button
            type="button"
            className="admin-sidebar-toggle"
            aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
            aria-expanded={sidebarOpen}
            onClick={() => setSidebarOpen((v) => !v)}
          >
            {sidebarOpen ? <PanelLeftClose size={17} /> : <PanelLeftOpen size={17} />}
          </button>
          <span className="brand-icon-box">
            <img src={ugIcon} alt="" width={20} height={20} />
          </span>
          <div>
            <strong>ULTIMATE GRAPHICS®</strong>
            <span>ADMIN CONTROL PANEL</span>
          </div>
        </div>

        <div className="admin-topbar-actions">
          {hasUnsavedChanges ? <span className="admin-unsaved-pill">Unsaved changes</span> : null}
          {statusMessage ? <span className="admin-toast">{statusMessage}</span> : null}
          <Link to="/" className="admin-btn-ghost">
            <ExternalLink size={14} /> View Site
          </Link>
          <button type="button" className="admin-btn-ghost" onClick={handleExportBackup}>
            <Download size={14} /> Backup
          </button>
          <button
            type="button"
            className="admin-btn-primary"
            onClick={handleSaveCms}
            disabled={saving}
          >
            <Save size={14} /> {saving ? "Saving..." : "Save & Publish"}
          </button>
          <button type="button" className="admin-btn-ghost" onClick={handleLogout}>
            <LogOut size={14} /> Logout
          </button>
        </div>
      </header>

      <div className="admin-body" data-sidebar-open={sidebarOpen}>
        <aside className="admin-sidebar" aria-label="Admin sections" aria-hidden={!sidebarOpen}>
          <button
            type="button"
            className={tab === "overview" ? "admin-nav-btn is-active" : "admin-nav-btn"}
            onClick={() => setTab("overview")}
          >
            <LayoutDashboard size={16} /> Overview
          </button>
          <button
            type="button"
            className={tab === "leads" ? "admin-nav-btn is-active" : "admin-nav-btn"}
            onClick={() => setTab("leads")}
          >
            <Inbox size={16} /> Leads Inbox
            {newLeadCount > 0 ? <span className="admin-badge">{newLeadCount}</span> : null}
          </button>
          <button
            type="button"
            className={tab === "hero" ? "admin-nav-btn is-active" : "admin-nav-btn"}
            onClick={() => setTab("hero")}
          >
            <Settings size={16} /> Hero, About &amp; Contact
          </button>
          <button
            type="button"
            className={tab === "services" ? "admin-nav-btn is-active" : "admin-nav-btn"}
            onClick={() => setTab("services")}
          >
            <Wrench size={16} /> Services ({cms.services.length})
          </button>
          <button
            type="button"
            className={tab === "work" ? "admin-nav-btn is-active" : "admin-nav-btn"}
            onClick={() => setTab("work")}
          >
            <Briefcase size={16} /> Selected Work ({cms.projects.length})
          </button>
          <button
            type="button"
            className={tab === "capabilities" ? "admin-nav-btn is-active" : "admin-nav-btn"}
            onClick={() => setTab("capabilities")}
          >
            <Layers size={16} /> Capabilities &amp; Process
          </button>
          <button
            type="button"
            className={tab === "journal" ? "admin-nav-btn is-active" : "admin-nav-btn"}
            onClick={() => setTab("journal")}
          >
            <BookOpen size={16} /> Journal / Blog ({cms.journalPosts.length})
          </button>

          <div className="admin-sidebar-footer">
            <button type="button" className="admin-reset-btn" onClick={handleReset}>
              <RotateCcw size={14} /> Reset CMS Defaults
            </button>
          </div>
        </aside>

        <section className="admin-main">
          {tab === "overview" ? (
            <div className="admin-panel">
              <h1>Dashboard Overview</h1>
              <p className="admin-sub">
                Manage enquiries, upload local images directly to cards with live side-by-side
                previews, edit page copy, and publish Journal articles.
              </p>

              <div className="admin-kpi-grid">
                <div className="admin-kpi-card">
                  <span>TOTAL LEADS</span>
                  <strong>{leads.length}</strong>
                  <small>{newLeadCount} awaiting reply</small>
                </div>
                <div className="admin-kpi-card">
                  <span>SERVICES</span>
                  <strong>{cms.services.length}</strong>
                  <small>Active service cards</small>
                </div>
                <div className="admin-kpi-card">
                  <span>SELECTED WORK</span>
                  <strong>{cms.projects.length}</strong>
                  <small>Portfolio showcase items</small>
                </div>
                <div className="admin-kpi-card">
                  <span>JOURNAL ARTICLES</span>
                  <strong>{cms.journalPosts.length}</strong>
                  <small>SEO / Discover posts</small>
                </div>
              </div>

              <div className="admin-card">
                <h2>Production Security Reminder</h2>
                <p>
                  Set <code>ADMIN_USERNAME</code>, <code>ADMIN_PASSWORD</code>, and{" "}
                  <code>ADMIN_SESSION_SECRET</code> in your Netlify environment variables to
                  override the built-in default credentials before sharing the admin URL.
                </p>
              </div>
            </div>
          ) : null}

          {tab === "leads" ? (
            <div className="admin-panel">
              <div className="admin-panel-head">
                <div>
                  <h1>Leads Inbox</h1>
                  <p className="admin-sub">
                    Every enquiry submitted through the website form is recorded here automatically.
                  </p>
                </div>
                <div className="admin-filter-row">
                  {(["All", ...leadStatuses] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      className={leadFilter === status ? "filter-pill is-active" : "filter-pill"}
                      onClick={() => setLeadFilter(status)}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="admin-search-bar">
                <Search size={15} />
                <input
                  value={leadSearch}
                  onChange={(e) => setLeadSearch(e.target.value)}
                  placeholder="Search leads by name, phone, service, or details..."
                />
              </div>

              {filteredLeads.length === 0 ? (
                <div className="admin-card">
                  <p>No matching leads found. Enquiries submitted on the site appear here.</p>
                </div>
              ) : (
                <div className="admin-list">
                  {filteredLeads.map((lead) => {
                    const cleanPhone = (lead.phone ?? "").replace(/\D/g, "");
                    const waReplyUrl = cleanPhone
                      ? `https://wa.me/${cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone}?text=${encodeURIComponent(
                          `Hello ${lead.name}, thank you for contacting Ultimate Graphics regarding ${lead.service}.`,
                        )}`
                      : null;
                    return (
                      <article className="admin-card" key={lead.id}>
                        <div className="admin-lead-top">
                          <div>
                            <strong>{lead.name}</strong>
                            <span className="admin-mono-tag">{lead.service}</span>
                            {lead.phone ? (
                              <span className="admin-mono-tag">{lead.phone}</span>
                            ) : null}
                          </div>
                          <div className="admin-lead-actions">
                            {waReplyUrl ? (
                              <a
                                href={waReplyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="admin-btn-ghost"
                              >
                                <MessageCircle size={13} /> Reply
                              </a>
                            ) : null}
                            <select
                              value={lead.status}
                              onChange={(e) =>
                                void handleLeadUpdate(lead.id, {
                                  status: e.target.value as LeadStatus,
                                })
                              }
                            >
                              {leadStatuses.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              className="admin-icon-danger"
                              aria-label="Delete lead"
                              onClick={() => void handleLeadDelete(lead.id)}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                        <p className="admin-lead-details">{lead.details}</p>
                        <div className="admin-lead-notes">
                          <input
                            defaultValue={lead.notes}
                            placeholder="Add internal notes (blur to save)..."
                            onBlur={(e) => {
                              if (e.target.value !== lead.notes) {
                                void handleLeadUpdate(lead.id, { notes: e.target.value });
                              }
                            }}
                          />
                          <span className="admin-mono-muted">
                            {new Date(lead.createdAt).toLocaleString()} · {lead.source}
                          </span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          ) : null}

          {tab === "hero" ? (
            <div className="admin-panel">
              <h1>Hero, About &amp; Contact Settings</h1>
              <p className="admin-sub">
                Edit your homepage hero glass frame with live preview beside it, plus About &amp;
                Contact details.
              </p>

              <div className="admin-split-editor">
                <div className="admin-card admin-form-grid">
                  <h2>Hero Glass Frame</h2>
                  <label>
                    Kicker
                    <input
                      value={cms.hero.kicker}
                      onChange={(e) =>
                        setCms({ ...cms, hero: { ...cms.hero, kicker: e.target.value } })
                      }
                    />
                  </label>
                  <div className="admin-two-col">
                    <label>
                      Main Title
                      <input
                        value={cms.hero.title}
                        onChange={(e) =>
                          setCms({ ...cms, hero: { ...cms.hero, title: e.target.value } })
                        }
                      />
                    </label>
                    <label>
                      Subtitle
                      <input
                        value={cms.hero.subtitle}
                        onChange={(e) =>
                          setCms({ ...cms, hero: { ...cms.hero, subtitle: e.target.value } })
                        }
                      />
                    </label>
                  </div>
                  <label>
                    Manifesto Lead
                    <input
                      value={cms.hero.manifestoLead}
                      onChange={(e) =>
                        setCms({ ...cms, hero: { ...cms.hero, manifestoLead: e.target.value } })
                      }
                    />
                  </label>
                  <div className="admin-two-col">
                    <label>
                      Highlight 1
                      <input
                        value={cms.hero.manifestoBold1}
                        onChange={(e) =>
                          setCms({
                            ...cms,
                            hero: { ...cms.hero, manifestoBold1: e.target.value },
                          })
                        }
                      />
                    </label>
                    <label>
                      Highlight 2
                      <input
                        value={cms.hero.manifestoBold2}
                        onChange={(e) =>
                          setCms({
                            ...cms,
                            hero: { ...cms.hero, manifestoBold2: e.target.value },
                          })
                        }
                      />
                    </label>
                  </div>
                  <div className="admin-two-col">
                    <label>
                      Founder Name
                      <input
                        value={cms.hero.founderName}
                        onChange={(e) =>
                          setCms({ ...cms, hero: { ...cms.hero, founderName: e.target.value } })
                        }
                      />
                    </label>
                    <label>
                      Founder Role
                      <input
                        value={cms.hero.founderRole}
                        onChange={(e) =>
                          setCms({ ...cms, hero: { ...cms.hero, founderRole: e.target.value } })
                        }
                      />
                    </label>
                  </div>
                </div>

                <div className="admin-preview-sticky">
                  <span className="admin-preview-label">LIVE HERO FRAME PREVIEW</span>
                  <div className="admin-hero-preview">
                    <span className="hero-frame-kicker">{cms.hero.kicker}</span>
                    <div className="admin-hero-preview-title">
                      <strong>{cms.hero.title}</strong>
                      <span>{cms.hero.subtitle}</span>
                    </div>
                    <p className="hero-frame-manifesto">
                      {cms.hero.manifestoLead} <strong>{cms.hero.manifestoBold1}</strong>{" "}
                      {cms.hero.manifestoMid} <strong>{cms.hero.manifestoBold2}</strong>
                    </p>
                    <div className="admin-hero-preview-meta">
                      <span>{cms.hero.founderName}</span>
                      <span>{cms.hero.founderRole}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="admin-card admin-form-grid">
                <h2>About Section &amp; Stats</h2>
                <label>
                  Story Heading
                  <input
                    value={cms.about.storyHeading}
                    onChange={(e) =>
                      setCms({ ...cms, about: { ...cms.about, storyHeading: e.target.value } })
                    }
                  />
                </label>
                <label>
                  Story Lead
                  <textarea
                    rows={2}
                    value={cms.about.storyLead}
                    onChange={(e) =>
                      setCms({ ...cms, about: { ...cms.about, storyLead: e.target.value } })
                    }
                  />
                </label>
                <label>
                  Story Body
                  <textarea
                    rows={3}
                    value={cms.about.storyBody}
                    onChange={(e) =>
                      setCms({ ...cms, about: { ...cms.about, storyBody: e.target.value } })
                    }
                  />
                </label>
                <div className="admin-three-col">
                  <label>
                    Years Stat
                    <input
                      value={cms.about.yearsStat}
                      onChange={(e) =>
                        setCms({ ...cms, about: { ...cms.about, yearsStat: e.target.value } })
                      }
                    />
                  </label>
                  <label>
                    Services Stat
                    <input
                      value={cms.about.servicesStat}
                      onChange={(e) =>
                        setCms({ ...cms, about: { ...cms.about, servicesStat: e.target.value } })
                      }
                    />
                  </label>
                  <label>
                    Focus Stat
                    <input
                      value={cms.about.focusStat}
                      onChange={(e) =>
                        setCms({ ...cms, about: { ...cms.about, focusStat: e.target.value } })
                      }
                    />
                  </label>
                </div>
              </div>

              <div className="admin-card admin-form-grid">
                <h2>Contact &amp; Workshop Details</h2>
                <div className="admin-three-col">
                  <label>
                    Phone Display
                    <input
                      value={cms.contact.phoneDisplay}
                      onChange={(e) =>
                        setCms({
                          ...cms,
                          contact: { ...cms.contact, phoneDisplay: e.target.value },
                        })
                      }
                    />
                  </label>
                  <label>
                    Phone Link (`tel:`)
                    <input
                      value={cms.contact.phone}
                      onChange={(e) =>
                        setCms({ ...cms, contact: { ...cms.contact, phone: e.target.value } })
                      }
                    />
                  </label>
                  <label>
                    WhatsApp Number
                    <input
                      value={cms.contact.whatsappNumber}
                      onChange={(e) =>
                        setCms({
                          ...cms,
                          contact: { ...cms.contact, whatsappNumber: e.target.value },
                        })
                      }
                    />
                  </label>
                </div>
                <label>
                  Email Address
                  <input
                    type="email"
                    placeholder="ultimategraphics93@gmail.com"
                    value={cms.contact.email ?? ""}
                    onChange={(e) =>
                      setCms({ ...cms, contact: { ...cms.contact, email: e.target.value } })
                    }
                  />
                </label>
                <label>
                  Full Address
                  <textarea
                    rows={2}
                    value={cms.contact.address}
                    onChange={(e) =>
                      setCms({ ...cms, contact: { ...cms.contact, address: e.target.value } })
                    }
                  />
                </label>
                <div className="admin-two-col">
                  <label>
                    Instagram URL (leave blank to hide icon)
                    <input
                      type="url"
                      placeholder="https://instagram.com/yourhandle"
                      value={cms.contact.instagramUrl ?? ""}
                      onChange={(e) =>
                        setCms({
                          ...cms,
                          contact: { ...cms.contact, instagramUrl: e.target.value },
                        })
                      }
                    />
                  </label>
                  <label>
                    YouTube URL (leave blank to hide icon)
                    <input
                      type="url"
                      placeholder="https://youtube.com/@yourchannel"
                      value={cms.contact.youtubeUrl ?? ""}
                      onChange={(e) =>
                        setCms({
                          ...cms,
                          contact: { ...cms.contact, youtubeUrl: e.target.value },
                        })
                      }
                    />
                  </label>
                  <label>
                    Facebook URL (leave blank to hide icon)
                    <input
                      type="url"
                      placeholder="https://facebook.com/yourpage"
                      value={cms.contact.facebookUrl ?? ""}
                      onChange={(e) =>
                        setCms({
                          ...cms,
                          contact: { ...cms.contact, facebookUrl: e.target.value },
                        })
                      }
                    />
                  </label>
                  <label>
                    Pinterest URL (leave blank to hide icon)
                    <input
                      type="url"
                      placeholder="https://pinterest.com/yourprofile"
                      value={cms.contact.pinterestUrl ?? ""}
                      onChange={(e) =>
                        setCms({
                          ...cms,
                          contact: { ...cms.contact, pinterestUrl: e.target.value },
                        })
                      }
                    />
                  </label>
                </div>
              </div>
            </div>
          ) : null}

          {tab === "services" ? (
            <div className="admin-panel">
              <div className="admin-panel-head">
                <div>
                  <h1>Services Manager</h1>
                  <p className="admin-sub">
                    Upload local service photos and edit text with live card previews beside each
                    item.
                  </p>
                </div>
                <button
                  type="button"
                  className="admin-btn-primary"
                  onClick={() => openAddModal("service")}
                >
                  <Plus size={14} /> Add Service
                </button>
              </div>

              <div className="admin-list">
                {cms.services.map((service, idx) => {
                  const Icon = defaultServices.find((s) => s.n === service.n)?.icon ?? ArrowUpRight;
                  return (
                    <div className="admin-split-editor" key={`${service.n}-${idx}`}>
                      <div className="admin-card admin-form-grid">
                        <div className="admin-lead-top">
                          <strong>
                            {service.n} — {service.title}
                          </strong>
                          <button
                            type="button"
                            className="admin-icon-danger"
                            aria-label="Delete service"
                            onClick={() =>
                              setCms({
                                ...cms,
                                services: cms.services.filter((_, i) => i !== idx),
                              })
                            }
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>

                        <AdminImageField
                          label="Service Photo"
                          value={service.image}
                          onChange={(nextImage) => {
                            const next = [...cms.services];
                            next[idx] = { ...service, image: nextImage };
                            setCms({ ...cms, services: next });
                          }}
                        />

                        <label>
                          Title
                          <input
                            value={service.title}
                            onChange={(e) => {
                              const next = [...cms.services];
                              next[idx] = { ...service, title: e.target.value };
                              setCms({ ...cms, services: next });
                            }}
                          />
                        </label>
                        <label>
                          Short Description
                          <textarea
                            rows={2}
                            value={service.desc}
                            onChange={(e) => {
                              const next = [...cms.services];
                              next[idx] = { ...service, desc: e.target.value };
                              setCms({ ...cms, services: next });
                            }}
                          />
                        </label>
                        <label>
                          Deliverables (comma separated)
                          <input
                            value={service.deliverables.join(", ")}
                            onChange={(e) => {
                              const next = [...cms.services];
                              next[idx] = {
                                ...service,
                                deliverables: e.target.value
                                  .split(",")
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              };
                              setCms({ ...cms, services: next });
                            }}
                          />
                        </label>
                      </div>

                      <div className="admin-live-card-wrap">
                        <span className="admin-preview-label">LIVE CARD PREVIEW</span>
                        <article className="service-detail-card">
                          <div className="service-card-media">
                            {service.image ? (
                              <img src={service.image} alt={service.imageAlt} />
                            ) : null}
                            <span className="service-card-num">{service.n}</span>
                            <div className="service-card-icon">
                              <Icon size={18} strokeWidth={1.5} />
                            </div>
                          </div>
                          <div className="service-detail-body">
                            <h3>{service.title}</h3>
                            <p className="service-detail-lead">{service.desc}</p>
                            <div className="service-tags">
                              {service.deliverables.slice(0, 3).map((item) => (
                                <span key={item}>{item}</span>
                              ))}
                            </div>
                          </div>
                        </article>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {tab === "work" ? (
            <div className="admin-panel">
              <div className="admin-panel-head">
                <div>
                  <h1>Selected Work Manager</h1>
                  <p className="admin-sub">
                    Upload local project photos and edit case details with live previews beside each
                    card.
                  </p>
                </div>
                <button
                  type="button"
                  className="admin-btn-primary"
                  onClick={() => openAddModal("project")}
                >
                  <Plus size={14} /> Add Project
                </button>
              </div>

              <div className="admin-list">
                {cms.projects.map((project, idx) => (
                  <div className="admin-split-editor" key={project.id}>
                    <div className="admin-card admin-form-grid">
                      <div className="admin-lead-top">
                        <strong>
                          {project.id} — {project.title}
                        </strong>
                        <button
                          type="button"
                          className="admin-icon-danger"
                          aria-label="Delete project"
                          onClick={() =>
                            setCms({
                              ...cms,
                              projects: cms.projects.filter((_, i) => i !== idx),
                            })
                          }
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <AdminImageField
                        label="Cover Photo"
                        value={project.image}
                        onChange={(nextImage) => {
                          const next = [...cms.projects];
                          next[idx] = { ...project, image: nextImage };
                          setCms({ ...cms, projects: next });
                        }}
                      />

                      <AdminMultiImageField
                        label="Additional Gallery Photos"
                        values={project.gallery ?? []}
                        onChange={(nextGallery) => {
                          const next = [...cms.projects];
                          next[idx] = { ...project, gallery: nextGallery };
                          setCms({ ...cms, projects: next });
                        }}
                      />

                      <AdminVideoListField
                        label="Project Videos"
                        values={project.videos ?? []}
                        onChange={(nextVideos) => {
                          const next = [...cms.projects];
                          next[idx] = { ...project, videos: nextVideos };
                          setCms({ ...cms, projects: next });
                        }}
                      />

                      <div className="admin-two-col">
                        <label>
                          Title
                          <input
                            value={project.title}
                            onChange={(e) => {
                              const next = [...cms.projects];
                              next[idx] = { ...project, title: e.target.value };
                              setCms({ ...cms, projects: next });
                            }}
                          />
                        </label>
                        <label>
                          Category
                          <input
                            value={project.category}
                            onChange={(e) => {
                              const next = [...cms.projects];
                              next[idx] = { ...project, category: e.target.value };
                              setCms({ ...cms, projects: next });
                            }}
                          />
                        </label>
                      </div>
                      <label>
                        Summary
                        <textarea
                          rows={2}
                          value={project.summary}
                          onChange={(e) => {
                            const next = [...cms.projects];
                            next[idx] = { ...project, summary: e.target.value };
                            setCms({ ...cms, projects: next });
                          }}
                        />
                      </label>
                      <div className="admin-two-col">
                        <label>
                          Materials
                          <input
                            value={project.materials}
                            onChange={(e) => {
                              const next = [...cms.projects];
                              next[idx] = { ...project, materials: e.target.value };
                              setCms({ ...cms, projects: next });
                            }}
                          />
                        </label>
                        <label>
                          Scope
                          <input
                            value={project.scope}
                            onChange={(e) => {
                              const next = [...cms.projects];
                              next[idx] = { ...project, scope: e.target.value };
                              setCms({ ...cms, projects: next });
                            }}
                          />
                        </label>
                      </div>
                    </div>

                    <div className="admin-live-card-wrap">
                      <span className="admin-preview-label">LIVE PROJECT CARD PREVIEW</span>
                      <article className="project-card work-detail-card">
                        <div className="project-image">
                          {project.image ? <img src={project.image} alt={project.alt} /> : null}
                          <span className="project-index">0{idx + 1}</span>
                        </div>
                        <div className="work-detail-body">
                          <div className="project-meta">
                            <div>
                              <h3>{project.title}</h3>
                              <p>{project.category}</p>
                            </div>
                            <span>{project.year}</span>
                          </div>
                          <p className="work-summary">{project.summary}</p>
                        </div>
                      </article>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {tab === "capabilities" ? (
            <div className="admin-panel">
              <div className="admin-panel-head">
                <div>
                  <h1>Capabilities &amp; Process</h1>
                  <p className="admin-sub">
                    Add, edit, or remove capabilities with local photos &amp; live previews, plus
                    your 4-stage Discover → Install workflow.
                  </p>
                </div>
                <div className="admin-panel-actions">
                  <button
                    type="button"
                    className="admin-btn-ghost"
                    onClick={() => openAddModal("process")}
                  >
                    <Plus size={14} /> Add Process
                  </button>
                  <button
                    type="button"
                    className="admin-btn-primary"
                    onClick={() => openAddModal("capability")}
                  >
                    <Plus size={14} /> Add Capability
                  </button>
                </div>
              </div>

              <div className="admin-list">
                {cms.capabilities.map((cap, idx) => {
                  const Icon = defaultCapabilities.find((c) => c.n === cap.n)?.icon ?? ArrowUpRight;
                  return (
                    <div className="admin-split-editor" key={`${cap.n}-${idx}`}>
                      <div className="admin-card admin-form-grid">
                        <div className="admin-lead-top">
                          <strong>
                            Capability {cap.n} — {cap.title}
                          </strong>
                          <button
                            type="button"
                            className="admin-icon-danger"
                            aria-label="Delete capability"
                            onClick={() =>
                              setCms({
                                ...cms,
                                capabilities: cms.capabilities.filter((_, i) => i !== idx),
                              })
                            }
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>

                        <AdminImageField
                          label="Capability Photo"
                          value={cap.image}
                          onChange={(nextImage) => {
                            const next = [...cms.capabilities];
                            next[idx] = { ...cap, image: nextImage };
                            setCms({ ...cms, capabilities: next });
                          }}
                        />

                        <div className="admin-two-col">
                          <label>
                            Title
                            <input
                              value={cap.title}
                              onChange={(e) => {
                                const next = [...cms.capabilities];
                                next[idx] = { ...cap, title: e.target.value };
                                setCms({ ...cms, capabilities: next });
                              }}
                            />
                          </label>
                          <label>
                            Short Summary
                            <input
                              value={cap.shortDesc}
                              onChange={(e) => {
                                const next = [...cms.capabilities];
                                next[idx] = { ...cap, shortDesc: e.target.value };
                                setCms({ ...cms, capabilities: next });
                              }}
                            />
                          </label>
                        </div>
                        <label>
                          Long Description
                          <textarea
                            rows={2}
                            value={cap.longDesc}
                            onChange={(e) => {
                              const next = [...cms.capabilities];
                              next[idx] = { ...cap, longDesc: e.target.value };
                              setCms({ ...cms, capabilities: next });
                            }}
                          />
                        </label>
                        <label>
                          Specs (comma separated)
                          <input
                            value={cap.specs.join(", ")}
                            onChange={(e) => {
                              const next = [...cms.capabilities];
                              next[idx] = {
                                ...cap,
                                specs: e.target.value
                                  .split(",")
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              };
                              setCms({ ...cms, capabilities: next });
                            }}
                          />
                        </label>
                      </div>

                      <div className="admin-live-card-wrap">
                        <span className="admin-preview-label">LIVE CAPABILITY CARD PREVIEW</span>
                        <article className="capability-detail-card">
                          <div className="service-card-media">
                            {cap.image ? <img src={cap.image} alt={cap.imageAlt} /> : null}
                            <span className="service-card-num">{cap.n}</span>
                            <div className="service-card-icon">
                              <Icon size={18} strokeWidth={1.5} />
                            </div>
                          </div>
                          <div className="service-detail-body">
                            <h3>{cap.title}</h3>
                            <p>{cap.longDesc}</p>
                            <ul className="capability-spec-list">
                              {cap.specs.map((spec) => (
                                <li key={spec}>{spec}</li>
                              ))}
                            </ul>
                          </div>
                        </article>
                      </div>
                    </div>
                  );
                })}

                {cms.processSteps.map((step, idx) => (
                  <div className="admin-split-editor" key={step.n}>
                    <div className="admin-card admin-form-grid">
                      <div className="admin-lead-top">
                        <strong>
                          Process Stage {step.n} — {step.title}
                        </strong>
                        <button
                          type="button"
                          className="admin-icon-danger"
                          aria-label="Delete process stage"
                          onClick={() =>
                            setCms({
                              ...cms,
                              processSteps: cms.processSteps.filter((_, i) => i !== idx),
                            })
                          }
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <div className="admin-two-col">
                        <label>
                          Stage Title
                          <input
                            value={step.title}
                            onChange={(e) => {
                              const next = [...cms.processSteps];
                              next[idx] = { ...step, title: e.target.value };
                              setCms({ ...cms, processSteps: next });
                            }}
                          />
                        </label>
                        <label>
                          Short Copy
                          <input
                            value={step.copy}
                            onChange={(e) => {
                              const next = [...cms.processSteps];
                              next[idx] = { ...step, copy: e.target.value };
                              setCms({ ...cms, processSteps: next });
                            }}
                          />
                        </label>
                      </div>
                      <label>
                        Stage Detail
                        <textarea
                          rows={2}
                          value={step.detail}
                          onChange={(e) => {
                            const next = [...cms.processSteps];
                            next[idx] = { ...step, detail: e.target.value };
                            setCms({ ...cms, processSteps: next });
                          }}
                        />
                      </label>
                    </div>

                    <div className="admin-live-card-wrap">
                      <span className="admin-preview-label">LIVE PROCESS STAGE PREVIEW</span>
                      <div className="admin-process-preview">
                        <span className="process-number">{step.n}</span>
                        <h3>{step.title}</h3>
                        <p>{step.copy}</p>
                        <small>{step.detail}</small>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {tab === "journal" ? (
            <div className="admin-panel">
              <div className="admin-panel-head">
                <div>
                  <h1>Journal / Blog Publisher</h1>
                  <p className="admin-sub">
                    Upload local cover photos and write SEO articles with live card previews beside
                    each editor.
                  </p>
                </div>
                <button
                  type="button"
                  className="admin-btn-primary"
                  onClick={() => openAddModal("journal")}
                >
                  <Plus size={14} /> New Article
                </button>
              </div>

              <div className="admin-list">
                {cms.journalPosts.map((post, idx) => (
                  <div className="admin-split-editor" key={post.slug}>
                    <div className="admin-card admin-form-grid">
                      <div className="admin-lead-top">
                        <strong>{post.title}</strong>
                        <button
                          type="button"
                          className="admin-icon-danger"
                          aria-label="Delete article"
                          onClick={() =>
                            setCms({
                              ...cms,
                              journalPosts: cms.journalPosts.filter((_, i) => i !== idx),
                            })
                          }
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <AdminImageField
                        label="Article Cover Photo"
                        value={post.image}
                        onChange={(nextImage) => {
                          const next = [...cms.journalPosts];
                          next[idx] = { ...post, image: nextImage };
                          setCms({ ...cms, journalPosts: next });
                        }}
                      />

                      <div className="admin-two-col">
                        <label>
                          Headline
                          <input
                            value={post.title}
                            onChange={(e) => {
                              const next = [...cms.journalPosts];
                              next[idx] = { ...post, title: e.target.value };
                              setCms({ ...cms, journalPosts: next });
                            }}
                          />
                        </label>
                        <label>
                          URL Slug
                          <input
                            value={post.slug}
                            onChange={(e) => {
                              const next = [...cms.journalPosts];
                              next[idx] = { ...post, slug: e.target.value };
                              setCms({ ...cms, journalPosts: next });
                            }}
                          />
                        </label>
                      </div>
                      <div className="admin-three-col">
                        <label>
                          Category
                          <input
                            value={post.category}
                            onChange={(e) => {
                              const next = [...cms.journalPosts];
                              next[idx] = { ...post, category: e.target.value };
                              setCms({ ...cms, journalPosts: next });
                            }}
                          />
                        </label>
                        <label>
                          Published Date
                          <input
                            type="date"
                            value={post.publishedAt}
                            onChange={(e) => {
                              const next = [...cms.journalPosts];
                              next[idx] = { ...post, publishedAt: e.target.value };
                              setCms({ ...cms, journalPosts: next });
                            }}
                          />
                        </label>
                        <label>
                          Read Time
                          <input
                            value={post.readTime}
                            onChange={(e) => {
                              const next = [...cms.journalPosts];
                              next[idx] = { ...post, readTime: e.target.value };
                              setCms({ ...cms, journalPosts: next });
                            }}
                          />
                        </label>
                      </div>
                      <label>
                        SEO Excerpt
                        <textarea
                          rows={2}
                          value={post.excerpt}
                          onChange={(e) => {
                            const next = [...cms.journalPosts];
                            next[idx] = { ...post, excerpt: e.target.value };
                            setCms({ ...cms, journalPosts: next });
                          }}
                        />
                      </label>
                    </div>

                    <div className="admin-live-card-wrap">
                      <span className="admin-preview-label">LIVE JOURNAL CARD PREVIEW</span>
                      <article className="journal-card">
                        <div className="journal-card-media">
                          {post.image ? <img src={post.image} alt={post.imageAlt} /> : null}
                          <span className="project-index">0{idx + 1}</span>
                        </div>
                        <div className="journal-card-body">
                          <div className="journal-card-meta">
                            <span>{post.category}</span>
                            <span>
                              {post.publishedAt} · {post.readTime}
                            </span>
                          </div>
                          <h2>{post.title}</h2>
                          <p>{post.excerpt}</p>
                        </div>
                      </article>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </section>
      </div>

      {addModal ? (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAddModal(null);
          }}
        >
          <div className="admin-modal">
            <div className="admin-modal-head">
              <h2>
                {addModal === "service"
                  ? "Add New Service"
                  : addModal === "project"
                    ? "Add Selected Work Project"
                    : addModal === "capability"
                      ? "Add New Capability"
                      : addModal === "process"
                        ? "Add New Process Stage"
                        : "Publish New Journal Article"}
              </h2>
              <button
                type="button"
                className="admin-sidebar-toggle"
                aria-label="Close popup"
                onClick={() => setAddModal(null)}
              >
                <X size={16} />
              </button>
            </div>

            <form className="admin-form-grid" onSubmit={handleCreateSubmit}>
              {addModal === "service" ? (
                <>
                  <AdminImageField
                    label="Service Photo"
                    value={serviceDraft.image}
                    onChange={(img) => setServiceDraft((v) => ({ ...v, image: img }))}
                  />
                  <label>
                    Service Title
                    <input
                      required
                      value={serviceDraft.title}
                      onChange={(e) => setServiceDraft((v) => ({ ...v, title: e.target.value }))}
                      placeholder="e.g. Acrylic 3D Channel Letters"
                    />
                  </label>
                  <label>
                    Description
                    <textarea
                      required
                      rows={3}
                      value={serviceDraft.desc}
                      onChange={(e) => setServiceDraft((v) => ({ ...v, desc: e.target.value }))}
                      placeholder="Explain what this service offers..."
                    />
                  </label>
                  <label>
                    Deliverables (comma separated)
                    <input
                      value={serviceDraft.deliverables}
                      onChange={(e) =>
                        setServiceDraft((v) => ({ ...v, deliverables: e.target.value }))
                      }
                      placeholder="e.g. Channel letters, LED lighting, Installation"
                    />
                  </label>
                </>
              ) : null}

              {addModal === "project" ? (
                <>
                  <AdminImageField
                    label="Cover Photo"
                    value={projectDraft.image}
                    onChange={(img) => setProjectDraft((v) => ({ ...v, image: img }))}
                  />
                  <AdminMultiImageField
                    label="Additional Gallery Photos"
                    values={projectDraft.gallery}
                    onChange={(gallery) => setProjectDraft((v) => ({ ...v, gallery }))}
                  />
                  <AdminVideoListField
                    label="Project Videos"
                    values={projectDraft.videos}
                    onChange={(videos) => setProjectDraft((v) => ({ ...v, videos }))}
                  />
                  <div className="admin-two-col">
                    <label>
                      Project Title
                      <input
                        required
                        value={projectDraft.title}
                        onChange={(e) => setProjectDraft((v) => ({ ...v, title: e.target.value }))}
                        placeholder="e.g. JP Nagar Showroom Facade"
                      />
                    </label>
                    <label>
                      Category
                      <input
                        required
                        value={projectDraft.category}
                        onChange={(e) =>
                          setProjectDraft((v) => ({ ...v, category: e.target.value }))
                        }
                        placeholder="e.g. Illuminated signage"
                      />
                    </label>
                  </div>
                  <label>
                    Summary
                    <textarea
                      required
                      rows={2}
                      value={projectDraft.summary}
                      onChange={(e) => setProjectDraft((v) => ({ ...v, summary: e.target.value }))}
                      placeholder="Describe the project..."
                    />
                  </label>
                  <div className="admin-two-col">
                    <label>
                      Materials
                      <input
                        required
                        value={projectDraft.materials}
                        onChange={(e) =>
                          setProjectDraft((v) => ({ ...v, materials: e.target.value }))
                        }
                        placeholder="e.g. Cast acrylic & SS"
                      />
                    </label>
                    <label>
                      Scope
                      <input
                        required
                        value={projectDraft.scope}
                        onChange={(e) => setProjectDraft((v) => ({ ...v, scope: e.target.value }))}
                        placeholder="e.g. Fabrication & installation"
                      />
                    </label>
                  </div>
                </>
              ) : null}

              {addModal === "capability" ? (
                <>
                  <AdminImageField
                    label="Capability Photo"
                    value={capabilityDraft.image}
                    onChange={(img) => setCapabilityDraft((v) => ({ ...v, image: img }))}
                  />
                  <label>
                    Capability Title
                    <input
                      required
                      value={capabilityDraft.title}
                      onChange={(e) => setCapabilityDraft((v) => ({ ...v, title: e.target.value }))}
                      placeholder="e.g. UV Flatbed Printing"
                    />
                  </label>
                  <label>
                    Short Summary (Homepage)
                    <input
                      required
                      value={capabilityDraft.shortDesc}
                      onChange={(e) =>
                        setCapabilityDraft((v) => ({ ...v, shortDesc: e.target.value }))
                      }
                      placeholder="One-line summary..."
                    />
                  </label>
                  <label>
                    Full Description
                    <textarea
                      rows={2}
                      value={capabilityDraft.longDesc}
                      onChange={(e) =>
                        setCapabilityDraft((v) => ({ ...v, longDesc: e.target.value }))
                      }
                      placeholder="Detailed explanation for /capabilities..."
                    />
                  </label>
                  <label>
                    Specs (comma separated)
                    <input
                      value={capabilityDraft.specs}
                      onChange={(e) => setCapabilityDraft((v) => ({ ...v, specs: e.target.value }))}
                      placeholder="e.g. Direct-to-board print, Weatherproof ink"
                    />
                  </label>
                </>
              ) : null}

              {addModal === "process" ? (
                <>
                  <div className="admin-two-col">
                    <label>
                      Stage Title
                      <input
                        required
                        value={processDraft.title}
                        onChange={(e) => setProcessDraft((v) => ({ ...v, title: e.target.value }))}
                        placeholder="e.g. Site Survey"
                      />
                    </label>
                    <label>
                      Short Copy
                      <input
                        required
                        value={processDraft.copy}
                        onChange={(e) => setProcessDraft((v) => ({ ...v, copy: e.target.value }))}
                        placeholder="One-line stage summary..."
                      />
                    </label>
                  </div>
                  <label>
                    Stage Detail
                    <textarea
                      rows={3}
                      value={processDraft.detail}
                      onChange={(e) => setProcessDraft((v) => ({ ...v, detail: e.target.value }))}
                      placeholder="Explain what happens during this process stage..."
                    />
                  </label>
                  <div className="admin-two-col">
                    <label>
                      Client Input
                      <input
                        value={processDraft.clientInput}
                        onChange={(e) =>
                          setProcessDraft((v) => ({ ...v, clientInput: e.target.value }))
                        }
                        placeholder="e.g. Brand guidelines & facade photo"
                      />
                    </label>
                    <label>
                      Stage Output
                      <input
                        value={processDraft.output}
                        onChange={(e) => setProcessDraft((v) => ({ ...v, output: e.target.value }))}
                        placeholder="e.g. Production drawings & quote"
                      />
                    </label>
                  </div>
                </>
              ) : null}

              {addModal === "journal" ? (
                <>
                  <AdminImageField
                    label="Article Cover Photo"
                    value={journalDraft.image}
                    onChange={(img) => setJournalDraft((v) => ({ ...v, image: img }))}
                  />
                  <label>
                    Headline
                    <input
                      required
                      value={journalDraft.title}
                      onChange={(e) => setJournalDraft((v) => ({ ...v, title: e.target.value }))}
                      placeholder="e.g. Best Signage Materials for Bengaluru Monsoons"
                    />
                  </label>
                  <div className="admin-two-col">
                    <label>
                      Category
                      <input
                        required
                        value={journalDraft.category}
                        onChange={(e) =>
                          setJournalDraft((v) => ({ ...v, category: e.target.value }))
                        }
                        placeholder="e.g. Illuminated Signage"
                      />
                    </label>
                    <label>
                      URL Slug (optional)
                      <input
                        value={journalDraft.slug}
                        onChange={(e) => setJournalDraft((v) => ({ ...v, slug: e.target.value }))}
                        placeholder="auto-generated-from-title"
                      />
                    </label>
                  </div>
                  <label>
                    SEO Excerpt
                    <textarea
                      required
                      rows={2}
                      value={journalDraft.excerpt}
                      onChange={(e) => setJournalDraft((v) => ({ ...v, excerpt: e.target.value }))}
                      placeholder="Short summary for Google Search & Discover..."
                    />
                  </label>
                  <label>
                    Article Body
                    <textarea
                      rows={4}
                      value={journalDraft.body}
                      onChange={(e) => setJournalDraft((v) => ({ ...v, body: e.target.value }))}
                      placeholder="Write your article paragraphs..."
                    />
                  </label>
                </>
              ) : null}

              <div className="admin-modal-actions">
                <button type="button" className="admin-btn-ghost" onClick={() => setAddModal(null)}>
                  Cancel
                </button>
                <button type="submit" className="admin-btn-primary">
                  <Plus size={14} /> Add to List
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
