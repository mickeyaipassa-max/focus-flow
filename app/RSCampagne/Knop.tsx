import type { ReactNode } from "react";
import { VERLOOP, asset } from "./stijl";

type Variant = "primair" | "outline";

/** Klassen van de Figma-component "Button" (Campagne V1 knop). */
export function knopKlassen(variant: Variant = "primair", breed = false, breedMobiel = false) {
  const basis =
    "inline-flex h-14 items-center gap-3 rounded-full px-6 py-[18px] text-base font-semibold leading-[normal] transition-opacity hover:opacity-90 min-[720px]:h-auto min-[720px]:px-8 min-[720px]:py-5 min-[720px]:text-base min-[1800px]:text-[18px]";
  const kleur =
    variant === "primair"
      ? `${VERLOOP} text-white`
      : "border-[1.5px] border-solid border-[#fc682e] bg-white text-[#1d1d1d]";
  return `${basis} ${kleur}${breed ? " w-full justify-center" : ""}${breedMobiel ? " w-full justify-center min-[720px]:w-auto" : ""}`;
}

export function KnopPijl({ variant = "primair" }: { variant?: Variant }) {
  return (
    <img
      src={asset(variant === "primair" ? "arrow-wit.svg" : "arrow-donker.svg")}
      alt=""
      width={20}
      height={20}
      className="hidden size-5 shrink-0 min-[720px]:block"
    />
  );
}

export default function Knop({
  href,
  variant = "primair",
  breed = false,
  breedMobiel = false,
  children,
}: {
  href: string;
  variant?: Variant;
  breed?: boolean;
  /** Volle breedte tot 719px (gestapelde knoppen), daarboven op inhoudsbreedte. */
  breedMobiel?: boolean;
  children: ReactNode;
}) {
  return (
    <a href={href} className={knopKlassen(variant, breed, breedMobiel)}>
      {children}
      <KnopPijl variant={variant} />
    </a>
  );
}
