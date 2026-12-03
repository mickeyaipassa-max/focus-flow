import type { ReactNode } from "react";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rocket-inter",
});

/** Omvat /RocketDashboard. Zoals /RSmarketing in RocketSourcers' eigen huisstijl (Inter), niet in Avenir/Memphis uit de root layout. */
export default function RocketDashboardLayout({ children }: { children: ReactNode }) {
  return <div className={`${inter.variable} font-[family-name:var(--font-rocket-inter)]`}>{children}</div>;
}
