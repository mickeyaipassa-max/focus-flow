import { ADRES_ONBEKEND, isOpzoekbaar } from "../bewindsvoerder/adres";
import { FOUT as BASIS, isNederlandseIban, type Fouten } from "../bewindsvoerder/validatie";

/*
 * Stap 1, "Je aanvraag", van het bewindvoerdersformulier op asr.nl (live), zoals nagebouwd in Figma
 * (Bewindvoerdersformulier, pagina "Huidig", frame "1 Je aanvraag" en de varianten ernaast).
 * Foutteksten zijn de live teksten; teksten die live niet zijn nagelopen staan als "voorstel" gemarkeerd.
 */

export type JaNee = "ja" | "nee" | "";
export type Regelen = "adres" | "betalingsregeling" | "polisblad" | "achterstand" | "afmelden" | "eigenrisico" | "";

export type AanvraagState = {
  /** "Ben je bij ons geregistreerd als bewindvoerder van deze cliënt?" */
  geregistreerd: JaNee;
  /** "Gaat het om een zorgverzekering?" Bij Nee stopt de flow met een alert. */
  zorgverzekering: JaNee;

  // Geregistreerd (Ja): "Wat wil je regelen voor je client?"
  regelen: Regelen;
  postcode: string;
  huisnummer: string;
  toevoeging: string;
  straat: string;
  plaats: string;
  handmatig: boolean;
  adresGevonden: boolean;
  /** "Eigen risico" of "Premie". */
  betalingsregelingRekening: "eigenrisico" | "premie" | "";
  jarenPolisblad: string[];
  afmeldDatum: string;
  afmeldDatumTekst: string;
  afmeldRekening: "wijzigen" | "hetzelfde" | "";
  afmeldPostadres: "wijzigen" | "hetzelfde" | "";
  jarenEigenRisico: string[];

  // Niet geregistreerd (Nee)
  welkeVerzekering: "asr" | "ikkieszelf" | "";
  startdatum: string;
  startdatumTekst: string;
  betaalvoorkeur: "incasso" | "email" | "";
  iban: string;
  overzichtAchterstand: JaNee;
  polisbladOntvangen: JaNee;
  postadresWijzigen: JaNee;
};

export const LEGE_STATE: AanvraagState = {
  geregistreerd: "",
  zorgverzekering: "",
  regelen: "",
  postcode: "",
  huisnummer: "",
  toevoeging: "",
  straat: "",
  plaats: "",
  handmatig: false,
  adresGevonden: false,
  betalingsregelingRekening: "",
  jarenPolisblad: [],
  afmeldDatum: "",
  afmeldDatumTekst: "",
  afmeldRekening: "",
  afmeldPostadres: "",
  jarenEigenRisico: [],
  welkeVerzekering: "",
  startdatum: "",
  startdatumTekst: "",
  betaalvoorkeur: "",
  iban: "",
  overzichtAchterstand: "",
  polisbladOntvangen: "",
  postadresWijzigen: "",
};

export const FOUT = {
  jaNee: BASIS.jaNeeLeeg,
  regelen: "Je hebt niets gekozen. Kies wat je wil regelen.",
  welkeVerzekering: "Je hebt niets gekozen. Kies om welke zorgverzekering het gaat.",
  datumLeeg: "Je hebt niets ingevuld. Vul een datum in.",
  betaalvoorkeur: "Je hebt niets gekozen. Kies een betaalvoorkeur.",
  ibanLeeg: "Je hebt niets ingevuld. Vul het nummer van je betaalrekening in.",
  // Voorstel: live niet nagelopen.
  rekening: "Je hebt niets gekozen. Kies voor welke rekening je een betalingsregeling wilt aanvragen.",
  jaren: "Je hebt niets gekozen. Kies minimaal één jaar.",
  wijzigenOfLaten: "Je hebt niets gekozen. Kies wijzigen of hetzelfde laten.",
} as const;

const POSTCODE = /^\d{4} ?[a-zA-Z]{2}$/;

function datum(iso: string, tekst: string) {
  if (iso) return null;
  return tekst.trim() ? BASIS.datumOngeldig : FOUT.datumLeeg;
}

export function valideerAanvraag(s: AanvraagState): Fouten {
  const f: Fouten = {};
  if (!s.geregistreerd) {
    f.geregistreerd = FOUT.jaNee;
    return f;
  }
  if (!s.zorgverzekering) {
    f.zorgverzekering = FOUT.jaNee;
    return f;
  }
  // Geen zorgverzekering: de flow stopt hier, er is niets meer te valideren.
  if (s.zorgverzekering === "nee") return f;

  if (s.geregistreerd === "ja") {
    if (!s.regelen) f.regelen = FOUT.regelen;
    if (s.regelen === "adres") {
      const postcode = s.postcode.trim();
      if (!postcode) f.postcode = BASIS.postcodeLeeg;
      else if (!POSTCODE.test(postcode)) f.postcode = BASIS.postcodeOngeldig;
      const nummer = s.huisnummer.trim();
      if (!nummer) f.huisnummer = BASIS.huisnummerLeeg;
      else if (!/^\d+$/.test(nummer) || Number(nummer) < 1) f.huisnummer = BASIS.huisnummerTeLaag;
      else if (Number(nummer) > 99999) f.huisnummer = BASIS.huisnummerTeHoog;
      if (!s.handmatig && !s.adresGevonden && !f.huisnummer && isOpzoekbaar(s.postcode, s.huisnummer)) f.huisnummer = ADRES_ONBEKEND;
      if (s.handmatig) {
        if (!s.straat.trim()) f.straat = BASIS.straatLeeg;
        if (!s.plaats.trim()) f.plaats = BASIS.woonplaatsLeeg;
      }
    }
    if (s.regelen === "betalingsregeling" && !s.betalingsregelingRekening) f.betalingsregelingRekening = FOUT.rekening;
    if (s.regelen === "polisblad" && !s.jarenPolisblad.length) f.jarenPolisblad = FOUT.jaren;
    if (s.regelen === "eigenrisico" && !s.jarenEigenRisico.length) f.jarenEigenRisico = FOUT.jaren;
    if (s.regelen === "afmelden") {
      const fout = datum(s.afmeldDatum, s.afmeldDatumTekst);
      if (fout) f.afmeldDatum = fout;
      if (!s.afmeldRekening) f.afmeldRekening = FOUT.wijzigenOfLaten;
      if (!s.afmeldPostadres) f.afmeldPostadres = FOUT.wijzigenOfLaten;
    }
  } else {
    if (!s.welkeVerzekering) f.welkeVerzekering = FOUT.welkeVerzekering;
    const fout = datum(s.startdatum, s.startdatumTekst);
    if (fout) f.startdatum = fout;
    if (!s.betaalvoorkeur) f.betaalvoorkeur = FOUT.betaalvoorkeur;
    if (!s.iban.trim()) f.iban = FOUT.ibanLeeg;
    else if (!isNederlandseIban(s.iban)) f.iban = BASIS.ibanOngeldig;
    if (!s.overzichtAchterstand) f.overzichtAchterstand = FOUT.jaNee;
    if (!s.polisbladOntvangen) f.polisbladOntvangen = FOUT.jaNee;
    if (!s.postadresWijzigen) f.postadresWijzigen = FOUT.jaNee;
  }
  return f;
}
