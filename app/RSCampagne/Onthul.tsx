"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Sectie die `data-aan` krijgt zodra de helft ervan in beeld is (of, bij een
 * sectie die hoger is dan het scherm, zodra die het halve scherm vult; ook als
 * de sectie al voorbij is gescrold). De animaties zelf zijn pure CSS en
 * luisteren naar dat attribuut; zie Resultaten.module.css. Alles staat tot
 * dat moment op 0.
 */
export default function Onthul({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const sectie = useRef<HTMLElement>(null);
  const [aan, setAan] = useState(false);

  useEffect(() => {
    const el = sectie.current;
    if (!el) return;
    const waarnemer = new IntersectionObserver(
      ([e]) => {
        const scherm = e.rootBounds?.height ?? window.innerHeight;
        const halfZichtbaar =
          e.intersectionRatio >= 0.5 || e.intersectionRect.height >= scherm * 0.5;
        if (halfZichtbaar || e.boundingClientRect.bottom <= 0) {
          setAan(true);
          waarnemer.disconnect();
        }
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    );
    waarnemer.observe(el);
    return () => waarnemer.disconnect();
  }, []);

  return (
    <section id={id} className={className} data-aan={aan ? "" : undefined} ref={sectie}>
      {children}
    </section>
  );
}
