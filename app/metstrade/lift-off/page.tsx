import type { Metadata } from "next";
import Link from "next/link";
import { BASE, FIELDS, FIELD_ROLES, img } from "../data";
import { Arrow, Button, Nav, Play } from "../components/ui";

export const metadata: Metadata = {
  title: "Lift Off",
  description: "Boats fly now. Meet the young professionals building them and find out where your skills could take you.",
};

type Short = { image: string; role: string; detail: string; quote: string; href?: string };

/** "60 seconds with…" — illustrative roles and quotes, see the Figma storyboard. */
const SHORTS: Short[] = [
  {
    image: "engineer",
    role: "Software Engineer",
    detail: "Flight control systems",
    quote: "I used to write code for coffee machines. Now my code keeps a boat in the air.",
    href: `${BASE}/stories/software-engineer`,
  },
  { image: "yard", role: "Composite Technician", detail: "Foil & hull building", quote: "I build the foils that make it fly." },
  { image: "people", role: "UX Designer", detail: "Boat interfaces", quote: "I design the screens at the helm." },
  { image: "night", role: "Electrical Engineer", detail: "Charging & batteries", quote: "Electric. Silent. And we’re building it." },
  { image: "underwater", role: "Naval Architect", detail: "Hull & foil design", quote: "Every foil starts as a sketch on my screen." },
];

function RoleTag({ role, detail }: { role: string; detail: string }) {
  return (
    <span className="yp-roletag">
      <strong>{role}</strong>
      <span>{detail}</span>
    </span>
  );
}

/** Campaign landing page "Lift Off" — Figma page "Campagne – Lift Off storyboard" */
export default function LiftOff() {
  return (
    <>
      <section className="yp-hero yp-lift-hero" style={{ backgroundImage: `url(${img("foil")})` }}>
        <Nav />
        <div className="yp-container yp-lift-hero__content">
          <p className="yp-eyebrow">Metstrade Young Professionals · Campaign</p>
          <h1 className="yp-lift-title">Lift off.</h1>
          <p className="yp-lift-tagline">Your career in maritime starts here.</p>
          <div className="yp-lift-actions">
            <Button href="#film">Watch the film</Button>
            <Button href={BASE} variant="on-dark">
              Explore the platform
            </Button>
          </div>
        </div>
      </section>

      <section className="yp-lift-film" id="film">
        <div className="yp-container">
          <div className="yp-lift-player" style={{ backgroundImage: `url(${img("foil")})` }}>
            <Play />
            <p className="yp-lift-player__label">Film coming soon · 1:15</p>
          </div>
          <p className="yp-lift-film__vo">
            Boats fly now. They run on batteries, and they’re steered by software. <em>Built by people like you.</em>
          </p>
        </div>
      </section>

      <section className="yp-lift-intro" id="industry">
        <div className="yp-container yp-lift-intro__grid">
          <h2>This isn’t your grandfather’s boating industry.</h2>
          <div>
            <p>
              Foils that lift a boat clear of the water. Electric drives that make a night at anchor silent. Software that
              keeps it all level. The maritime industry is changing fast, and it needs people who can build what comes next.
            </p>
            <p>You don’t need to know boats. You need skills, curiosity and the wish to see your work out on the water.</p>
          </div>
        </div>
      </section>

      <section className="yp-lift-shorts" id="people">
        <div className="yp-container">
          <p className="yp-eyebrow yp-eyebrow--ink">Meet the people</p>
          <h2 className="yp-display yp-display--ink">60 seconds with…</h2>
          <div className="yp-lift-shorts__row">
            {SHORTS.map((s) => {
              const body = (
                <>
                  <RoleTag role={s.role} detail={s.detail} />
                  <blockquote>“{s.quote}”</blockquote>
                  <span className="yp-lift-short__cta">
                    {s.href ? (
                      <>
                        Read the story <Arrow />
                      </>
                    ) : (
                      "Short coming soon"
                    )}
                  </span>
                </>
              );
              const style = { backgroundImage: `url(${img(s.image)})` };
              return s.href ? (
                <Link key={s.role} href={s.href} className="yp-lift-short yp-lift-short--link" style={style}>
                  {body}
                </Link>
              ) : (
                <div key={s.role} className="yp-lift-short" style={style}>
                  {body}
                </div>
              );
            })}
          </div>
          <p className="yp-lift-note">Illustrative roles and quotes · the real stories follow with the campaign.</p>
        </div>
      </section>

      <section className="yp-lift-fields" id="fields">
        <div className="yp-container">
          <p className="yp-eyebrow yp-eyebrow--ink">Find your place</p>
          <h2 className="yp-display yp-display--ink">Where do your skills fit?</h2>
          <div className="yp-lift-fields__grid">
            {FIELDS.map((f, i) => (
              <Link key={f} href={`${BASE}?field=${i}#directory`} className="yp-lift-field">
                <span className="yp-lift-field__n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f}</h3>
                <p>{FIELD_ROLES[i]}</p>
                <span className="yp-lift-field__go">
                  <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="yp-hero yp-lift-end" style={{ backgroundImage: `url(${img("night")})` }}>
        <div className="yp-container yp-lift-end__inner">
          <p className="yp-eyebrow">Young Professionals Club</p>
          <h2>Curious where your skills could take you?</h2>
          <p>Find your place in the maritime industry.</p>
          <div className="yp-lift-actions">
            <Button href={`${BASE}/careers`}>Explore Careers</Button>
            <Button href={`${BASE}/community`} variant="on-dark">
              Join the Community
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
