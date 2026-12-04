/**
 * Gedeelde stijlconstanten voor /RSCampagne. Waarden komen 1-op-1 uit de
 * Figma-variabelen van "Home" (Campagne V1 — Landingspagina).
 *
 *  cream #fffaf3 · peach #fff2e9 · orange #fc682e · orange-strong #ee7203
 *  ink #1d1d1d · muted rgba(29,29,29,.72) · line #e4e4e4
 */

/** Inhoudsbreedte van 1600px; in Figma staat die op 250px marge in een 2100px-frame. */
export const CONTAINER = "mx-auto w-full max-w-[1600px] px-6 min-[1700px]:px-0";

/** Oranje verloop van CTA's en accenten. */
export const VERLOOP = "bg-linear-to-r from-[#ee7203] to-[#d93b09]";

/** Sectiekop (56px in Figma bij 2100px breed). */
export const H2 =
  "font-black uppercase leading-[1.05] tracking-[-0.01em] text-[clamp(34px,3.2vw,56px)]";

/** Eyebrow boven een sectiekop (22px). */
export const EYEBROW = "text-[clamp(17px,1.05vw,22px)] font-semibold";

/** Donker bruin-zwart verloop van de OM-kaart en slot-CTA. */
export function donkerVerloop(hoek: number): string {
  return `linear-gradient(${hoek}deg, rgb(26, 10, 0) 0%, rgb(39, 13, 0) 12.5%, rgb(53, 17, 0) 25%, rgb(67, 20, 0) 37.5%, rgb(74, 21, 0) 50%, rgb(54, 11, 0) 62.5%, rgb(36, 4, 0) 75%, rgb(18, 1, 0) 87.5%, rgb(10, 0, 0) 100%), linear-gradient(90deg, #000 0%, #000 100%)`;
}

/** Glaseffect van de kaarten op de lichte secties. */
export const GLAS_LICHT =
  "border-[1.5px] border-solid border-white/95 shadow-[0_30px_60px_rgba(0,0,0,0.08)]";

/** Pad naar een gedownload Figma-asset. */
export const asset = (naam: string) => `/RSCampagne/${naam}`;
