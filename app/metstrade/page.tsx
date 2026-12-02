import Link from "next/link";
import { BASE, ITEMS, TYPES, FIELDS, img } from "./data";
import { Arrow, Button, Nav, Play } from "./components/ui";
import { Directory } from "./components/Directory";

const TASKS = [
  { href: `${BASE}/careers`, title: "Explore Careers", text: "Find roles that fit your skills." },
  { href: `${BASE}/stories`, title: "Career Stories", text: "See how others got in and grew." },
  { href: `${BASE}/community`, title: "Join the Community", text: "Connect with people in the industry." },
];

const valid = (v: string | string[] | undefined, max: number) =>
  typeof v === "string" && /^\d+$/.test(v) && Number(v) < max ? v : "";

/** 01 Home — Figma 23:703 */
export default async function MetstradeHome({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const type = valid(sp.type, TYPES.length);
  const field = valid(sp.field, FIELDS.length);

  return (
    <>
      <section className="yp-hero yp-home-hero" style={{ backgroundImage: `url(${img("foil")})` }}>
        <Nav />
        <div className="yp-container">
          <div className="yp-home-hero__grid">
            <div className="yp-home-hero__copy">
              <p className="yp-eyebrow">Metstrade · Young Professionals Club</p>
              <h1 className="yp-hero-title">Young Professionals Club</h1>
              <p className="yp-hero__intro">See what boats can do today and discover where your skills could take you.</p>
              <Button href={`${BASE}/innovations/foiling-sea-trial`}>Explore the sea trial</Button>
            </div>
            <Link href={`${BASE}/innovations/foiling-sea-trial`} className="yp-video">
              <div className="yp-video__thumb" style={{ backgroundImage: `url(${img("foil")})` }}>
                <Play />
              </div>
              <div className="yp-video__caption">
                <p className="yp-eyebrow yp-eyebrow--small">Featured video</p>
                <h2>A foilboat lifts clear of the water</h2>
              </div>
            </Link>
          </div>
        </div>

        <div className="yp-container yp-tasks">
          <h2 className="yp-eyebrow">Ways to get started</h2>
          <div className="yp-tasks__grid">
            {TASKS.map((t, i) => (
              <Link key={t.href} href={t.href} className="yp-task">
                <p className="yp-eyebrow yp-eyebrow--small">{String(i + 1).padStart(2, "0")}</p>
                <div className="yp-task__title">
                  <h3>{t.title}</h3>
                  <span className="yp-task__go">
                    <Arrow />
                  </span>
                </div>
                <p>{t.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="yp-directory" id="directory">
        <div className="yp-container">
          <div className="yp-directory__head">
            <p className="yp-eyebrow yp-eyebrow--ink">Directory</p>
            <h2 className="yp-display yp-display--ink">Explore the Industry</h2>
            <p>Browse innovations, interviews, themes and practical guides.</p>
          </div>
          <Directory key={`${type}-${field}`} items={ITEMS} initialType={type} initialField={field} />
        </div>
      </section>
    </>
  );
}
