"use client";

import { useSyncExternalStore } from "react";

/**
 * Nagebootste inlogstatus voor de a.s.r.-prototypes (er is geen echte DigiD-koppeling): "Inloggen" in de header en
 * "Inloggen met DigiD" op de pagina zetten dezelfde status aan, "Uitloggen" zet hem uit. De status blijft bewaard
 * in sessionStorage (alleen tot het tabblad sluit), zodat de header op andere pagina's klopt met de pagina waar je
 * inlogde. Op de server en tijdens hydratatie is de status altijd "uitgelogd", zodat server en client gelijk starten.
 */

const SLEUTEL = "asr-prototype-ingelogd";
const luisteraars = new Set<() => void>();
/** Terugval als sessionStorage geblokkeerd is: dan geldt de status tot de pagina herlaadt. */
let geheugen = false;

function lees(): boolean {
  try {
    return window.sessionStorage.getItem(SLEUTEL) === "1";
  } catch {
    return geheugen;
  }
}

function abonneer(luisteraar: () => void) {
  luisteraars.add(luisteraar);
  window.addEventListener("storage", luisteraar);
  return () => {
    luisteraars.delete(luisteraar);
    window.removeEventListener("storage", luisteraar);
  };
}

function zet(ingelogd: boolean) {
  geheugen = ingelogd;
  try {
    if (ingelogd) window.sessionStorage.setItem(SLEUTEL, "1");
    else window.sessionStorage.removeItem(SLEUTEL);
  } catch {
    /* sessionStorage kan geblokkeerd zijn: dan werkt de status alleen niet over pagina's heen. */
  }
  luisteraars.forEach((luisteraar) => luisteraar());
}

export function useInlogstatus() {
  const ingelogd = useSyncExternalStore(abonneer, lees, () => false);
  return { ingelogd, inloggen: () => zet(true), uitloggen: () => zet(false) };
}
