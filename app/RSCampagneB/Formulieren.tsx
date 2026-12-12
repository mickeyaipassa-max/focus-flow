"use client";

import type { FormEvent } from "react";

/**
 * Twee aanvraagformulieren. Er is (nog) geen backend of formulierdienst
 * gekoppeld. Het eerste formulier start direct de download van de
 * functiegroepkaart (PDF in /public); er wordt niets opgeslagen of verstuurd.
 * Het tweede formulier doet voorlopig niets.
 */
const KAART_PDF = "/RSCampagne/functiegroepkaart.pdf";
const KAART_BESTAND = "Functiegroepkaart-RocketSourcers.pdf";
function Veld({
  naam,
  label,
  placeholder,
  type = "text",
  donker = false,
}: {
  naam: string;
  label: string;
  placeholder: string;
  type?: string;
  donker?: boolean;
}) {
  const id = `${donker ? "gesprek" : "kaart"}-${naam}`;
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className={`text-[15px] font-medium leading-[normal] ${donker ? "text-white" : "text-[#1d1d1d]"}`}
      >
        {label}
      </label>
      <input
        id={id}
        name={naam}
        type={type}
        placeholder={placeholder}
        className={`w-full rounded-lg bg-white px-[18px] py-4 text-sm leading-[1.6] text-[#1d1d1d] outline-none placeholder:text-[#757575] min-[720px]:text-base min-[720px]:leading-[normal] min-[720px]:placeholder:text-[rgba(29,29,29,0.72)] focus-visible:ring-2 focus-visible:ring-[#fc682e] ${
          donker ? "border-0" : "border border-solid border-[#e4e4e4]"
        }`}
      />
    </div>
  );
}

const CHECKS = [
  "Hoe vaak komt de vraag terug?",
  "Welke profielen zijn nodig?",
  "Hoe groot is het bereik in de markt?",
  "Hoe houden we kandidaten warm?",
];

const BESPREKEN = [
  "Voor welke functie jullie vaak mensen zoeken",
  "Welke kandidaten jullie al kennen",
  "Welk zoekwerk wij kunnen overnemen",
  "Wat haalbaar is in de eerste maanden",
];

const PRIVACY_URL = "https://rocketsourcers.nl/privacyverklaring";

function Privacy() {
  return (
    <>
      {" "}
      <a href={PRIVACY_URL} target="_blank" rel="noopener" className="underline underline-offset-2 hover:no-underline">
        Lees onze privacyverklaring.
      </a>
    </>
  );
}

const BADGE =
  "self-center rounded-full bg-[#fc682e] px-[14px] py-[7px] text-xs font-semibold leading-[normal] text-white min-[720px]:self-start min-[720px]:text-base";

const KNOP_PIL =
  "flex w-full items-center justify-center gap-3 rounded-full px-6 py-5 text-base font-semibold leading-[normal] text-white transition-opacity hover:opacity-90 bg-linear-to-r from-[#ee7203] to-[#d93b09] min-[720px]:px-8 min-[1800px]:text-[18px]";

/** Tweede formulier: op mobiel 16px met 24px zijpadding (Figma 12013:908). */
const KNOP_PIL_KLEIN =
  "flex w-full items-center justify-center gap-3 rounded-full px-6 py-5 text-base font-semibold leading-[normal] text-white transition-opacity hover:opacity-90 bg-linear-to-r from-[#ee7203] to-[#d93b09] min-[720px]:px-8 min-[1800px]:text-[18px]";

function Checklijst({ items, donker = false }: { items: string[]; donker?: boolean }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((c) => (
        <li
          key={c}
          className={`flex items-center gap-3 text-sm font-medium leading-[1.6] min-[720px]:text-base min-[720px]:leading-[normal] ${donker ? "text-white" : "text-[#1d1d1d]"}`}
        >
          <img src="/RSCampagne/check.svg" alt="" width={22} height={22} className="size-[22px] shrink-0" />
          {c}
        </li>
      ))}
    </ul>
  );
}

export default function Formulieren() {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => e.preventDefault();

  const downloadKaart = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const a = document.createElement("a");
    a.href = KAART_PDF;
    a.download = KAART_BESTAND;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div className="flex flex-col gap-6 min-[1000px]:flex-row">
      <form
        id="functiegroepkaart"
        onSubmit={downloadKaart}
        className="flex min-w-0 flex-1 flex-col gap-8 self-stretch overflow-clip rounded-[32px] bg-white px-4 py-6 min-[720px]:p-8 shadow-[0_30px_60px_rgba(0,0,0,0.08)] min-[1240px]:p-[56px]"
      >
        <span className={BADGE}>Zelf aan de slag met de functiegroepkaart</span>
        <div className="flex flex-col gap-[14px] text-center min-[720px]:text-left">
          <h3 className="text-base font-bold leading-[27.6px] text-[#1d1d1d] min-[720px]:text-2xl min-[720px]:leading-[1.15]">
            Bereid jullie volgende vacature voor
          </h3>
          <p className="text-sm leading-[1.6] text-[rgba(29,29,29,0.72)] min-[720px]:text-base min-[720px]:leading-[1.55]">
            Neem één functiegroep waarvoor jullie steeds opnieuw zoeken en
            beantwoord vier vragen. Zo hebben jullie op een rij wie jullie
            zoeken, hoe vaak dat terugkomt en hoe jullie het contact met
            kandidaten warm houden.
          </p>
        </div>
        <Checklijst items={CHECKS} />
        <div className="flex flex-col gap-[18px]">
          <Veld naam="werkmail" label="Werkmail" placeholder="naam@organisatie.nl" type="email" />
          <Veld naam="organisatie" label="Organisatie" placeholder="Bijv. uitvoeringsorganisatie of gemeente" />
          <Veld naam="functiegroep" label="Welke functiegroep komt steeds terug? (optioneel)" placeholder="Bijv. informatiebeveiliging" />
        </div>
        <button type="submit" className={KNOP_PIL}>
          Ontvang de functiegroepkaart
        </button>
        <p className="text-center text-xs italic leading-[1.6] text-black min-[720px]:text-base min-[720px]:not-italic min-[720px]:leading-[1.5]">
          De PDF wordt direct gedownload.
          <Privacy />
        </p>
      </form>

      <form
        id="sourcinggesprek"
        onSubmit={onSubmit}
        className="flex min-w-0 flex-1 flex-col gap-8 self-stretch overflow-clip rounded-[32px] bg-black px-4 py-6 min-[720px]:p-8 shadow-[0_30px_60px_rgba(0,0,0,0.08)] min-[1240px]:p-[56px]"
      >
        <span className={BADGE}>Vrijblijvend gesprek</span>
        <div className="flex flex-col gap-[14px] text-center text-white min-[720px]:text-left">
          <h3 className="text-base font-bold leading-[27.6px] min-[720px]:text-2xl min-[720px]:leading-[1.15]">Bespreek jullie wervingsvraag</h3>
          <div className="text-sm leading-[1.6] min-[720px]:text-base min-[720px]:leading-[1.55]">
            <p>
              In dit gesprek kijken we samen waar jullie hulp bij nodig hebben
              en wat we in de eerste maanden kunnen doen. Geen pitch, wel een
              concreet beeld van wat mogelijk is.
            </p>
            <p>Dit bespreken we:</p>
          </div>
        </div>
        <Checklijst items={BESPREKEN} donker />
        <div className="flex flex-col gap-[18px]">
          <Veld donker naam="naam" label="Naam" placeholder="Voor- en achternaam" />
          <Veld donker naam="werkmail" label="Werkmail" placeholder="naam@organisatie.nl" type="email" />
          <Veld donker naam="organisatie" label="Organisatie" placeholder="Naam organisatie" />
        </div>
        <button type="submit" className={KNOP_PIL_KLEIN}>
          Plan een vrijblijvend gesprek
        </button>
        <p className="text-center text-xs italic leading-[1.6] text-white min-[720px]:text-base min-[720px]:not-italic min-[720px]:leading-[1.5]">
          Binnen 2 werkdagen nemen we contact op om het gesprek in te plannen.
          <Privacy />
        </p>
      </form>
    </div>
  );
}
