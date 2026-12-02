import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "./components/ui";
import "./metstrade.css";

/**
 * Metstrade Young Professionals Club, built from the Figma page
 * "Young Professionals Club" (file 09JVpW5Zsx4p6lvbSYAxMb, node 23:702).
 * Plus Jakarta Sans is the METSTRADE site font (YP/* text styles in Figma).
 */
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-yp",
});

export const metadata: Metadata = {
  title: {
    default: "Young Professionals Club · Metstrade",
    template: "%s · Metstrade Young Professionals Club",
  },
  description: "See what boats can do today and discover where your skills could take you.",
  // Concept with illustrative content: keep it out of search results.
  robots: { index: false, follow: false },
};

export default function MetstradeLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${jakarta.variable} yp`}>
      <main>{children}</main>
      <Footer />
    </div>
  );
}
