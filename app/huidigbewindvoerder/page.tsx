"use client";

import { useState } from "react";
import { Alert } from "@/components/Alert";
import { CheckboxGroup } from "@/components/CheckboxGroup";
import { FormNavigation } from "@/components/FormNavigation";
import { FunnelSection } from "@/components/FunnelSection";
import { Input } from "@/components/Input";
import { InputDate } from "@/components/InputDate";
import { Label } from "@/components/Label";
import { RadioGroup } from "@/components/RadioGroup";
import { fromIsoDatum, toIsoDatum } from "@/lib/datum";
import { AdresBlok } from "../bewindsvoerder/adres";
import { BewindScherm, VerplichteVelden } from "../bewindsvoerder/delen";
import { isGeldig } from "../bewindsvoerder/validatie";
import { LEGE_STATE, valideerAanvraag, type AanvraagState, type JaNee, type Regelen } from "./validatie";

/**
 * Stap 1, "Je aanvraag", van het bewindvoerdersformulier zoals het nu live staat op asr.nl, nagebouwd naar Figma
 * (Bewindvoerdersformulier, pagina "Huidig", frame "1 Je aanvraag" met de varianten ernaast).
 *
 * Opbouw: "Ben je bij ons geregistreerd als bewindvoerder van deze cliënt?" (Ja/Nee), daarna "Gaat het om een
 * zorgverzekering?". Bij Nee op die tweede vraag stopt de flow met een alert (de knop "Volgende" verdwijnt). Bij Ja loopt
 * het verder: geregistreerd = Ja toont "Wat wil je regelen voor je client?" met zes opties en bij elke optie de eigen
 * velden; geregistreerd = Nee toont de gegevens om het bewind aan te melden.
 *
 * Fouten verschijnen pas na een klik op "Volgende" en volgen daarna live: een vraag die door een antwoord erbij komt,
 * toont zijn fout meteen (gedrag van de live site). Er is nog geen stap 2 in deze nabouw, dus een geldige stap 1
 * navigeert nergens heen.
 */

const STAPPEN = ["Je aanvraag", "Gegevens verzekerde", "Gegevens bewindvoerder", "Aanvragen"];

const JA_NEE = [
  { value: "ja", label: "Ja" },
  { value: "nee", label: "Nee" },
];

/** Volgorde en teksten van "Wat wil je regelen voor je client?" letterlijk van de live site (inclusief "client" zonder ë). */
const REGELEN: { value: Regelen; label: string }[] = [
  { value: "adres", label: "Ik wil het (post)adres wijzigen" },
  { value: "betalingsregeling", label: "Ik wil een betalingsregeling aanvragen" },
  { value: "polisblad", label: "Ik wil een polisblad opvragen" },
  { value: "achterstand", label: "Ik wil de betalingsachterstand opvragen" },
  { value: "afmelden", label: "Ik wil mij als bewindvoerder afmelden" },
  { value: "eigenrisico", label: "Ik wil de situatie van het eigen risico opvragen" },
];

/** Acht jaar terug, het huidige jaar eerst (live: 2026 t/m 2019). */
const JAREN = Array.from({ length: 8 }, (_, i) => String(new Date().getFullYear() - i)).map((jaar) => ({ value: jaar, label: jaar }));

const WIJZIGEN_OF_LATEN = [
  { value: "wijzigen", label: "Wijzigen" },
  { value: "hetzelfde", label: "Hetzelfde laten" },
];

const DATUM_KLASSE = "relative isolate flex w-full max-w-[333px] flex-col items-start gap-2";

export default function JeAanvraagPage() {
  const [s, setS] = useState<AanvraagState>(LEGE_STATE);
  // Pas na de eerste klik op "Volgende" tonen we fouten; daarna volgen ze het formulier live.
  const [geprobeerd, setGeprobeerd] = useState(false);
  const fouten = geprobeerd ? valideerAanvraag(s) : {};
  const zet = (update: Partial<AanvraagState>) => setS((huidig) => ({ ...huidig, ...update }));

  const geenZorgverzekering = s.zorgverzekering === "nee";
  const doorgaan = s.zorgverzekering === "ja";

  function handleNext() {
    setGeprobeerd(true);
    // Geen stap 2 in deze nabouw: bij een geldige stap 1 gebeurt er niets verder.
    isGeldig(valideerAanvraag(s));
  }

  return (
    <BewindScherm
      steps={STAPPEN}
      activeStep={1}
      terugLabel="Terug"
      onTerug={() => window.history.back()}
      navigation={<FormNavigation nextStep={!geenZorgverzekering} nextLabel="Volgende" onNext={handleNext} />}
    >
      <FunnelSection intro title="Je aanvraag" showRequiredFieldsNote requiredFieldsNote={<VerplichteVelden />} />

      <RadioGroup
        labelText="Ben je bij ons geregistreerd als bewindvoerder van deze cliënt?"
        horizontal
        options={JA_NEE}
        value={s.geregistreerd}
        error={fouten.geregistreerd}
        onChange={(value) => zet({ geregistreerd: value as JaNee })}
      />

      {s.geregistreerd && (
        <RadioGroup
          labelText="Gaat het om een zorgverzekering?"
          horizontal
          options={JA_NEE}
          value={s.zorgverzekering}
          error={fouten.zorgverzekering}
          onChange={(value) => zet({ zorgverzekering: value as JaNee })}
        />
      )}

      {geenZorgverzekering && (
        <Alert
          type="info"
          title="Gaat het niet om een zorgverzekering?"
          description="Meld je dan aan via ons formulier voor andere bewindvoerders."
          action
          actionLabel="Naar het formulier voor andere bewindvoerders"
          closable={false}
        />
      )}

      {doorgaan && s.geregistreerd === "ja" && (
        <>
          <RadioGroup
            labelText="Wat wil je regelen voor je client?"
            options={REGELEN}
            value={s.regelen}
            error={fouten.regelen}
            onChange={(value) => zet({ regelen: value as Regelen })}
          />

          {s.regelen === "adres" && (
            <>
              <p className="w-full text-black text-lg leading-[1.5]" style={{ fontFamily: "var(--font-avenir-book)" }}>
                Verhuist je cliënt? Dan hoef je dit niet door te geven, dit loopt via het BRP. Verandert het postadres? Vul het dan hier in.
              </p>
              <div className="flex w-full flex-col items-start gap-2">
                <Label labelText="Wat is het nieuwe postadres?" />
                <AdresBlok
                  waarde={{
                    postcode: s.postcode,
                    huisnummer: s.huisnummer,
                    toevoeging: s.toevoeging,
                    straat: s.straat,
                    plaats: s.plaats,
                    handmatig: s.handmatig,
                    gevonden: s.adresGevonden,
                  }}
                  fouten={{ postcode: fouten.postcode, huisnummer: fouten.huisnummer, straat: fouten.straat, plaats: fouten.plaats }}
                  onChange={({ gevonden, ...rest }) => zet({ ...rest, ...(gevonden !== undefined && { adresGevonden: gevonden }) })}
                />
              </div>
            </>
          )}

          {s.regelen === "betalingsregeling" && (
            <>
              {/* Figma "Highlight" (grijs); in code het neutrale Alert-type, dat daarvan is afgeleid. */}
              <Alert
                type="neutral"
                title="Voorwaarden"
                closable={false}
                description={
                  <>
                    Je bent al bij ons bekend als bewindvoerder van de cliënt.
                    <br />
                    De betalingsregeling wordt afgesproken over het gehele bedrag.
                    <br />
                    Een betalingsregeling is af te spreken voor maximaal 10 termijnen met een minimumbedrag van € 25 per maand.
                  </>
                }
              />
              <RadioGroup
                labelText="Voor welke rekening wil je een betalingsregeling aanvragen?"
                options={[
                  { value: "eigenrisico", label: "Eigen risico" },
                  { value: "premie", label: "Premie" },
                ]}
                value={s.betalingsregelingRekening}
                error={fouten.betalingsregelingRekening}
                onChange={(value) => zet({ betalingsregelingRekening: value as AanvraagState["betalingsregelingRekening"] })}
              />
            </>
          )}

          {s.regelen === "polisblad" && (
            <CheckboxGroup
              labelText="Van welk jaar wil je het polisblad opvragen?"
              description="Je kunt meerdere jaren kiezen"
              className="flex w-full flex-col items-start gap-2 border-0 p-0 m-0"
              options={JAREN}
              values={s.jarenPolisblad}
              error={fouten.jarenPolisblad}
              onChange={(values) => zet({ jarenPolisblad: values })}
            />
          )}

          {s.regelen === "afmelden" && (
            <>
              <InputDate
                className={DATUM_KLASSE}
                labelText="Vanaf wanneer wil jij je afmelden als bewindvoerder?"
                showPickerButton
                placeholder="dd-mm-jjjj"
                value={s.afmeldDatum ? fromIsoDatum(s.afmeldDatum) : null}
                error={fouten.afmeldDatum}
                onTextChange={(tekst) => zet({ afmeldDatumTekst: tekst })}
                onChange={(date) => zet({ afmeldDatum: date ? toIsoDatum(date) : "" })}
              />
              <RadioGroup
                labelText="Wat wil je doen met het rekeningnummer dat we van je hebben? (waar we geld van afschrijven of naar overmaken)"
                options={WIJZIGEN_OF_LATEN}
                value={s.afmeldRekening}
                error={fouten.afmeldRekening}
                onChange={(value) => zet({ afmeldRekening: value as AanvraagState["afmeldRekening"] })}
              />
              <RadioGroup
                labelText="Wat wil je met het postadres doen?"
                options={WIJZIGEN_OF_LATEN}
                value={s.afmeldPostadres}
                error={fouten.afmeldPostadres}
                onChange={(value) => zet({ afmeldPostadres: value as AanvraagState["afmeldPostadres"] })}
              />
            </>
          )}

          {s.regelen === "eigenrisico" && (
            <>
              <p className="w-full text-black text-lg leading-[1.5]" style={{ fontFamily: "var(--font-avenir-book)" }}>
                Je ontvangt een overzicht van het eigen risico dat je cliënt moest betalen. Dit geldt voor ieder jaar dat je aanvinkt.
              </p>
              <CheckboxGroup
                labelText="Van welk jaar wil je de situatie van het eigen risico weten?"
                description="Je kunt meerdere jaren kiezen"
                className="flex w-full flex-col items-start gap-2 border-0 p-0 m-0"
                options={JAREN}
                values={s.jarenEigenRisico}
                error={fouten.jarenEigenRisico}
                onChange={(values) => zet({ jarenEigenRisico: values })}
              />
            </>
          )}
        </>
      )}

      {doorgaan && s.geregistreerd === "nee" && (
        <>
          <RadioGroup
            labelText="Welke zorgverzekering heeft je cliënt?"
            options={[
              { value: "asr", label: "a.s.r." },
              { value: "ikkieszelf", label: "Een zorgverzekering van Ik kies zelf van a.s.r." },
            ]}
            value={s.welkeVerzekering}
            error={fouten.welkeVerzekering}
            onChange={(value) => zet({ welkeVerzekering: value as AanvraagState["welkeVerzekering"] })}
          />
          <InputDate
            className={DATUM_KLASSE}
            labelText="Wat is de startdatum van het bewind?"
            showPickerButton
            placeholder="dd-mm-jjjj"
            value={s.startdatum ? fromIsoDatum(s.startdatum) : null}
            error={fouten.startdatum}
            onTextChange={(tekst) => zet({ startdatumTekst: tekst })}
            onChange={(date) => zet({ startdatum: date ? toIsoDatum(date) : "" })}
          />
          <RadioGroup
            labelText="Wat is de betaalvoorkeur?"
            options={[
              { value: "incasso", label: "Automatische incasso" },
              { value: "email", label: "Rekening ontvangen via e-mail" },
            ]}
            value={s.betaalvoorkeur}
            error={fouten.betaalvoorkeur}
            onChange={(value) => zet({ betaalvoorkeur: value as AanvraagState["betaalvoorkeur"] })}
          />
          <Input
            labelText="Welk rekeningnummer moeten we gebruiken om geld van af te schrijven of over te maken?"
            description="Bijvoorbeeld NL12BANK0123456789"
            className="flex w-full flex-col items-start gap-2"
            fieldClassName="max-w-72"
            autoComplete="off"
            maxLength={22}
            value={s.iban}
            error={fouten.iban}
            onChange={(value) => zet({ iban: value })}
          />
          <RadioGroup
            labelText="Wil je een overzicht van de betalingsachterstand?"
            horizontal
            options={JA_NEE}
            value={s.overzichtAchterstand}
            error={fouten.overzichtAchterstand}
            onChange={(value) => zet({ overzichtAchterstand: value as JaNee })}
          />
          <RadioGroup
            labelText="Wil je het polisblad ontvangen?"
            horizontal
            options={JA_NEE}
            value={s.polisbladOntvangen}
            error={fouten.polisbladOntvangen}
            onChange={(value) => zet({ polisbladOntvangen: value as JaNee })}
          />
          <RadioGroup
            labelText="Wil je het postadres van je cliënt wijzigen?"
            horizontal
            options={JA_NEE}
            value={s.postadresWijzigen}
            error={fouten.postadresWijzigen}
            onChange={(value) => zet({ postadresWijzigen: value as JaNee })}
          />
        </>
      )}
    </BewindScherm>
  );
}
