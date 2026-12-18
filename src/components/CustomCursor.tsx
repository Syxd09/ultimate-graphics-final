import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "hover" | "view" | "hidden";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);

  const layerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;
    let currentMode: CursorMode = "default";
    let isVisible = false;

    const syncState = () => {
      const layer = layerRef.current;
      if (!layer) return;
      layer.dataset["hidden"] = !isVisible || currentMode === "hidden" ? "true" : "false";
      layer.dataset["mode"] = currentMode;
    };

    const resolveMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return "default";
      if (
        target.closest(".project-card, .service-detail-card, .service-row, [data-cursor='view']")
      ) {
        return "view";
      }
      if (
        target.closest(
          "a, button, [role='button'], .capability-item, .process-step, [data-cursor='hover']",
        )
      ) {
        return "hover";
      }
      return "default";
    };

    const onMouseMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      isVisible = true;
      currentMode = resolveMode(event.target);
      syncState();

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMouseDown = () => {
      if (layerRef.current) layerRef.current.dataset["pressed"] = "true";
    };
    const onMouseUp = () => {
      if (layerRef.current) layerRef.current.dataset["pressed"] = "false";
    };
    const onMouseLeave = () => {
      isVisible = false;
      syncState();
    };
    const onMouseEnter = () => {
      isVisible = true;
      syncState();
    };

    const tick = () => {
      const dx = targetX - ringX;
      const dy = targetY - ringY;
      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        ringX = targetX;
        ringY = targetY;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        }
        rafId = 0;
        return;
      }
      ringX += dx * 0.16;
      ringY += dy * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={layerRef}
      className="custom-cursor-layer"
      data-hidden="true"
      data-mode="default"
      data-pressed="false"
      aria-hidden="true"
    >
      <div className="cursor-ring" ref={ringRef}>
        <span className="cursor-label">VIEW</span>
      </div>
      <div className="cursor-reticle" ref={dotRef}>
        <span className="reticle-line top" />
        <span className="reticle-line right" />
        <span className="reticle-line bottom" />
        <span className="reticle-line left" />
      </div>
    </div>
  );
}
