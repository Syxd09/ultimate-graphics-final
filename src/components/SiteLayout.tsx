import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Check, ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import ugFooterLogo from "@/assets/ug-footer-logo.png";
import ugIcon from "@/assets/ug-icon.png";
import { InnerHeroGif } from "@/components/InnerHeroGif";
import { SocialLinks } from "@/components/SocialLinks";
import { contactInfo, services } from "@/data/site-data";
import { submitLeadFn } from "@/lib/admin-fns";
import { useCmsData } from "@/lib/cms-context";

const navItems = [
  { to: "/about" as const, label: "About" },
  { to: "/services" as const, label: "Services" },
  { to: "/work" as const, label: "Our work" },
  { to: "/capabilities" as const, label: "Capabilities" },
  { to: "/process" as const, label: "Process" },
  { to: "/journal" as const, label: "Journal" },
];

export function SiteLayout({ children }: { children: ReactNode }) {
  const { contact } = useCmsData();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const pageRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const closeMenu = () => {
    if (
      typeof document !== "undefined" &&
      document.activeElement instanceof HTMLElement &&
      drawerRef.current?.contains(document.activeElement)
    ) {
      document.activeElement.blur();
    }
    setMenuOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (typeof window === "undefined" || !pageRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = pageRef.current;
    let observer: IntersectionObserver | null = null;
    const pending: Array<{ el: HTMLElement; delay: string }> = [];

    const rafId = window.requestAnimationFrame(() => {
      const targets = Array.from(
        root.querySelectorAll<HTMLElement>(
          ".intro-grid, .intro-stats > div, .project-card, .service-row, .service-detail-card, .capability-item, .capability-detail-card, .material-card, .process-step, .process-detail-row, .contact-quick-card, .contact-layout, .journal-card",
        ),
      );

      const viewportBottom = window.innerHeight * 0.96;

      // Batch all layout reads in a clean animation frame before DOM writes
      targets.forEach((el, index) => {
        const rect = el.getBoundingClientRect();
        if (rect.top > viewportBottom) {
          pending.push({ el, delay: `${(index % 4) * 55}ms` });
        }
      });

      if (pending.length === 0) return;

      pending.forEach(({ el, delay }) => {
        el.dataset["reveal"] = "pending";
        el.style.transitionDelay = delay;
      });

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              el.dataset["reveal"] = "visible";
              observer?.unobserve(el);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
      );

      pending.forEach(({ el }) => observer?.observe(el));
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      pending.forEach(({ el }) => {
        delete el.dataset["reveal"];
        el.style.transitionDelay = "";
      });
    };
  }, [pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="site-shell" id="top">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
        <div className="brand-group">
          <Link
            className="brand-lockup"
            to="/"
            aria-label="Ultimate Graphics home"
            onClick={closeMenu}
          >
            <span className="brand-icon-box">
              <img src={ugIcon} alt="" width={30} height={30} />
            </span>
            <span className="brand-wordmark">ULTIMATE GRAPHICS</span>
          </Link>
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-tagline">
            Premier <strong>signage &amp; fabrication</strong> studio
          </span>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item, idx) => (
            <span className="nav-item-wrap" key={item.to}>
              {idx > 0 ? (
                <span className="nav-sep" aria-hidden="true">
                  /
                </span>
              ) : null}
              <Link
                to={item.to}
                className={pathname === item.to ? "nav-link is-active" : "nav-link"}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            </span>
          ))}
          <Link
            className={pathname === "/contact" ? "nav-contact is-active" : "nav-contact"}
            to="/contact"
            onClick={closeMenu}
          >
            START A PROJECT
          </Link>
        </nav>
      </header>

      <nav
        ref={drawerRef}
        className={menuOpen ? "mobile-drawer is-open" : "mobile-drawer"}
        aria-label="Mobile navigation"
        inert={!menuOpen}
      >
        {navItems.map((item, index) => (
          <Link
            key={item.to}
            to={item.to}
            className={pathname === item.to ? "mobile-drawer-link is-active" : "mobile-drawer-link"}
            style={{ transitionDelay: menuOpen ? `${index * 45}ms` : "0ms" }}
            onClick={closeMenu}
          >
            <span>0{index + 1}</span>
            <span>{item.label}</span>
          </Link>
        ))}
        <Link
          className={pathname === "/contact" ? "nav-contact is-active" : "nav-contact"}
          to="/contact"
          onClick={closeMenu}
        >
          Start a project <ArrowUpRight size={15} />
        </Link>
      </nav>

      <main id="main-content" key={pathname} ref={pageRef} className="page-enter">
        {children}
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <Link className="footer-logo" to="/" aria-label="Ultimate Graphics home">
            <img
              src={ugFooterLogo}
              alt="Ultimate Graphics"
              width={180}
              height={31}
              loading="lazy"
              decoding="async"
            />
          </Link>
          <p className="footer-tagline">
            WE CREATE.
            <br />
            <span className="footer-illuminate">WE ILLUMINATE.</span>
          </p>
          <button type="button" className="footer-top" onClick={scrollToTop}>
            BACK TO TOP <ArrowUpRight size={15} />
          </button>
        </div>

        <div className="footer-links-bar">
          <Link to="/">Home</Link>
          <Link to="/about">Who we are</Link>
          <Link to="/work">Selected work</Link>
          <Link to="/services">What we do</Link>
          <Link to="/capabilities">Capabilities</Link>
          <Link to="/process">How we work</Link>
          <Link to="/journal">Journal</Link>
          <Link to="/contact">Let's talk</Link>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ULTIMATE GRAPHICS</span>
          <span>SIGNAGE / PRINTING / BRANDING / FABRICATION</span>
          <a href={`mailto:${contact.email || contactInfo.email}`}>
            {contact.email || contactInfo.email}
          </a>
          <a href={`tel:${contact.phone || contactInfo.phone}`}>
            {contact.phoneDisplay || contactInfo.phoneDisplay}
          </a>
          <SocialLinks variant="footer" />
        </div>
      </footer>

      <div className="mobile-action-bar" aria-label="Quick contact actions">
        <a className="mobile-action-call" href={`tel:${contact.phone || contactInfo.phone}`}>
          <Phone size={15} /> Call now
        </a>
        <a
          className="mobile-action-wa"
          href={`https://wa.me/${contact.whatsappNumber || contactInfo.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={15} /> WhatsApp
        </a>
      </div>
    </div>
  );
}

interface PageHeroProps {
  kickerLeft: string;
  kickerRight: string;
  title: ReactNode;
  lead: string;
}

export function PageHero({ kickerLeft, kickerRight, title, lead }: PageHeroProps) {
  return (
    <section className="inner-hero">
      <div className="inner-hero-grain" aria-hidden="true" />
      <InnerHeroGif />
      <div className="inner-hero-inner">
        <div className="section-kicker light">
          <span>{kickerLeft}</span>
          <span>{kickerRight}</span>
        </div>
        <h1>{title}</h1>
        <div className="inner-hero-bottom">
          <p>{lead}</p>
          <Link className="text-link" to="/">
            Back to overview <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function EnquiryForm({ defaultService }: { defaultService?: string }) {
  const cms = useCmsData();
  const serviceOptions = cms.services.length > 0 ? cms.services : services;
  const [enquiry, setEnquiry] = useState({
    name: "",
    phone: "",
    service: defaultService ?? serviceOptions[0]?.title ?? "Signage & LED Displays",
    details: "",
    website: "",
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const selectedServiceObj =
    serviceOptions.find((s) => s.title === enquiry.service) ?? serviceOptions[0];

  const [popupBlockedUrl, setPopupBlockedUrl] = useState<string | null>(null);

  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = enquiry.name.trim().slice(0, 80);
    const trimmedPhone = enquiry.phone.trim().slice(0, 30);
    const trimmedDetails = enquiry.details.trim().slice(0, 1000);

    void submitLeadFn({
      data: {
        name: trimmedName,
        phone: trimmedPhone,
        service: enquiry.service,
        details: trimmedDetails,
        source: typeof window !== "undefined" ? window.location.pathname : "/",
        website: enquiry.website,
      },
    })
      .then(() => setSavedNotice(true))
      .catch(() => {});

    const message = `Hello Ultimate Graphics, I would like to enquire about a project.\n\nName: ${trimmedName}${trimmedPhone ? `\nPhone: ${trimmedPhone}` : ""}\nService: ${enquiry.service}\nProject details: ${trimmedDetails}`;
    const url = `https://wa.me/${cms.contact.whatsappNumber || contactInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;
    const win = window.open(url, "_blank", "noopener,noreferrer");
    setPopupBlockedUrl(win ? null : url);
  };

  return (
    <form className="enquiry-form" onSubmit={submitEnquiry}>
      <input
        type="text"
        name="website"
        value={enquiry.website}
        onChange={(event) => setEnquiry((v) => ({ ...v, website: event.target.value }))}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
      />
      <div className="enquiry-form-head">
        <span>PROJECT BRIEF</span>
        <span>BENGALURU STUDIO</span>
      </div>
      <div className="enquiry-row-2">
        <label>
          Name
          <input
            required
            maxLength={80}
            value={enquiry.name}
            onChange={(event) => setEnquiry((v) => ({ ...v, name: event.target.value }))}
            placeholder="Your full name"
          />
        </label>
        <label>
          Phone / WhatsApp
          <input
            type="tel"
            maxLength={30}
            value={enquiry.phone}
            onChange={(event) => setEnquiry((v) => ({ ...v, phone: event.target.value }))}
            placeholder="98450 00000"
          />
        </label>
      </div>
      <div className="enquiry-field">
        <span className="enquiry-field-label">What do you need?</span>
        <div className="service-dropdown" ref={dropdownRef} data-open={dropdownOpen}>
          <button
            type="button"
            className="service-dropdown-trigger"
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            onClick={() => setDropdownOpen((v) => !v)}
          >
            <span className="service-dropdown-value">
              {selectedServiceObj ? (
                <span className="service-dropdown-num">{selectedServiceObj.n}</span>
              ) : null}
              <span>{enquiry.service}</span>
            </span>
            <ChevronDown size={15} className="service-dropdown-chevron" />
          </button>

          {dropdownOpen ? (
            <ul className="service-dropdown-menu" role="listbox" aria-label="Select a service">
              {serviceOptions.map((service) => {
                const iconMatch = services.find((s) => s.n === service.n);
                const Icon = iconMatch?.icon;
                const isSelected = enquiry.service === service.title;
                return (
                  <li key={service.n} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      className={
                        isSelected
                          ? "service-dropdown-option is-selected"
                          : "service-dropdown-option"
                      }
                      onClick={() => {
                        setEnquiry((v) => ({ ...v, service: service.title }));
                        setDropdownOpen(false);
                      }}
                    >
                      <span className="service-dropdown-opt-left">
                        <span className="service-dropdown-num">{service.n}</span>
                        {Icon ? <Icon size={14} strokeWidth={1.6} /> : null}
                        <span>{service.title}</span>
                      </span>
                      {isSelected ? <Check size={14} className="service-dropdown-check" /> : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </div>
      </div>
      <label>
        Tell us about the project
        <textarea
          required
          rows={3}
          maxLength={1000}
          value={enquiry.details}
          onChange={(event) => setEnquiry((v) => ({ ...v, details: event.target.value }))}
          placeholder="Size, location, timeline or anything we should know"
        />
      </label>
      <button type="submit" className="button button-light enquiry-submit">
        <span>Send enquiry on WhatsApp</span>
        <ArrowUpRight size={15} />
      </button>
      {savedNotice ? (
        <span className="enquiry-saved-note">
          Enquiry saved to our team &amp; opening WhatsApp.
        </span>
      ) : null}
      {popupBlockedUrl ? (
        <a
          className="underlined-link"
          href={popupBlockedUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Tap here to open WhatsApp <ArrowUpRight size={14} />
        </a>
      ) : null}
    </form>
  );
}
