"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Accordion } from "@/components/Accordion";
import { Alert } from "@/components/Alert";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Button } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { List } from "@/components/List";
import { Tag } from "@/components/Tag";
import { useInlogstatus } from "@/lib/inlogstatus";
import { AANVULLEND_MET_EXTRA, AANVULLEND_ZONDER_EXTRA, CONTRACTUELE_AFSPRAKEN, MIJN_POLIS, NIET_VERGOED, VERGOED } from "./data";

const MEMPHIS = { fontFamily: "var(--font-memphis-medium)" } as const;
const AVENIR = { fontFamily: "var(--font-avenir-book)" } as const;
const AVENIR_MEDIUM = { fontFamily: "var(--font-avenir-medium)" } as const;
const AVENIR_BOLD = { fontFamily: "var(--font-avenir-bold)" } as const;

const PADDING = "px-4 min-[600px]:px-12 min-[900px]:px-16 min-[1200px]:px-[120px]";
const KAART = "rounded-[3px] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.12)]";
const H2 = "text-black text-[24px] leading-[1.3] min-[900px]:text-[32px]";

function Tekstlink({ children, href = "#" }: { children: ReactNode; href?: string }) {
  return (
    <a
      href={href}
      onClick={href === "#" ? (event) => event.preventDefault() : undefined}
      className="text-[#0064a8] underline hover:no-underline"
    >
      {children}
    </a>
  );
}

function Tekst({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-black text-lg leading-[1.5] ${className}`} style={AVENIR}>
      {children}
    </p>
  );
}

/** Kruisjeslijst voor wat niet vergoed wordt: zelfde opbouw als List, met het rode kruis uit de iconenset. */
function KruisLijst({ items }: { items: string[] }) {
  return (
    <ul className="flex w-full flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <span className="flex shrink-0 pt-1">
            <Icon name="cross-red-sm" size="sm" />
          </span>
          <Tekst className="min-w-0 flex-1">{item}</Tekst>
        </li>
      ))}
    </ul>
  );
}

/** Jaarkeuze als twee pills (zelfde pill-stijl als de verzekeringskeuze in de vinder) in plaats van een aan/uit-schakelaar. */
function Jaarkeuze({ jaar, onChange }: { jaar: number; onChange: (jaar: number) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-black text-base leading-[1.5]" style={AVENIR_MEDIUM} id="jaarkeuze-label">
        Vergoeding voor
      </span>
      <div role="radiogroup" aria-labelledby="jaarkeuze-label" className="flex gap-2">
        {[2026, 2027].map((optie) => {
          const actief = optie === jaar;
          return (
            <button
              key={optie}
              type="button"
              role="radio"
              aria-checked={actief}
              onClick={() => onChange(optie)}
              className={`inline-flex h-10 items-center rounded-full border px-[15px] text-base leading-[1.5] text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
                actief ? "border-[#0f865d] bg-[#eef4e3]" : "border-[#0000001f] bg-white hover:border-black"
              }`}
              style={actief ? AVENIR_BOLD : AVENIR}
            >
              {optie}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Kernfeit onder het antwoord: icoon, korte kop en één regel uitleg. */
function Feit({ icoon, kop, children }: { icoon: string; kop: string; children: ReactNode }) {
  return (
    <div className="flex flex-1 items-start gap-3 border-t border-[rgba(0,0,0,0.08)] pt-4 min-[1200px]:border-t-0 min-[1200px]:border-l min-[1200px]:pt-0 min-[1200px]:pl-4 min-[1200px]:first:border-l-0 min-[1200px]:first:pl-0">
      <Icon name={icoon} size="md" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-black text-base leading-[1.5]" style={AVENIR_BOLD}>
          {kop}
        </p>
        <p className="text-[#2a292e] text-base leading-[1.5]" style={AVENIR}>
          {children}
        </p>
      </div>
    </div>
  );
}

function Antwoord({ jaar }: { jaar: number }) {
  return (
    <section aria-labelledby="antwoord-kop" className={`${KAART} flex w-full flex-col overflow-hidden`}>
      <div className="flex items-start gap-3 bg-[#eef4e3] px-6 py-5">
        <Icon name="success" size="lg" />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h2 id="antwoord-kop" className="text-black text-[24px] leading-[1.3]" style={MEMPHIS}>
            Vergoed vanuit je basisverzekering
          </h2>
          <Tekst>
            Voor iedereen vanaf 18 jaar met een psychische stoornis, zoals een depressie, angststoornis of verslaving. Dit geldt voor alle
            verzekerden in {jaar}, welke aanvullende verzekering je ook hebt.
          </Tekst>
        </div>
      </div>
      <div className="flex flex-col gap-4 px-6 py-5 min-[1200px]:flex-row">
        <Feit icoon="euro" kop="Je betaalt eigen risico">
          Niet voor het verkennend gesprek.
        </Feit>
        <Feit icoon="file" kop="Verwijzing nodig">
          Van je huisarts of een andere verwijzer. Niet bij crisiszorg.
        </Feit>
        <Feit icoon="search" kop="Kies een zorgverlener met contract">
          Anders krijg je minder vergoed en heb je soms toestemming nodig.
        </Feit>
      </div>
    </section>
  );
}

function Persoonlijk() {
  const { ingelogd, inloggen } = useInlogstatus();

  if (!ingelogd) {
    return (
      <div className="flex w-full flex-col items-start gap-3 rounded-[3px] bg-[#d7e9f5] p-5">
        <div className="flex flex-col gap-1">
          <p className="text-black text-lg leading-[1.5]" style={AVENIR_BOLD}>
            Wil je zeker weten wat jij vergoed krijgt?
          </p>
          <p className="text-black text-base leading-[1.5]" style={AVENIR}>
            Log in met DigiD. Dan zie je de vergoeding voor jouw eigen verzekering en die van je gezin.
          </p>
        </div>
        <Button type="brand" iconAppend="logo-digid" onClick={inloggen} fullWidth="mobile">
          Inloggen met DigiD
        </Button>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col items-start gap-3 rounded-[3px] border border-[#0f865d] bg-white p-5">
      <p className="text-[#2a292e] text-sm leading-[1.5]" style={AVENIR_MEDIUM}>
        Ingelogd als {MIJN_POLIS.naam}
      </p>
      <p className="text-black text-lg leading-[1.5]" style={AVENIR_BOLD}>
        Jij hebt de basisverzekering en {MIJN_POLIS.aanvullend}
      </p>
      <List
        icon="check-sm"
        items={[
          { text: "Je GGZ-behandeling wordt vergoed vanuit je basisverzekering." },
          { text: "Daarnaast krijg je 1 mindfulness- of ACT-training per jaar vergoed, tot maximaal €100." },
        ]}
      />
    </div>
  );
}

function Stap({ nummer, kop, children }: { nummer: number; kop: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-4">
      <span
        aria-hidden
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#fff8e3] text-black text-lg leading-none"
        style={AVENIR_BOLD}
      >
        {nummer}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2 border-b border-[rgba(0,0,0,0.08)] pb-6">
        <h3 className="text-black text-[20px] leading-[1.4]" style={MEMPHIS}>
          <span className="sr-only">Stap {nummer}: </span>
          {kop}
        </h3>
        {children}
      </div>
    </li>
  );
}

function ZoRegelJeHet() {
  return (
    <section aria-labelledby="stappen-kop" className="flex w-full flex-col gap-6">
      <h2 id="stappen-kop" className={H2} style={MEMPHIS}>
        Zo regel je het
      </h2>
      <ol className="flex w-full flex-col gap-6">
        <Stap nummer={1} kop="Vraag een verwijzing aan">
          <Tekst>
            Je krijgt een verwijzing van je huisarts, medisch specialist, bedrijfsarts, straatdokter of regiebehandelaar. Weet je huisarts niet
            welke hulp past? Dan kan die eerst een verkennend gesprek aanvragen.
          </Tekst>
          <p className="text-[#2a292e] text-base leading-[1.5]" style={AVENIR}>
            Bij crisiszorg heb je geen verwijzing nodig. Voor de behandeling na de crisis wel.
          </p>
        </Stap>
        <Stap nummer={2} kop="Kies een zorgverlener met contract">
          <Tekst>Dan krijg je alles vergoed volgens je polis en stuurt de zorgverlener de rekening rechtstreeks naar ons.</Tekst>
          <div>
            <Button type="secondary" iconPrepend="search" fullWidth="mobile" wrap>
              Zoek in de Zorgzoeker
            </Button>
          </div>
        </Stap>
        <Stap nummer={3} kop="Geen contract? Vraag eerst toestemming">
          <Tekst>Ga je naar een GGZ-instelling zonder contract met a.s.r.? Dan:</Tekst>
          <List
            icon="bullet"
            items={[
              { text: "vraag je vooraf een machtiging aan voor je behandeling, of voor diagnostiek van meer dan 300 minuten;" },
              { text: "krijg je een lagere vergoeding en betaal je misschien een deel zelf;" },
              { text: "betaal je de rekening eerst zelf en dien je hem daarna bij ons in. Bij verslavingszorg mag de instelling de rekening wel naar ons sturen." },
            ]}
          />
          <p className="text-[#2a292e] text-base leading-[1.5]" style={AVENIR}>
            Blijf je langer dan 365 dagen achter elkaar in een GGZ-instelling? Dan heb je altijd vooraf een{" "}
            <Tekstlink>machtiging</Tekstlink> nodig.
          </p>
        </Stap>
      </ol>
    </section>
  );
}

function Verzekeringen({ namen }: { namen: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Verzekeringen">
      {namen.map((naam) => (
        <li key={naam}>
          <Tag text={naam} color="neutral" />
        </li>
      ))}
    </ul>
  );
}

function Aanvullend() {
  return (
    <section aria-labelledby="aanvullend-kop" className="flex w-full flex-col gap-4">
      <div className="flex flex-col gap-2">
        <h2 id="aanvullend-kop" className={H2} style={MEMPHIS}>
          Krijg je extra vergoed met je aanvullende verzekering?
        </h2>
        <Tekst>Je behandeling zelf komt altijd uit je basisverzekering. Een paar aanvullende verzekeringen vergoeden daarnaast een training.</Tekst>
      </div>

      <div className={`${KAART} flex w-full flex-col gap-3 p-6`}>
        <div className="flex items-start gap-2">
          <Icon name="success" size="md" />
          <p className="min-w-0 flex-1 text-black text-lg leading-[1.5]" style={AVENIR}>
            <span style={AVENIR_BOLD}>1 mindfulness- of ACT-training per jaar</span>, tot maximaal €100
          </p>
        </div>
        <Verzekeringen namen={AANVULLEND_MET_EXTRA} />
        <Accordion
          compactTitles
          items={[
            {
              title: "Kun je deze verzekeringen nog afsluiten?",
              content: (
                <p className="text-black text-base leading-[1.5]" style={AVENIR}>
                  Aanvulling Extra en Aanvulling Uitgebreid sluit je alleen af via een werkgeverscollectief. Aanvulling Optimaal is niet meer af te
                  sluiten. Heb je een van deze verzekeringen al? Dan houd je hem tot je opzegt of een andere aanvullende verzekering kiest.
                </p>
              ),
            },
          ]}
        />
      </div>

      <div className="flex w-full flex-col gap-3 rounded-[3px] bg-[#f6f6f7] p-6">
        <div className="flex items-start gap-2">
          <Icon name="cross-red" size="md" />
          <p className="min-w-0 flex-1 text-black text-lg leading-[1.5]" style={AVENIR}>
            <span style={AVENIR_BOLD}>Geen extra vergoeding</span>, je behandeling wordt wel vergoed vanuit je basisverzekering
          </p>
        </div>
        <Verzekeringen namen={AANVULLEND_ZONDER_EXTRA} />
      </div>
    </section>
  );
}

function Details() {
  return (
    <section aria-labelledby="details-kop" className="flex w-full flex-col gap-2">
      <h2 id="details-kop" className={H2} style={MEMPHIS}>
        Alles over de vergoeding
      </h2>
      <Accordion
        items={[
          { title: "Wat wordt vergoed?", content: <List icon="check-sm" items={VERGOED.map((text) => ({ text }))} /> },
          {
            title: "Wat wordt niet vergoed?",
            content: (
              <div className="flex flex-col gap-5">
                {NIET_VERGOED.map((groep) => (
                  <div key={groep.kop} className="flex flex-col gap-2">
                    <p className="text-black text-lg leading-[1.5]" style={AVENIR_BOLD}>
                      {groep.kop}
                    </p>
                    <KruisLijst items={groep.punten} />
                  </div>
                ))}
              </div>
            ),
          },
          {
            title: "Eigen risico",
            content: (
              <Tekst>
                Vanaf 18 jaar betaal je voor GGZ <Tekstlink>eigen risico</Tekstlink>. Voor het verkennend gesprek betaal je geen eigen risico.
              </Tekst>
            ),
          },
          {
            title: "Wat is een verkennend gesprek?",
            content: (
              <div className="flex flex-col gap-2">
                <Tekst>
                  Is niet duidelijk welke hulp het beste past? Dan kan je huisarts een verkennend gesprek aanvragen. Professionals uit de GGZ en het
                  sociaal domein kijken dan samen welke zorg of ondersteuning bij je past.
                </Tekst>
                <List
                  icon="bullet"
                  items={[
                    { text: "Je gaat hiervoor naar een zorgverlener met contract. Anders wordt het niet vergoed." },
                    { text: "Je betaalt geen eigen risico." },
                    { text: "Heb je daarna GGZ nodig? Dan vraag je een verwijzing aan bij je huisarts." },
                  ]}
                />
              </div>
            ),
          },
          {
            title: "Zorgverlener zonder contract",
            content: (
              <Tekst>
                Je krijgt een lagere vergoeding en betaalt misschien een deel zelf. Lees meer over de{" "}
                <Tekstlink>maximale vergoeding bij zorgverleners zonder contract</Tekstlink>.
              </Tekst>
            ),
          },
          {
            title: "Zorg die alleen vergoed wordt met afspraken",
            content: (
              <div className="flex flex-col gap-2">
                <Tekst>Deze zorg vergoeden we alleen als wij met je zorgaanbieder afspraken hebben gemaakt. Vraag dat na bij je zorgaanbieder.</Tekst>
                <List icon="bullet" items={CONTRACTUELE_AFSPRAKEN.map((text) => ({ text }))} />
              </div>
            ),
          },
        ]}
      />
    </section>
  );
}

const MOEITE = ["Heel weinig", "Weinig", "Neutraal", "Veel", "Heel veel"];

function Feedback() {
  const [gekozen, setGekozen] = useState<string | null>(null);

  return (
    <section aria-labelledby="feedback-kop" className="flex w-full flex-col gap-3 rounded-[3px] bg-[#f6f6f7] p-6">
      <h2 id="feedback-kop" className="text-black text-lg leading-[1.5]" style={AVENIR_BOLD}>
        Hoeveel moeite kostte het om je antwoord te vinden?
      </h2>
      {gekozen ? (
        <p className="text-black text-base leading-[1.5]" style={AVENIR} role="status">
          Bedankt voor je antwoord.
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {MOEITE.map((optie) => (
            <button
              key={optie}
              type="button"
              onClick={() => setGekozen(optie)}
              className="inline-flex h-10 items-center rounded-full border border-[#0000001f] bg-white px-[15px] text-base leading-[1.5] text-black hover:border-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              style={AVENIR}
            >
              {optie} moeite
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

function Zijbalk() {
  return (
    <aside className="flex w-full flex-col gap-4 min-[900px]:sticky min-[900px]:top-6">
      <Persoonlijk />
      <div className={`${KAART} flex w-full flex-col items-start gap-3 p-5`}>
        <p className="text-black text-lg leading-[1.5]" style={AVENIR_BOLD}>
          Zorgverlener zoeken?
        </p>
        <p className="text-black text-base leading-[1.5]" style={AVENIR}>
          Vind een GGZ-zorgverlener met contract bij jou in de buurt.
        </p>
        <Button type="secondary" iconPrepend="search" fullWidth="mobile" wrap>
          Naar de Zorgzoeker
        </Button>
      </div>
    </aside>
  );
}

export function GgzVergoeding() {
  const [jaar, setJaar] = useState(2027);

  return (
    <main className={`w-full pt-4 pb-12 min-[900px]:pt-6 min-[900px]:pb-20 ${PADDING}`}>
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 min-[900px]:gap-8">
        <Breadcrumb items={[{ label: "home" }, { label: "zorgverzekering" }, { label: "Vergoedingen" }, { label: "GGZ" }]} className="w-full" />

        <header className="flex w-full flex-col gap-4">
          <div className="self-start"><Tag text="zorg" /></div>
          <h1 className="text-black text-[32px] leading-[1.3] min-[900px]:text-[40px] min-[900px]:leading-[1.2]" style={MEMPHIS}>
            Geestelijke gezondheidszorg (GGZ)
          </h1>
          <p className="max-w-[792px] text-black text-lg leading-[1.5] min-[900px]:text-xl" style={AVENIR}>
            Hulp bij psychische problemen, zoals een depressie, angststoornis of verslaving.
          </p>
          <Jaarkeuze jaar={jaar} onChange={setJaar} />
        </header>

        <div className="grid w-full grid-cols-1 items-start gap-8 min-[900px]:grid-cols-[minmax(0,1fr)_320px] min-[1200px]:grid-cols-[minmax(0,792px)_384px] min-[1200px]:justify-between">
          <div className="flex min-w-0 flex-col gap-10 min-[900px]:gap-14">
            <div className="flex flex-col gap-4">
              <Antwoord jaar={jaar} />
              <Alert
                type="neutral"
                title="Jonger dan 18 jaar?"
                description="Dan betaalt je gemeente de GGZ, niet je zorgverzekering. Neem contact op met je gemeente of huisarts."
                closable={false}
              />
              <div className="min-[900px]:hidden">
                <Zijbalk />
              </div>
            </div>
            <ZoRegelJeHet />
            <Aanvullend />
            <Details />
            <Feedback />
            <nav aria-label="Meer vergoedingen" className="flex flex-col gap-3">
              <Link
                href="/vergoedingen"
                className="inline-flex items-center gap-2 self-start text-base leading-[1.5] text-black underline hover:no-underline"
                style={AVENIR_MEDIUM}
              >
                <Icon name="chevron-left-md" />
                Zoek een andere vergoeding
              </Link>
              <p className="text-[#2a292e] text-base leading-[1.5]" style={AVENIR}>
                Verzekerd via a.s.r. Doorgaan of VvAA? Bekijk je vergoeding bij <Tekstlink>a.s.r. Doorgaan</Tekstlink> of{" "}
                <Tekstlink>VvAA</Tekstlink>.
              </p>
            </nav>
          </div>

          <div className="hidden min-[900px]:block min-[900px]:self-stretch">
            <Zijbalk />
          </div>
        </div>
      </div>
    </main>
  );
}
