import type { Metadata } from "next";
import { BASE, byId } from "../../data";
import {
  Checklist,
  DetailHero,
  NextStepButtons,
  Related,
  Section,
  Sections,
  TextLink,
  Tile,
} from "../../components/ui";

export const metadata: Metadata = {
  title: "From writing code to testing on the water",
  description: "How a software engineer could move into flight control for boats.",
};

const QA = [
  [
    "What did you do before you worked on boats?",
    "I wrote firmware for devices with sensors and small motors. Reading data, filtering it and making a motor respond in milliseconds. It turns out that is exactly what a foiling boat needs.",
  ],
  [
    "How did you get your first opportunity?",
    "I met the team at the Young Professionals Day at Metstrade. They were looking for someone who understood control loops, not someone who already knew boats. A week later I was on the jetty with a laptop.",
  ],
  [
    "What changed on the first sea trial?",
    "On a screen, a bug is a red line in a log file. On the water, you feel it in your stomach. The first time the hull lifted and stayed level, I understood what my code was really for.",
  ],
];

const PATH = [
  ["Study", "BSc Computer Science, with a minor in embedded systems."],
  ["First job", "Firmware developer for consumer electronics."],
  ["Metstrade", "Met the team at the Young Professionals Day."],
  ["Today", "Software engineer, flight control for foiling boats."],
];

const BROUGHT = [
  ["Embedded C and C++", "Writing fast, reliable code for small processors that talk to sensors and motors."],
  ["Testing and data", "Logging, plotting and reading data to find out why a system behaves the way it does."],
  ["Working in a team", "Explaining software choices to mechanical engineers, builders and test skippers."],
];

const DAY = [
  ["Morning", "Review the data", "Go through yesterday’s sea trial logs with the team and pick one thing to improve."],
  ["Midday", "Change and test", "Adjust the control software and test it on the simulator in the workshop."],
  ["Afternoon", "Out on the water", "Join the test skipper on the boat and see whether the change makes the ride calmer."],
];

/** 03 Career Story – Software engineer — Figma 24:1042 */
export default function SoftwareEngineerStory() {
  return (
    <>
      <DetailHero
        image="engineer"
        eyebrow="Career Stories"
        title="From writing code to testing on the water"
        intro="How a software engineer could move into flight control for boats."
      />

      <figure className="yp-quote">
        <div className="yp-container">
          <blockquote>“I used to test my code on a screen. Now I see it lift a boat out of the water.”</blockquote>
          <figcaption>Illustrative quote · Software engineer, flight control for foiling boats</figcaption>
        </div>
      </figure>

      <Sections>
        <Section n={1} title="The route in" kicker="From screens to sea trials.">
          <span className="yp-badge-note">Illustrative interview · replace with the real story</span>
          <p>
            She studied computer science and spent her first years writing embedded software for consumer electronics.
            Boats were a hobby, not a career plan. Today she writes the flight control software that keeps a foiling boat
            level above the waves.
          </p>
          {QA.map(([q, a]) => (
            <div key={q} className="yp-qa">
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
          <h3 className="yp-subhead">Career path</h3>
          <div className="yp-row yp-row--4">
            {PATH.map(([t, d], i) => (
              <Tile key={t} variant="step" label={`Step ${i + 1}`} title={t}>
                <p>{d}</p>
              </Tile>
            ))}
          </div>
        </Section>

        <Section n={2} title="Skills that transferred" kicker="What she brought, and what she had to learn.">
          <div className="yp-row yp-row--3">
            {BROUGHT.map(([t, d]) => (
              <Tile key={t} label="Brought with her" title={t}>
                <p>{d}</p>
              </Tile>
            ))}
          </div>
          <h3 className="yp-subhead">New things to learn</h3>
          <Checklist
            items={[
              "The basics of hydrodynamics and how foils generate lift",
              "Marine safety rules and what certification asks of software",
              "Working outside: wind, salt water, wet hands and a moving deck",
            ]}
          />
          <TextLink href={`${BASE}/guides/software-skills`}>Guide to transferable software skills</TextLink>
        </Section>

        <Section n={3} title="A day on the job" kicker="Half desk, half deck.">
          <div className="yp-row yp-row--3">
            {DAY.map(([l, t, d]) => (
              <Tile key={l} label={l} title={t}>
                <p>{d}</p>
              </Tile>
            ))}
          </div>
        </Section>

        <Section n={4} title="See the innovation" kicker="Follow the work discussed in the interview.">
          <p>Watch the sea trial she talks about, and find out what changes when a boat lifts clear of the water.</p>
          <div className="yp-links">
            <TextLink href={`${BASE}/innovations/foiling-sea-trial`}>Watch the foiling sea trial</TextLink>
            <TextLink href={`${BASE}?type=2#directory`}>Explore the Foiling theme</TextLink>
          </div>
        </Section>

        <Section n={5} title="Her advice for your first step" kicker="Three things she would tell her younger self.">
          <Checklist
            items={[
              "You don’t need to know boats. Show what you can do with the skills you have.",
              "Go where the industry meets. One conversation at Metstrade opened the door.",
              "Ask to join a sea trial. Nothing explains the job better than a day on the water.",
            ]}
          />
          <NextStepButtons />
        </Section>
      </Sections>

      <Related items={[byId("foiling"), byId("foil-theme"), byId("software")]} />
    </>
  );
}
