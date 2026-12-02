"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { ROUTES } from "./routes";

/**
 * Gedeelde state tussen de stappen van het bewindvoerdersformulier: alleen React Context, bewust zonder
 * sessionStorage (zoals de behandelhistorie-funnel). Een refresh zet het formulier terug naar de lege
 * beginstand; tussen de stappen blijft alles behouden ("Terug" en "Wijzig"). Uploads blijven als `File`
 * in het geheugen en worden nergens heen gestuurd.
 */

/** Stappen van de stappenindicator (Figma "Bewindvoerdersformulier", section "bewindsvoerderformulier"). */
export const BEWIND_STEPS = ["Bewindvoerder", "Bewindgegevens", "Klant", "Samenvatting"];

export { ROUTES };

export type SoortBewindvoerder = "particulier" | "zakelijk" | "";
export type Betaalvoorkeur = "incasso" | "email";
export type JaNee = "ja" | "nee" | "";

export type BewindState = {
  /** Test: gezet zodra iemand met de stapkiezer (rechtsboven) naar een stap springt; de succespagina stuurt dan niet terug naar het begin. */
  viaStapkiezer: boolean;
  // Stap 1: Bewindvoerder
  soort: SoortBewindvoerder;
  voornamen: string;
  tussenvoegsel: string;
  achternaam: string;
  /** yyyy-mm-dd (zie lib/datum.ts), leeg tot er een geldige datum is. */
  geboortedatum: string;
  /** Wat er in het datumveld getypt is; onderscheidt "niets ingevuld" van "ongeldige datum". */
  geboortedatumTekst: string;
  statutaireNaam: string;
  kvkNummer: string;
  email: string;
  /** Zakelijk: "E-mails over deze cliënt op een ander e-mailadres ontvangen?" (Figma "Form section" 14275:24933). */
  anderEmail: JaNee;
  /** Alleen bij `anderEmail === "ja"`: "E-mailadres voor correspondentie over deze cliënt". */
  emailCorrespondentie: string;
  telefoon: string;
  postbus: boolean;
  postcode: string;
  huisnummer: string;
  toevoeging: string;
  postbusnummer: string;
  plaats: string;
  /** Opgehaald via de adres-lookup of handmatig ingevoerd (zie `./adres.tsx`). */
  straat: string;
  woonplaats: string;
  handmatig: boolean;
  adresGevonden: boolean;
  // Stap 2: Bewindgegevens
  zaaknummer: string;
  startdatum: string;
  startdatumTekst: string;
  einddatum: string;
  einddatumTekst: string;
  beschikking: File[];
  identiteitsbewijs: File[];
  /** "Wil je betalingen doen of ontvangen?" (Figma stap 2); bepaalt of Betaalvoorkeur en Rekeningnummer getoond en gevraagd worden. */
  betalingen: JaNee;
  /** Leeg tot er gekozen is (Figma: Betaalvoorkeur begint zonder gekozen optie). */
  betaalvoorkeur: Betaalvoorkeur | "";
  iban: string;
  kenmerk: string;
  // Stap 3: Klant
  klantVoornamen: string;
  klantTussenvoegsel: string;
  klantAchternaam: string;
  klantGeboortedatum: string;
  klantGeboortedatumTekst: string;
  klantPostcode: string;
  klantHuisnummer: string;
  klantToevoeging: string;
  klantStraat: string;
  klantWoonplaats: string;
  klantHandmatig: boolean;
  klantAdresGevonden: boolean;
};

/** Particulier/Zakelijk, "Betalingen doen of ontvangen" en Betaalvoorkeur zijn bij binnenkomst niet gekozen (Figma). */
export const LEGE_STATE: BewindState = {
  viaStapkiezer: false,
  soort: "",
  voornamen: "",
  tussenvoegsel: "",
  achternaam: "",
  geboortedatum: "",
  geboortedatumTekst: "",
  statutaireNaam: "",
  kvkNummer: "",
  email: "",
  anderEmail: "",
  emailCorrespondentie: "",
  telefoon: "",
  postbus: false,
  postcode: "",
  huisnummer: "",
  toevoeging: "",
  postbusnummer: "",
  plaats: "",
  straat: "",
  woonplaats: "",
  handmatig: false,
  adresGevonden: false,
  zaaknummer: "",
  startdatum: "",
  startdatumTekst: "",
  einddatum: "",
  einddatumTekst: "",
  beschikking: [],
  identiteitsbewijs: [],
  betalingen: "",
  betaalvoorkeur: "",
  iban: "",
  kenmerk: "",
  klantVoornamen: "",
  klantTussenvoegsel: "",
  klantAchternaam: "",
  klantGeboortedatum: "",
  klantGeboortedatumTekst: "",
  klantPostcode: "",
  klantHuisnummer: "",
  klantToevoeging: "",
  klantStraat: "",
  klantWoonplaats: "",
  klantHandmatig: false,
  klantAdresGevonden: false,
};

type FunnelContextValue = {
  state: BewindState;
  setState: (update: Partial<BewindState>) => void;
};

const BewindFunnelContext = createContext<FunnelContextValue | null>(null);

export function BewindFunnelProvider({ children }: { children: ReactNode }) {
  const [state, setFullState] = useState<BewindState>(LEGE_STATE);

  return (
    <BewindFunnelContext.Provider
      value={{ state, setState: (update) => setFullState((current) => ({ ...current, ...update })) }}
    >
      {children}
    </BewindFunnelContext.Provider>
  );
}

export function useBewindFunnel() {
  const context = useContext(BewindFunnelContext);
  if (!context) throw new Error("useBewindFunnel moet binnen een BewindFunnelProvider gebruikt worden.");
  return context;
}
