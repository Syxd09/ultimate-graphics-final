import { useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import ugHeaderLogo from "@/assets/ug-header-logo.png";

const CURTAIN_PALETTES = [
  { name: "red", bg: "#E11D48", isLight: false },
  { name: "yellow", bg: "#FFB800", isLight: true },
  { name: "pink", bg: "#FF2E93", isLight: false },
  { name: "blue", bg: "#0066FF", isLight: false },
  { name: "orange", bg: "#FF4D00", isLight: false },
  { name: "emerald", bg: "#10B981", isLight: false },
  { name: "purple", bg: "#7C3AED", isLight: false },
] as const;

const STORAGE_KEY = "ug_curtain_reload_idx";
const STRIP_COUNT = 10;

type CurtainPhase = "holding" | "wiping" | "idle";

function nextPaletteIndex(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const current = raw ? Number.parseInt(raw, 10) : -1;
    const next = Number.isFinite(current) ? (current + 1) % CURTAIN_PALETTES.length : 0;
    window.localStorage.setItem(STORAGE_KEY, String(next));
    return next;
  } catch {
    return 0;
  }
}

function isSameWorkLightboxTransition(a: string, b: string): boolean {
  const isWorkA = a === "/work" || a.startsWith("/work/");
  const isWorkB = b === "/work" || b.startsWith("/work/");
  return isWorkA && isWorkB;
}

export function ReloadingCurtain() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [phase, setPhase] = useState<CurtainPhase>("holding");
  const [paletteIdx, setPaletteIdx] = useState<number>(0);

  const isInitialLoad = useRef(true);
  const prevPathRef = useRef(pathname);
  const wipeTimerRef = useRef<number | null>(null);
  const doneTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (wipeTimerRef.current !== null) {
      window.clearTimeout(wipeTimerRef.current);
      wipeTimerRef.current = null;
    }
    if (doneTimerRef.current !== null) {
      window.clearTimeout(doneTimerRef.current);
      doneTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (pathname.startsWith("/admin") || phase === "idle") {
      document.body.dataset["curtainState"] = "ready";
    } else {
      document.body.dataset["curtainState"] = "waiting";
    }
  }, [phase, pathname]);

  // Initial load sequence
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("idle");
      return;
    }

    setPaletteIdx(nextPaletteIndex());
    setPhase("holding");

    wipeTimerRef.current = window.setTimeout(() => {
      setPhase("wiping");
    }, 180);

    doneTimerRef.current = window.setTimeout(() => {
      setPhase("idle");
      isInitialLoad.current = false;
    }, 1100);

    return clearTimers;
  }, []);

  // Capture internal link clicks to immediately raise the holding curtain
  useEffect(() => {
    if (typeof window === "undefined") return;

    const onDocumentClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const target = event.target instanceof Element ? event.target : null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;
      if (
        anchor.target === "_blank" ||
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("tel:") ||
        href.startsWith("mailto:") ||
        href.startsWith("#")
      ) {
        return;
      }

      const targetUrl = new URL(href, window.location.origin);
      if (targetUrl.origin !== window.location.origin) return;
      if (targetUrl.pathname === window.location.pathname) return;
      if (isSameWorkLightboxTransition(targetUrl.pathname, window.location.pathname)) return;

      clearTimers();
      setPaletteIdx(nextPaletteIndex());
      setPhase("holding");
    };

    document.addEventListener("click", onDocumentClick, true);
    return () => document.removeEventListener("click", onDocumentClick, true);
  }, []);

  // Trigger wipe once the new route renders
  useEffect(() => {
    if (isInitialLoad.current) {
      prevPathRef.current = pathname;
      return;
    }
    if (prevPathRef.current === pathname) return;
    const prevPath = prevPathRef.current;
    prevPathRef.current = pathname;

    if (isSameWorkLightboxTransition(prevPath, pathname)) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("idle");
      return;
    }

    clearTimers();
    setPhase("holding");

    wipeTimerRef.current = window.setTimeout(() => {
      setPhase("wiping");
    }, 120);

    doneTimerRef.current = window.setTimeout(() => {
      setPhase("idle");
    }, 1050);
  }, [pathname]);

  if (phase === "idle" || pathname.startsWith("/admin")) return null;

  const palette = CURTAIN_PALETTES[paletteIdx] ?? CURTAIN_PALETTES[0];
  const isWiping = phase === "wiping";

  return (
    <div id="ug-stagger-curtain" data-phase={phase} aria-hidden="true">
      {Array.from({ length: STRIP_COUNT }, (_, index) => (
        <div
          key={index}
          className="curtain-strip"
          style={{
            backgroundColor: palette.bg,
            transform: isWiping ? "translateY(-101%)" : "translateY(0%)",
            transitionDelay: `${index * 0.035}s`,
          }}
        />
      ))}

      <div
        className={isWiping ? "curtain-center is-wiping" : "curtain-center"}
        style={{ color: palette.isLight ? "#0b0b0d" : "#ffffff" }}
      >
        <img
          src={ugHeaderLogo}
          alt="Ultimate Graphics"
          className="curtain-logo"
          width={260}
          height={45}
          style={{
            filter: palette.isLight ? "brightness(0)" : "brightness(0) invert(1)",
          }}
        />
        <span className="curtain-subtitle">
          (EST. 2010 — ARCHITECTURAL SIGNAGE &amp; FABRICATION)
        </span>
      </div>
    </div>
  );
}
