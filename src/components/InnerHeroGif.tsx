import { useEffect, useState } from "react";

interface InnerHeroGifProps {
  src?: string;
  className?: string;
  alt?: string;
  width?: number;
  height?: number;
}

export function InnerHeroGif({
  src = "/assets/hero-accent.gif",
  className = "inner-hero-gif",
  alt = "",
  width,
  height,
}: InnerHeroGifProps) {
  const [isReady, setIsReady] = useState(false);
  const [playCount, setPlayCount] = useState(0);

  useEffect(() => {
    if (typeof document === "undefined") return;

    const syncFromCurtain = () => {
      const state = document.body.dataset["curtainState"];
      if (state === "waiting") {
        setIsReady(false);
      } else {
        setIsReady(true);
        setPlayCount((c) => c + 1);
      }
    };

    syncFromCurtain();

    const observer = new MutationObserver(syncFromCurtain);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-curtain-state"],
    });

    return () => observer.disconnect();
  }, []);

  if (!isReady || playCount === 0) return null;

  return (
    <img
      key={playCount}
      src={`${src}?play=${playCount}`}
      alt={alt}
      className={className}
      width={width}
      height={height}
      aria-hidden={alt === "" ? true : undefined}
    />
  );
}
