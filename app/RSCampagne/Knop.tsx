import type { ReactNode } from "react";
import { VERLOOP, asset } from "./stijl";

type Variant = "primair" | "outline";

/** Klassen van de Figma-component "Button" (Campagne V1 knop). */
export function knopKlassen(variant: Variant = "primair", breed = false) {
  const basis =
    "inline-flex items-center gap-3 rounded-lg px-8 py-5 text-[18px] font-semibold leading-[normal] transition-opacity hover:opacity-90";
  const kleur =
    variant === "primair"
      ? `${VERLOOP} text-white`
      : "border-[1.5px] border-solid border-[#fc682e] bg-white text-[#1d1d1d]";
  return `${basis} ${kleur}${breed ? " w-full justify-center" : ""}`;
}

export function KnopPijl({ variant = "primair" }: { variant?: Variant }) {
  return (
    <img
      src={asset(variant === "primair" ? "arrow-wit.svg" : "arrow-donker.svg")}
      alt=""
      width={20}
      height={20}
      className="size-5 shrink-0"
    />
  );
}

export default function Knop({
  href,
  variant = "primair",
  breed = false,
  children,
}: {
  href: string;
  variant?: Variant;
  breed?: boolean;
  children: ReactNode;
}) {
  return (
    <a href={href} className={knopKlassen(variant, breed)}>
      {children}
      <KnopPijl variant={variant} />
    </a>
  );
}
