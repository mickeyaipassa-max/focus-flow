import type { CSSProperties } from "react";
import Knop from "./Knop";
import Stage from "./Stage";
import styles from "./Hero.module.css";
import { asset } from "./stijl";

/** Podium-coördinaten: y is in het ontwerp gemeten vanaf de bovenkant van de hero; het podium begint op y = 497. */
const Y0 = 497;

type Foto = {
  naam: string;
  alt: string;
  x: number;
  y: number;
  b: number;
  /** Uitsnede van het (vierkante) beeld binnen het kader, in procenten */
  beeldLinks: number;
  beeldBreedte: number;
};

const FOTOS: Record<string, Foto> = {
  t2: { naam: "team-2.png", alt: "", x: 222, y: 509, b: 464, beeldLinks: 1.29, beeldBreedte: 107.76 },
  t3: { naam: "team-3.png", alt: "", x: 536, y: 509, b: 432, beeldLinks: -8.33, beeldBreedte: 115.74 },
  t4: { naam: "team-4.png", alt: "", x: 831, y: 532, b: 521, beeldLinks: -2.26, beeldBreedte: 91.65 },
  t5: { naam: "team-5.png", alt: "", x: 1200, y: 509, b: 300, beeldLinks: -9.54, beeldBreedte: 119.08 },
  t6: { naam: "team-6.png", alt: "", x: 1471, y: 509, b: 329, beeldLinks: -21.58, beeldBreedte: 151.98 },
  t7: { naam: "team-7.png", alt: "", x: 1720, y: 509, b: 380, beeldLinks: 7.89, beeldBreedte: 105.26 },
  t1: { naam: "team-1.png", alt: "", x: 0, y: 497, b: 382, beeldLinks: -26.18, beeldBreedte: 130.89 },
};

function Teamfoto({ foto }: { foto: Foto }) {
  return (
    <div
      className="pointer-events-none absolute h-[500px] overflow-hidden"
      style={{ left: foto.x, top: foto.y - Y0, width: foto.b }}
    >
      <img
        src={asset(foto.naam)}
        alt={foto.alt}
        className="absolute top-0 h-full max-w-none"
        style={{ left: `${foto.beeldLinks}%`, width: `${foto.beeldBreedte}%` }}
      />
    </div>
  );
}

/**
 * Labels: in het 2100-frame 19px (schalen mee met het podium); in de frames
 * 1440 en 1240 staan ze op vaste schermmaat (16px, padding 20/12, radius 8),
 * ook al schaalt het podium eromheen; tot 719px zijn ze 12px (`--lf`). `--s` is
 * de schaal van het podium.
 */
const LABEL =
  "absolute whitespace-nowrap text-[length:calc(var(--lf,16px)/var(--s))] px-[calc(var(--lf,16px)*1.25/var(--s))] py-[calc(var(--lf,16px)*0.75/var(--s))] rounded-[calc(var(--lf,16px)*0.5/var(--s))] min-[1800px]:rounded-lg min-[1800px]:px-5 min-[1800px]:py-3 min-[1800px]:text-[19px] font-bold uppercase leading-[normal] tracking-[0.02em] shadow-[0_8px_20px_rgba(0,0,0,0.14)]";

const WIT = "bg-white text-[#1d1d1d]";
const ZACHT = "bg-[#fff2e9] text-[#fc682e]";

/**
 * Alle statussen staan in rijen vanaf de onderkant van de hero (`rij` 0 is de
 * onderste): de onderste rij eindigt altijd 72px boven de onderkant van de
 * sectie, de rijen erboven volgen daar met een vaste tussenruimte op (zie
 * `.rij` in Hero.module.css). Zo vallen ze op elke schermbreedte binnen beeld.
 *
 * De keten, in volgorde van links naar rechts. Voeg een regel toe of haal er
 * een weg; de animatie (verschijnen, puls) volgt vanzelf.
 */
const KETEN = [
  { tekst: "Weer bij nul beginnen", kleur: "bg-black text-white", x: 230, rij: 1 },
  { tekst: "Benaderd", kleur: WIT, x: 720, rij: 0 },
  { tekst: "Timing klopt nog niet", kleur: ZACHT, x: 1000, rij: 1 },
  { tekst: "Warm contact", kleur: "bg-[#ee7203] text-white", x: 1440, rij: 0 },
  { tekst: "Opnieuw in beeld", kleur: "bg-[#fc682e] text-white", x: 1720, rij: 2 },
];

/**
 * Extra statussen die steeds even in beeld komen en weer verdwijnen. Per chip
 * kies je de plek (`plek`, een index in PLEKKEN); de starttijd volgt vanzelf:
 * alle chips staan even ver uit elkaar binnen één cyclus (CYCLUS, gelijk aan de
 * duur van `komt` in Hero.module.css). Zet chips op dezelfde plek minstens
 * 5s uit elkaar (dus bij 11 chips: niet meer dan drie per plek, niet direct na
 * elkaar). Houd de teksten kort, zodat ze niet over de keten of de plek ernaast
 * heen lopen: plek 0, 1 en 2 vragen kortere teksten dan plek 3 en 4.
 */
const CYCLUS = 21;
const PLEKKEN = [
  { x: 60, rij: 0 },
  { x: 1010, rij: 0 },
  { x: 1650, rij: 1 },
  { x: 640, rij: 2 },
  { x: 60, rij: 2 },
];
const EXTRA = [
  { tekst: "Kandidaat niet bereikbaar", kleur: WIT, plek: 3 },
  { tekst: "Referentie gevraagd", kleur: WIT, plek: 0 },
  { tekst: "Reageert niet", kleur: ZACHT, plek: 1 },
  { tekst: "Afspraak", kleur: ZACHT, plek: 2 },
  { tekst: "Zelfde profiel, nieuwe zoektocht", kleur: ZACHT, plek: 3 },
  { tekst: "Netwerk uitgebreid", kleur: WIT, plek: 4 },
  { tekst: "Gesprek gepland", kleur: ZACHT, plek: 0 },
  { tekst: "Interesse", kleur: WIT, plek: 1 },
  { tekst: "Vacature staat open, netwerk leeg", kleur: WIT, plek: 3 },
  { tekst: "Wacht op budget", kleur: WIT, plek: 2 },
  { tekst: "Vacature opent", kleur: ZACHT, plek: 4 },
];

/** Seconden als CSS-waarde; en een stijlobject met CSS-variabelen. */
const sec = (n: number) => `${n.toFixed(2)}s`;
const vars = (o: Record<string, string>) => o as CSSProperties;

export default function Hero() {
  return (
    <section className={`${styles.sectie} relative overflow-hidden bg-[#fffaf3] pt-14 min-[720px]:pt-[72px] min-[1240px]:pt-[100px] min-[1800px]:pt-[clamp(56px,4.76vw,100px)]`}>
      <div className="mx-auto flex w-full flex-col items-center gap-7 px-6 text-center min-[720px]:px-[50px] min-[905px]:px-8 min-[1240px]:w-[1112px] min-[1240px]:px-0 min-[1440px]:w-[1300px] min-[1800px]:w-[1450px]">
        <p className="text-[18px] font-semibold leading-[normal] text-[#fc682e] min-[720px]:text-[20px] min-[1240px]:text-[22px] min-[1800px]:text-[clamp(18px,1.05vw,22px)]">
          Voor recruitmentteams in <br className="min-[720px]:hidden" />
          de publieke sector
        </p>
        <h1 className="text-[26px] font-black uppercase leading-none tracking-[-0.02em] min-[720px]:text-[30px] min-[1240px]:text-[58px] min-[1440px]:text-[68px] min-[1800px]:text-[clamp(68px,4.8vw,84px)]">
          <span className="text-black">Jullie volgende vacature hoeft</span>{" "}
          <span className="text-[#fc682e]">niet bij nul te beginnen.</span>
        </h1>
        <p className="max-w-[900px] text-sm leading-[1.4] text-[rgba(29,29,29,0.72)] min-[720px]:text-base min-[720px]:leading-[26px] min-[1240px]:leading-[1.55] min-[1800px]:text-[clamp(18px,1vw,21px)]">
          Onze sourcers brengen de arbeidsmarkt voor jullie functiegroep in kaart,
          benaderen professionals persoonlijk en houden het contact warm. Komt er
          een vacature, dan kijken jullie eerst naar wie al in beeld is.
        </p>
        <div className="flex w-full flex-col items-center gap-4 min-[720px]:w-auto min-[720px]:flex-row min-[720px]:flex-wrap min-[720px]:justify-center">
          <Knop href="#functiegroepkaart" breedMobiel>Ontvang de functiegroepkaart</Knop>
          <Knop href="#sourcinggesprek" variant="outline" breedMobiel>
            Bespreek jullie wervingsvraag
          </Knop>
        </div>
      </div>

      <Stage
        width={2100}
        height={500}
        minSchaal={0.5}
        className="mt-12 min-[1240px]:mt-[62px] min-[1440px]:mt-[70px] min-[1800px]:mt-12 min-[2000px]:-mt-[13px]"
      >
        <div id="team" className="absolute inset-0">
          {(["t2", "t3", "t4", "t5", "t6", "t7"] as const).map((k) => (
            <Teamfoto key={k} foto={FOTOS[k]} />
          ))}

          <img
            src={asset("start.svg")}
            alt=""
            className={`absolute size-[40px] ${styles.rij} ${styles.punt} ${styles.status}`}
            style={vars({ left: "90px", "--rij": "1", "--p": sec(2.7) })}
          />
          <Teamfoto foto={FOTOS.t1} />

          {KETEN.map((k, i) => (
            <span
              key={k.tekst}
              className={`${LABEL} ${k.kleur} ${styles.rij} ${styles.status}`}
              style={vars({
                left: `${k.x}px`,
                "--rij": String(k.rij),
                "--d": sec(0.5 + 0.6 * i),
                "--p": sec(3.8 + 1.1 * i),
              })}
            >
              {k.tekst}
            </span>
          ))}

          {EXTRA.map((e, i) => (
            <span
              key={e.tekst}
              aria-hidden
              className={`${LABEL} ${e.kleur} ${styles.rij} ${styles.extra}`}
              style={vars({
                left: `${PLEKKEN[e.plek].x}px`,
                "--rij": String(PLEKKEN[e.plek].rij),
                "--d": sec(3 + (i * CYCLUS) / EXTRA.length),
              })}
            >
              {e.tekst}
            </span>
          ))}
        </div>
      </Stage>
    </section>
  );
}
