"use client";

import type { FormEvent } from "react";
import { KnopPijl, knopKlassen } from "./Knop";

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

const BADGE =
  "self-start rounded-full bg-[#fc682e] px-[14px] py-[7px] text-base font-semibold leading-[normal] text-white";

export default function Formulieren() {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => e.preventDefault();

  return (
    <div className="flex flex-col gap-6 min-[1100px]:flex-row">
      <form
        id="functiegroepkaart"
        onSubmit={onSubmit}
        className="flex flex-1 flex-col gap-8 self-stretch rounded-[32px] bg-[#fff2e9] p-[clamp(28px,2.67vw,56px)]"
      >
        <span className={BADGE}>Zelf verkennen</span>
        <div className="flex flex-col gap-[14px]">
          <h3 className="text-[clamp(28px,1.81vw,38px)] font-bold leading-[1.15]">
            Ontvang de functiegroepkaart
          </h3>
          <p className="text-[clamp(17px,0.9vw,19px)] leading-[1.55] text-[rgba(29,29,29,0.72)]">
            Een invulbare kaart waarmee jullie team één functiegroep beoordeelt
            voordat de volgende vacature er is.
          </p>
        </div>
        <ul className="flex flex-col gap-3">
          {CHECKS.map((c) => (
            <li key={c} className="flex items-center gap-3 text-[17px] font-medium leading-[normal]">
              <img src="/RSCampagne/check.svg" alt="" width={22} height={22} className="size-[22px] shrink-0" />
              {c}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-[18px]">
          <Veld naam="werkmail" label="Werkmail" placeholder="naam@organisatie.nl" type="email" />
          <Veld naam="organisatie" label="Organisatie" placeholder="Bijv. uitvoeringsorganisatie of gemeente" />
          <Veld naam="functiegroep" label="Functiegroep (optioneel)" placeholder="Bijv. informatiebeveiliging" />
        </div>
        <button type="submit" className={knopKlassen("primair", true)}>
          Ontvang de functiegroepkaart
          <KnopPijl />
        </button>
        <p className="text-[15px] leading-[1.5] text-black">
          Je ziet de PDF direct en ontvangt een kopie per e-mail.
        </p>
      </form>

      <form
        id="sourcinggesprek"
        onSubmit={onSubmit}
        className="flex flex-1 flex-col gap-8 self-stretch rounded-[32px] bg-black p-[clamp(28px,2.67vw,56px)]"
      >
        <span className={BADGE}>Gratis Sourcingcall</span>
        <div className="flex flex-col gap-[14px]">
          <h3 className="text-[clamp(28px,1.81vw,38px)] font-bold leading-[1.15] text-white">
            Bespreek jullie wervingsvraag
          </h3>
          <p className="text-[clamp(17px,0.9vw,19px)] leading-[1.55] text-[rgba(255,255,255,0.72)]">
            Neem één functiegroep mee. Samen verkennen we waar actieve sourcing
            kan helpen en wat er in de eerste maanden mogelijk is.
          </p>
        </div>
        <div className="flex flex-col gap-[18px]">
          <Veld donker naam="naam" label="Naam" placeholder="Voor- en achternaam" />
          <Veld donker naam="werkmail" label="Werkmail" placeholder="naam@organisatie.nl" type="email" />
          <Veld donker naam="organisatie" label="Organisatie" placeholder="Naam organisatie" />
        </div>
        <button type="submit" className={knopKlassen("primair", true)}>
          Plan een sourcinggesprek
          <KnopPijl />
        </button>
        <p className="text-[15px] leading-[1.5] text-[rgba(255,255,255,0.72)]">
          Na je aanvraag nemen wij binnen 2 werkdagen contact op om eenn gratis call in te plannen
        </p>
      </form>
    </div>
  );
}
