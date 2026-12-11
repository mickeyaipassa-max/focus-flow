"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#segmenten", tekst: "Ons platform" },
  { href: "#werkwijze", tekst: "Zo werkt het" },
  { href: "#om-case", tekst: "Over ons" },
  { href: "#vervolgstappen", tekst: "Contact" },
];

/**
 * Hamburgermenu voor viewports tot 719px (Figma "719 -"): een oranje
 * hamburger rechts in de hoofdbalk die een paneel met de navigatie en de
 * sourcing-call-knop onder de header opent.
 */
export default function MobielMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const sluit = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", sluit);
    return () => window.removeEventListener("keydown", sluit);
  }, [open]);

  return (
    <div className="min-[720px]:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobiel-menu"
        aria-label={open ? "Sluit menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="flex size-11 items-center justify-center"
      >
        <svg width="26" height="20" viewBox="0 0 26 20" fill="none" aria-hidden>
          {open ? (
            <path d="M3 2 23 18M23 2 3 18" stroke="#fc682e" strokeWidth="2.5" strokeLinecap="round" />
          ) : (
            <path d="M1.5 2h23M1.5 10h23M1.5 18h23" stroke="#fc682e" strokeWidth="2.5" strokeLinecap="round" />
          )}
        </svg>
      </button>
      {open && (
        <nav
          id="mobiel-menu"
          aria-label="Hoofdnavigatie"
          className="absolute inset-x-0 top-full z-20 flex flex-col gap-1 border-t border-solid border-[#e9e9e9] bg-white px-6 pb-6 pt-3 shadow-[0_20px_30px_rgba(0,0,0,0.1)]"
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-3 text-base leading-[18px] text-black"
            >
              {l.tekst}
            </a>
          ))}
          <a
            href="#sourcinggesprek"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center rounded-[90px] border border-solid border-[#fc682e] px-6 py-4 text-base leading-[18px] text-black"
          >
            Plan een sourcing call
          </a>
        </nav>
      )}
    </div>
  );
}
