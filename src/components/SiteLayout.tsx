import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Check, ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import ugFooterLogo from "@/assets/ug-footer-logo.png";
import ugHeaderLogo from "@/assets/ug-header-logo.png";
import ugIcon from "@/assets/ug-icon.png";
import { contactInfo, services } from "@/data/site-data";

const navItems = [
  { to: "/about" as const, label: "About" },
  { to: "/services" as const, label: "Services" },
  { to: "/work" as const, label: "Our work" },
  { to: "/capabilities" as const, label: "Capabilities" },
  { to: "/process" as const, label: "Process" },
];

export function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const pageRef = useRef<HTMLDivElement>(null);
  const closeMenu = () => setMenuOpen(false);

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

    const targets = Array.from(
      pageRef.current.querySelectorAll<HTMLElement>(
        ".intro-grid, .intro-stats > div, .project-card, .service-row, .service-detail-card, .capability-item, .capability-detail-card, .material-card, .process-step, .process-detail-row, .contact-quick-card, .contact-layout",
      ),
    );

    const viewportBottom = window.innerHeight * 0.96;
    const pending: HTMLElement[] = [];

    targets.forEach((el, index) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > viewportBottom) {
        el.dataset["reveal"] = "pending";
        el.style.transitionDelay = `${(index % 4) * 55}ms`;
        pending.push(el);
      }
    });

    if (pending.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.dataset["reveal"] = "visible";
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    );

    pending.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      pending.forEach((el) => {
        delete el.dataset["reveal"];
        el.style.transitionDelay = "";
      });
    };
  }, [pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="site-shell" id="top">
      <div className="topline">
        <span className="topline-brand">
          <img src={ugIcon} alt="" width={16} height={16} />
          BUILT FOR VISIBILITY. MADE TO LAST.
        </span>
        <span className="topline-right">
          BENGALURU, INDIA <i />
        </span>
      </div>

      <header className="site-header">
        <Link
          className="brand-lockup"
          to="/"
          aria-label="Ultimate Graphics home"
          onClick={closeMenu}
        >
          <img src={ugHeaderLogo} alt="Ultimate Graphics" />
        </Link>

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
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={pathname === item.to ? "nav-link is-active" : "nav-link"}
              onClick={closeMenu}
            >
              {item.label}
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
      </header>

      <nav
        className={menuOpen ? "mobile-drawer is-open" : "mobile-drawer"}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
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

      <div key={pathname} ref={pageRef} className="page-enter">
        {children}
      </div>

      <footer className="site-footer">
        <div className="footer-main">
          <Link className="footer-logo" to="/" aria-label="Ultimate Graphics home">
            <img src={ugFooterLogo} alt="Ultimate Graphics" loading="lazy" />
          </Link>
          <p>
            WE CREATE.
            <br />
            WE ILLUMINATE.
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
          <Link to="/contact">Let's talk</Link>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ULTIMATE GRAPHICS</span>
          <span>SIGNAGE / PRINTING / BRANDING / FABRICATION</span>
          <a href={`tel:${contactInfo.phone}`}>{contactInfo.phoneDisplay}</a>
        </div>
      </footer>

      <div className="mobile-action-bar" aria-label="Quick contact actions">
        <a className="mobile-action-call" href={`tel:${contactInfo.phone}`}>
          <Phone size={15} /> Call now
        </a>
        <a
          className="mobile-action-wa"
          href={`https://wa.me/${contactInfo.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={15} /> WhatsApp
        </a>
      </div>
    </main>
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
  const [enquiry, setEnquiry] = useState({
    name: "",
    service: defaultService ?? services[0]?.title ?? "Signage & LED Displays",
    details: "",
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);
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
    services.find((s) => s.title === enquiry.service) ?? services[0];

  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = `Hello Ultimate Graphics, I would like to enquire about a project.\n\nName: ${enquiry.name}\nService: ${enquiry.service}\nProject details: ${enquiry.details}`;
    window.open(
      `https://wa.me/${contactInfo.whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <form className="enquiry-form" onSubmit={submitEnquiry}>
      <span>PROJECT ENQUIRY</span>
      <label>
        Your name
        <input
          required
          value={enquiry.name}
          onChange={(event) => setEnquiry((v) => ({ ...v, name: event.target.value }))}
          placeholder="Enter your name"
        />
      </label>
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
              {services.map((service) => {
                const Icon = service.icon;
                const isSelected = enquiry.service === service.title;
                return (
                  <li key={service.n} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      className={
                        isSelected ? "service-dropdown-option is-selected" : "service-dropdown-option"
                      }
                      onClick={() => {
                        setEnquiry((v) => ({ ...v, service: service.title }));
                        setDropdownOpen(false);
                      }}
                    >
                      <span className="service-dropdown-opt-left">
                        <span className="service-dropdown-num">{service.n}</span>
                        <Icon size={14} strokeWidth={1.6} />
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
          value={enquiry.details}
          onChange={(event) => setEnquiry((v) => ({ ...v, details: event.target.value }))}
          placeholder="Size, location, timeline or anything we should know"
        />
      </label>
      <button type="submit" className="button button-light enquiry-submit">
        Send enquiry on WhatsApp <ArrowUpRight size={15} />
      </button>
    </form>
  );
}
