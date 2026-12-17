/**
 * Inhoud van de verbeterde GGZ-vergoedingspagina. De feiten komen van de live pagina
 * (asr.nl/zorgverzekering/vergoedingen, GGZ, 2027); de teksten zijn herschreven in begrijpelijke taal en
 * gegroepeerd rond de vraag van de bezoeker ("krijg ik het vergoed en wat moet ik doen?").
 *
 * Let op: de live pagina noemt depressie zowel als voorbeeld van wat vergoed wordt als van wat niet vergoed wordt.
 * Hier is gekozen voor: een depressie als stoornis wordt vergoed, lichte somberheid niet. Laat dit controleren.
 */

/** De aanvullende verzekeringen gegroepeerd op uitkomst: bij GGZ zijn er maar twee verschillende. */
export const AANVULLEND_MET_EXTRA = ["Aanvulling Extra", "Aanvulling Uitgebreid", "Aanvulling Optimaal"];
export const AANVULLEND_ZONDER_EXTRA = ["ZorgInstap", "ZorgBasis", "ZorgBewust", "ZorgGoed", "ZorgBeter", "ZorgBest", "Aanvulling Start"];

/** Nagebootste polis voor de ingelogde staat (er is geen echte DigiD-koppeling). */
export const MIJN_POLIS = { naam: "Mickey Aipassa", aanvullend: "Aanvulling Optimaal" };

export const VERGOED = [
  "Een verkennend gesprek, als niet duidelijk is welke hulp bij je past",
  "Onderzoek naar wat er aan de hand is (diagnostiek)",
  "Je behandeling",
  "Begeleiding bij medicijnen",
  "Opname in een GGZ-instelling",
];

export const NIET_VERGOED: { kop: string; punten: string[] }[] = [
  {
    kop: "Klachten die geen psychische stoornis zijn",
    punten: [
      "Lichte klachten zoals somberheid",
      "Problemen door werk, zoals overspannenheid of een burn-out",
      "Relatieproblemen",
      "Aanpassingsstoornissen",
    ],
  },
  {
    kop: "Hulp die geen behandeling is",
    punten: [
      "Psychosociale hulp en coaching",
      "Begeleiding bij leer- en ontwikkelingsstoornissen",
      "Intelligentieonderzoek en begeleiding bij hoogbegaafdheid",
      "Een rijbewijskeuring",
      "Diagnostiek als je daarna geen behandeling wilt",
      "Therapieën die niet wetenschappelijk bewezen zijn",
    ],
  },
  {
    kop: "Verslavingszorg zonder vervolg",
    punten: [
      "Afkicken (detox) zonder behandeling daarna",
      "Een opname voor verslaving zonder behandeling daarna",
      "Een opname voor verslaving in het buitenland, behalve in uitzonderlijke gevallen",
    ],
  },
  {
    kop: "Zorg die ergens anders vandaan betaald wordt",
    punten: [
      "Jeugdzorg (via de gemeente)",
      "Langdurige zorg (Wlz) en maatschappelijke ondersteuning (Wmo)",
      "Psychologische zorg in het ziekenhuis: die valt onder medisch-specialistische zorg",
    ],
  },
];

export const CONTRACTUELE_AFSPRAKEN = [
  "Mentale gezondheidsnetwerken, ook het verkennend gesprek",
  "Hoogspecialistische GGZ",
  "Esketamine-neusspray (Spravato)",
  "Elektroconvulsietherapie (ECT)",
  "Repetitieve transcraniële magnetische stimulatie (rTMS)",
];
