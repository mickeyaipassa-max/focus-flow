"use client";

import type { FormEvent } from "react";
import { KnopPijl } from "./Knop";

/**
 * Twee aanvraagformulieren. Er is (nog) geen backend of formulierdienst
 * gekoppeld: versturen doet voorlopig niets.
 */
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
        className={`w-full rounded-lg bg-white px-[18px] py-4 text-base leading-[normal] text-[#1d1d1d] outline-none placeholder:text-[rgba(29,29,29,0.72)] focus-visible:ring-2 focus-visible:ring-[#fc682e] ${
          donker ? "" : "border border-solid border-[#e4e4e4]"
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

const BADGE =
  "self-start rounded-full bg-[#fc682e] px-[14px] py-[7px] text-base font-semibold leading-[normal] text-white";

const KNOP_PIL =
  "flex w-full items-center justify-center gap-3 rounded-full px-8 py-5 text-[18px] font-semibold leading-[normal] text-white transition-opacity hover:opacity-90 bg-linear-to-r from-[#ee7203] to-[#d93b09]";

function Checklijst({ items, donker = false }: { items: string[]; donker?: boolean }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((c) => (
        <li
          key={c}
          className={`flex items-center gap-3 text-base font-medium leading-[normal] ${donker ? "text-white" : "text-[#1d1d1d]"}`}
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

  return (
    <div className="flex flex-col gap-6 min-[1000px]:flex-row">
      <form
        id="functiegroepkaart"
        onSubmit={onSubmit}
        className="flex min-w-0 flex-1 flex-col gap-8 self-stretch overflow-clip rounded-[32px] bg-white p-6 min-[720px]:p-8 shadow-[0_30px_60px_rgba(0,0,0,0.08)] min-[1240px]:p-[56px]"
      >
        <span className={BADGE}>Zelf aan de slag met een invulkaart</span>
        <div className="flex flex-col gap-[14px]">
          <h3 className="text-2xl font-bold leading-[1.15] text-[#1d1d1d]">
            Bereid jullie volgende vacature voor
          </h3>
          <p className="text-base leading-[1.55] text-[rgba(29,29,29,0.72)]">
            Na het invullen hebben jullie voor één functiegroep op een rij wie
            jullie zoeken, hoeveel kandidaten jullie kunnen bereiken en hoe
            jullie contact houden.
          </p>
        </div>
        <Checklijst items={CHECKS} />
        <div className="flex flex-col gap-[18px]">
          <Veld naam="werkmail" label="Werkmail" placeholder="naam@organisatie.nl" type="email" />
          <Veld naam="organisatie" label="Organisatie" placeholder="Bijv. uitvoeringsorganisatie of gemeente" />
          <Veld naam="functiegroep" label="Functiegroep (optioneel)" placeholder="Bijv. informatiebeveiliging" />
        </div>
        <button type="submit" className={KNOP_PIL}>
          Ontvang de invulkaart
          <KnopPijl />
        </button>
        <p className="text-center text-base leading-[1.5] text-black">
          Je ziet de PDF direct en ontvangt een kopie per e-mail.
        </p>
      </form>

      <form
        id="sourcinggesprek"
        onSubmit={onSubmit}
        className="flex min-w-0 flex-1 flex-col gap-8 self-stretch overflow-clip rounded-[32px] bg-black p-6 min-[720px]:p-8 shadow-[0_30px_60px_rgba(0,0,0,0.08)] min-[1240px]:p-[56px]"
      >
        <span className={BADGE}>Gratis Sourcinggesprek</span>
        <div className="flex flex-col gap-[14px] text-white">
          <h3 className="text-2xl font-bold leading-[1.15]">Bespreek jullie wervingsvraag</h3>
          <div className="text-base leading-[1.55]">
            <p>
              In het gratis gesprek kijken we samen waar jullie hulp bij nodig
              hebben en wat we in de eerste maanden kunnen doen.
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
        <button type="submit" className={KNOP_PIL}>
          Plan een gratis sourcinggesprek
          <KnopPijl />
        </button>
        <p className="text-center text-base leading-[1.5] text-white">
          Binnen 2 werkdagen nemen we contact op voor een gratis gesprek.
        </p>
      </form>
    </div>
  );
}
