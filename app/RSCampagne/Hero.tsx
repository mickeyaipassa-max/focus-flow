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

type Pijl = {
  naam: string;
  x: number;
  y: number;
  b: number;
  h: number;
  /** inset van de afbeelding binnen het (lijn)kader, zoals Figma 'm levert */
  inset: string;
};

const PIJLEN: Pijl[] = [
  { naam: "pijl-1.svg", x: 130, y: 862.5, b: 92, h: 0, inset: "-14.73px -2.17% -14.73px 0" },
  { naam: "pijl-2.svg", x: 521, y: 862.5, b: 239, h: 48.5, inset: "-4.12% -6.16% -4.12% 0" },
  { naam: "pijl-3.svg", x: 867, y: 894, b: 193, h: 48.5, inset: "-4.12% -7.63% -4.12% 0" },
  { naam: "pijl-4.svg", x: 1281, y: 862.5, b: 219, h: 48.5, inset: "-4.12% -6.73% -4.12% 0" },
  { naam: "pijl-5.svg", x: 1646, y: 824, b: 194, h: 118.5, inset: "-1.69% -7.59% -1.69% 0" },
];

/**
 * Labels: in het 2100-frame 19px (schalen mee met het podium); in de frames
 * 1440 en 1240 staan ze op vaste schermmaat (16px, padding 20/12, radius 8),
 * ook al schaalt het podium eromheen. `--s` is de schaal van het podium.
 */
const LABEL =
  "absolute whitespace-nowrap text-[length:calc(16px/var(--s))] px-[calc(20px/var(--s))] py-[calc(12px/var(--s))] rounded-[calc(8px/var(--s))] min-[1800px]:rounded-lg min-[1800px]:px-5 min-[1800px]:py-3 min-[1800px]:text-[19px] font-bold uppercase leading-[normal] tracking-[0.02em] shadow-[0_8px_20px_rgba(0,0,0,0.14)]";

const WIT = "bg-white text-[#1d1d1d]";
const ZACHT = "bg-[#fff2e9] text-[#fc682e]";

/**
 * De keten, in volgorde van links naar rechts. Voeg een regel toe of haal er
 * een weg; de animatie (verschijnen, pijl tekenen, puls) volgt vanzelf.
 */
const KETEN = [
  { tekst: "Functiegroep in kaart", kleur: "bg-black text-white", x: 230, y: 839 - Y0 },
  { tekst: "Benaderd", kleur: WIT, x: 720, y: 919 - Y0 },
  { tekst: "Timing klopt nog niet", kleur: ZACHT, x: 1000, y: 839 - Y0 },
  { tekst: "Warm contact", kleur: "bg-[#ee7203] text-white", x: 1440, y: 919 - Y0 },
  { tekst: "Opnieuw in beeld", kleur: "bg-[#fc682e] text-white", x: 1720, y: 769 - Y0 },
];

/**
 * Extra statussen die steeds even in beeld komen en weer verdwijnen. Per plek
 * (x, y) wisselen er meerdere af: `d` is de startvertraging in seconden; twee
 * statussen op dezelfde plek staan 7s uit elkaar en alle starttijden liggen
 * 1,75s van elkaar, zodat er steeds ongeveer twee tegelijk in beeld zijn. Zet de teksten kort, zodat
 * ze niet over de keten heen lopen.
 */
const EXTRA = [
  { tekst: "Referentie gevraagd", kleur: WIT, x: 270, y: 448, d: 3 },
  { tekst: "Gesprek gepland", kleur: ZACHT, x: 270, y: 448, d: 10 },
  { tekst: "Reageert niet", kleur: ZACHT, x: 1110, y: 452, d: 4.75 },
  { tekst: "Wacht op budget", kleur: WIT, x: 1110, y: 452, d: 11.75 },
  { tekst: "Interesse", kleur: WIT, x: 1870, y: 345, d: 6.5 },
  { tekst: "Afspraak", kleur: ZACHT, x: 1870, y: 345, d: 13.5 },
  { tekst: "Vacature opent", kleur: ZACHT, x: 640, y: 285, d: 8.25 },
  { tekst: "Netwerk uitgebreid", kleur: WIT, x: 640, y: 285, d: 15.25 },
];

/** Seconden als CSS-waarde; en een stijlobject met CSS-variabelen. */
const sec = (n: number) => `${n.toFixed(2)}s`;
const vars = (o: Record<string, string>) => o as CSSProperties;

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#fffaf3] pt-[clamp(56px,4.76vw,100px)] min-[1240px]:pt-[100px] min-[1800px]:pt-[clamp(56px,4.76vw,100px)]">
      <div className="mx-auto flex w-full flex-col items-center gap-7 px-6 text-center min-[1240px]:w-[1112px] min-[1240px]:px-0 min-[1440px]:w-[1300px] min-[1800px]:w-[1450px]">
        <p className="text-[clamp(17px,4.6vw,22px)] font-semibold leading-[normal] text-[#fc682e] min-[1240px]:text-[22px] min-[1800px]:text-[clamp(18px,1.05vw,22px)]">
          Voor recruitmentteams in de publieke sector
        </p>
        <h1 className="text-[clamp(32px,6vw,58px)] font-black uppercase leading-none tracking-[-0.02em] min-[1240px]:text-[58px] min-[1440px]:text-[68px] min-[1800px]:text-[clamp(68px,4.8vw,84px)]">
          <span className="text-black">Voor welke functies zoeken jullie</span>{" "}
          <span className="text-[#fc682e]">volgend jaar opnieuw?</span>
        </h1>
        <p className="max-w-[900px] text-[17px] leading-[1.55] text-[rgba(29,29,29,0.72)] min-[1240px]:text-[18px] min-[1800px]:text-[clamp(18px,1vw,21px)]">
          Bouw vandaag aan het netwerk dat je bij de volgende vacature nodig hebt.
          Wij brengen één functiegroep in kaart, benaderen professionals en houden
          contact tot de timing klopt.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Knop href="#functiegroepkaart">Ontvang de functiegroepkaart</Knop>
          <Knop href="#sourcinggesprek" variant="outline">
            Bespreek jullie wervingsvraag
          </Knop>
        </div>
      </div>

      <Stage
        width={2100}
        height={500}
        className="mt-12 min-[1240px]:mt-[62px] min-[1440px]:mt-[70px] min-[1800px]:mt-12 min-[2000px]:-mt-[13px]"
      >
        <div id="team" className="absolute inset-0">
          {(["t2", "t3", "t4", "t5", "t6", "t7"] as const).map((k) => (
            <Teamfoto key={k} foto={FOTOS[k]} />
          ))}

          <img
            src={asset("start.svg")}
            alt=""
            className={`absolute size-[40px] ${styles.status}`}
            style={vars({ left: "90px", top: `${842 - Y0}px`, "--p": sec(2.7) })}
          />
          {PIJLEN.map((p, i) => (
            <div
              key={p.naam}
              className="absolute"
              style={{ left: p.x, top: p.y - Y0, width: p.b, height: p.h }}
            >
              <div
                className={`absolute ${styles.pijl}`}
                style={vars({ inset: p.inset, "--d": sec(0.2 + 0.6 * i) })}
              >
                <img
                  src={asset(p.naam)}
                  alt=""
                  className="block size-full max-w-none"
                />
              </div>
            </div>
          ))}

          <Teamfoto foto={FOTOS.t1} />

          {KETEN.map((k, i) => (
            <span
              key={k.tekst}
              className={`${LABEL} ${k.kleur} ${styles.status}`}
              style={vars({
                left: `${k.x}px`,
                top: `${k.y}px`,
                "--d": sec(0.5 + 0.6 * i),
                "--p": sec(3.8 + 1.1 * i),
              })}
            >
              {k.tekst}
            </span>
          ))}

          {EXTRA.map((e) => (
            <span
              key={e.tekst}
              aria-hidden
              className={`${LABEL} ${e.kleur} ${styles.extra}`}
              style={vars({ left: `${e.x}px`, top: `${e.y}px`, "--d": sec(e.d) })}
            >
              {e.tekst}
            </span>
          ))}
        </div>
      </Stage>
    </section>
  );
}
