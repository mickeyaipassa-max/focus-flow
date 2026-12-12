"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./Pil.module.css";

/**
 * Intro-pil boven een sectiekop. Zodra de pil volledig in beeld komt, pulseert
 * hij één keer subtiel (ease-in-out, zie Pil.module.css) zodat hij even opvalt.
 * Zonder JavaScript of met "minder beweging" blijft hij gewoon staan.
 */
export default function Pil({ className, children }: { className: string; children: ReactNode }) {
  const el = useRef<HTMLParagraphElement>(null);
  const [aan, setAan] = useState(false);

  useEffect(() => {
    const node = el.current;
    if (!node) return;
    const waarnemer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setAan(true);
          waarnemer.disconnect();
        }
      },
      { threshold: 1, rootMargin: "0px 0px -12% 0px" },
    );
    waarnemer.observe(node);
    return () => waarnemer.disconnect();
  }, []);

  return (
    <p ref={el} className={`${className}${aan ? ` ${styles.aan}` : ""}`}>
      {children}
    </p>
  );
}
