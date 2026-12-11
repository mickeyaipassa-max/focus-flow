"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Houdt een met absolute coördinaten opgebouwd ontwerp (zoals de teamfoto's
 * in de hero of het resultatendashboard) op de ontworpen verhoudingen: het
 * "podium" is `width` × `height` px groot en wordt verkleind zodra de
 * beschikbare breedte smaller is (tot `minSchaal`; daaronder wordt het podium
 * links en rechts bijgesneden). Breder dan het ontwerp wordt gecentreerd.
 */
export default function Stage({
  width,
  height,
  minSchaal = 0,
  className = "",
  children,
}: {
  width: number;
  height: number;
  /** Ondergrens voor de schaal: smaller dan het ontwerp wordt het podium bijgesneden in plaats van verder verkleind. */
  minSchaal?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [schaal, setSchaal] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const meet = () => {
      if (el.clientWidth === 0) return; // verborgen variant (andere viewport)
      setSchaal(Math.min(1, Math.max(minSchaal, el.clientWidth / width)));
    };
    meet();
    const waarnemer = new ResizeObserver(meet);
    waarnemer.observe(el);
    return () => waarnemer.disconnect();
  }, [width, minSchaal]);

  const s = schaal ?? 1;

  return (
    <div
      ref={ref}
      className={`relative w-full ${className}`}
      style={{ height: height * s }}
    >
      <div
        className="absolute left-1/2 top-0 origin-top"
        style={{
          width,
          height,
          transform: `translateX(-50%) scale(${s})`,
          visibility: schaal === null ? "hidden" : "visible",
          // actuele schaal, zodat elementen (zoals labels) op vaste schermmaat kunnen blijven
          "--s": s,
        } as CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}
