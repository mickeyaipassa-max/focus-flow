import Link from "next/link";
import type { ReactNode } from "react";
import { BASE, LINKEDIN, METSTRADE_SHOW, img, linkLabel, TYPES, type Item } from "../data";

/* ---------- Icons ---------- */

export function Arrow({ dir = "right" }: { dir?: "right" | "left" }) {
  return (
    <svg
      className="yp-icon"
      viewBox="0 0 16 16"
      width="16"
      height="16"
      aria-hidden="true"
      style={dir === "left" ? { transform: "rotate(180deg)" } : undefined}
    >
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Check() {
  return (
    <span className="yp-check" aria-hidden="true">
      <svg viewBox="0 0 16 16" width="12" height="12">
        <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function Play() {
  return (
    <span className="yp-play" aria-hidden="true">
      <svg viewBox="0 0 16 16" width="18" height="18">
        <path d="M5 3.5v9l8-4.5z" fill="currentColor" />
      </svg>
    </span>
  );
}

/* ---------- Buttons & links ---------- */

type BtnProps = { href: string; children: ReactNode; variant?: "primary" | "secondary" | "on-dark" };

const isExternal = (href: string) => href.startsWith("http");

export function Button({ href, children, variant = "primary" }: BtnProps) {
  const cls = `yp-btn yp-btn--${variant}`;
  const inner = (
    <>
      <span>{children}</span>
      <Arrow />
    </>
  );
  return isExternal(href) ? (
    <a className={cls} href={href} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link className={cls} href={href}>
      {inner}
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const inner = (
    <>
      <span>{children}</span>
      <Arrow />
    </>
  );
  return isExternal(href) ? (
    <a className="yp-link" href={href} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link className="yp-link" href={href}>
      {inner}
    </Link>
  );
}

/* ---------- Navigation & footer ---------- */

export function Logo() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="yp-logo" src={`${BASE}/logo.png`} alt="Metstrade — Propelling Growth. Harbouring Innovation." width={219} height={48} />;
}

export function Nav() {
  return (
    <header className="yp-nav-wrap">
      <nav className="yp-nav" aria-label="Young Professionals Club">
        <Link href={BASE} className="yp-nav__brand" aria-label="Young Professionals Club home">
          <Logo />
          <span className="yp-badge">Young Professionals Club</span>
        </Link>
        <div className="yp-nav__links">
          <Link href={`${BASE}/careers`}>Explore Careers</Link>
          <Link href={`${BASE}/stories`}>Career Stories</Link>
        </div>
        <Button href={`${BASE}/join`}>Join the Club</Button>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="yp-footer">
      <div className="yp-container">
        <div className="yp-footer__top">
          <div className="yp-footer__brand">
            <Link href={BASE} className="yp-footer__logo">
              <Logo />
            </Link>
            <p>Young Professionals Club. See what boats can do today and discover where your skills could take you.</p>
          </div>
          <div className="yp-footer__col">
            <p className="yp-eyebrow">Explore</p>
            <Link href={`${BASE}/careers`}>Explore Careers</Link>
            <Link href={`${BASE}/stories`}>Career Stories</Link>
            <Link href={`${BASE}?type=2#directory`}>Themes</Link>
            <Link href={`${BASE}?type=3#directory`}>Guides</Link>
          </div>
          <div className="yp-footer__col">
            <p className="yp-eyebrow">Community</p>
            <Link href={`${BASE}/join`}>Join the Club</Link>
            <Link href={`${BASE}/community`}>Community</Link>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              LinkedIn group
            </a>
            <a href={METSTRADE_SHOW} target="_blank" rel="noopener noreferrer">
              Metstrade 2027
            </a>
          </div>
        </div>
        <p className="yp-footer__legal">Metstrade Young Professionals Club · Illustrative content · © 2026 Metstrade</p>
      </div>
    </footer>
  );
}

/* ---------- Heroes ---------- */

export function BackLink() {
  return (
    <Link href={BASE} className="yp-back">
      <Arrow dir="left" />
      <span>Back to the overview</span>
    </Link>
  );
}

export function DetailHero({
  image,
  eyebrow,
  title,
  intro,
  children,
}: {
  image: string;
  eyebrow: string;
  title: ReactNode;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <section className="yp-hero yp-hero--detail" style={{ backgroundImage: `url(${img(image)})` }}>
      <Nav />
      <div className="yp-container yp-hero__content">
        <BackLink />
        <p className="yp-eyebrow">{eyebrow}</p>
        <h1 className="yp-display">{title}</h1>
        <p className="yp-hero__intro">{intro}</p>
        {children}
      </div>
    </section>
  );
}

/* ---------- Cards ---------- */

export function ContentCard({ item }: { item: Item }) {
  const body = (
    <>
      <div className="yp-card__image">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img(item.image)} alt="" loading="lazy" />
      </div>
      <div className="yp-card__body">
        <p className="yp-eyebrow yp-eyebrow--ink">{TYPES[item.type]}</p>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        {item.href ? (
          <span className="yp-link">
            <span>{linkLabel(item)}</span>
            <Arrow />
          </span>
        ) : (
          <span className="yp-soon">Coming soon</span>
        )}
      </div>
    </>
  );
  return item.href ? (
    <Link href={item.href} className="yp-card yp-card--link">
      {body}
    </Link>
  ) : (
    <article className="yp-card">{body}</article>
  );
}

export function Related({ items }: { items: Item[] }) {
  return (
    <section className="yp-related">
      <div className="yp-container">
        <p className="yp-eyebrow yp-eyebrow--ink">Keep exploring</p>
        <h2 className="yp-display yp-display--ink">Explore related content</h2>
        <div className="yp-grid3">
          {items.map((i) => (
            <ContentCard key={i.id} item={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Article sections ---------- */

export function Sections({ children }: { children: ReactNode }) {
  return (
    <div className="yp-sections">
      <div className="yp-container">{children}</div>
    </div>
  );
}

export function Section({
  n,
  title,
  kicker,
  id,
  children,
}: {
  n: number;
  title: string;
  kicker: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section className="yp-section" id={id}>
      <div className="yp-section__left">
        <p className="yp-eyebrow yp-eyebrow--ink">{String(n).padStart(2, "0")}</p>
        <h2>{title}</h2>
        <p className="yp-kicker">{kicker}</p>
      </div>
      <div className="yp-section__right">{children}</div>
    </section>
  );
}

export function Tile({
  label,
  title,
  children,
  meta,
  variant,
}: {
  label?: string;
  title?: string;
  children?: ReactNode;
  meta?: string;
  variant?: "step" | "dark";
}) {
  return (
    <div className={`yp-tile${variant ? ` yp-tile--${variant}` : ""}`}>
      {label && <p className="yp-eyebrow yp-eyebrow--small">{label}</p>}
      {title && <h3>{title}</h3>}
      {children && <div className="yp-tile__text">{children}</div>}
      {meta && <p className="yp-tile__meta">{meta}</p>}
    </div>
  );
}

export function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="yp-checklist">
      {items.map((t) => (
        <li key={t}>
          <Check />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function Table({ head, rows }: { head: [string, string]; rows: [string, string][] }) {
  return (
    <div className="yp-table" role="table">
      <div className="yp-table__row yp-table__row--head" role="row">
        <span role="columnheader">{head[0]}</span>
        <span role="columnheader">{head[1]}</span>
      </div>
      {rows.map(([a, b]) => (
        <div className="yp-table__row" role="row" key={a}>
          <span role="cell">{a}</span>
          <span role="cell">{b}</span>
        </div>
      ))}
    </div>
  );
}

export function Buttons({ children }: { children: ReactNode }) {
  return <div className="yp-buttons">{children}</div>;
}

export function NextStepButtons() {
  return (
    <Buttons>
      <Button href={`${BASE}/careers`}>Explore Careers</Button>
      <Button href={`${BASE}/join`} variant="secondary">
        Join the Club
      </Button>
    </Buttons>
  );
}
