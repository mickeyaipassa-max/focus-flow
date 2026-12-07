"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Sectie die `data-aan` krijgt zodra de onderkant in beeld komt (of al voorbij
 * is). De animaties zelf zijn pure CSS en luisteren naar dat attribuut; zie
 * Resultaten.module.css. Alles staat tot dat moment op 0.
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
  const eind = useRef<HTMLSpanElement>(null);
  const [aan, setAan] = useState(false);

  useEffect(() => {
    const el = eind.current;
    if (!el) return;
    const waarnemer = new IntersectionObserver(([e]) => {
      // ook starten als de onderkant al boven het scherm ligt (snel gescrold / ankerlink)
      if (e.isIntersecting || e.boundingClientRect.bottom <= 0) {
        setAan(true);
        waarnemer.disconnect();
      }
    });
    waarnemer.observe(el);
    return () => waarnemer.disconnect();
  }, []);

  return (
    <section id={id} className={className} data-aan={aan ? "" : undefined}>
      {children}
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px" ref={eind} />
    </section>
  );
}
