import type { ReactNode } from "react";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-rsc-inter",
});

/**
 * Omvat /RSCampagneB (duplicaat van /RSCampagne voor variantentests). RocketSourcers' huisstijl gebruikt Inter (niet focus-flow's
 * eigen Avenir/Memphis uit de root layout), net als /RSmarketing en
 * /RocketDashboard.
 */
export default function RSCampagneLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${inter.variable} overflow-x-clip bg-white font-[family-name:var(--font-rsc-inter)] text-[#1d1d1d]`}
    >
      {children}
    </div>
  );
}
