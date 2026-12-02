import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "Aanmelden als bewindvoerder" };

/** Alleen voor de paginatitel: de pagina zelf is een clientcomponent en kan geen `metadata` exporteren. */
export default function HuidigBewindvoerderLayout({ children }: { children: ReactNode }) {
  return children;
}
