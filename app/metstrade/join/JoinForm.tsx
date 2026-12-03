"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { BASE, FIELDS, LINKEDIN } from "../data";
import { Arrow } from "../components/ui";
import { INTERESTS, STATUSES } from "./options";

/** Where to send people next, per field of work (index in FIELDS). */
const NEXT: Record<string, { label: string; href: string }> = {
  "1": { label: "Read the software engineer’s story", href: `${BASE}/stories/software-engineer` },
};

const ERRORS: Record<string, string> = {
  name: "Please fill in your first name.",
  email: "Please fill in a valid email address.",
  status: "Please tell us where you are now.",
  consent: "Please agree so we can send you updates.",
  not_configured: "Signing up isn’t available yet. Please try again later.",
  upstream: "Something went wrong on our side. Please try again in a moment.",
  network: "We couldn’t reach the server. Check your connection and try again.",
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"
      />
    </svg>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function JoinForm({ initialField = "" }: { initialField?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [field, setField] = useState(initialField);
  const [interests, setInterests] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const doneRef = useRef<HTMLDivElement>(null);

  // Na aanmelden: success-kaart in beeld (op mobiel staat hij onder de intro) en focus voor screenreaders.
  useEffect(() => {
    if (state !== "done" || !doneRef.current) return;
    doneRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    doneRef.current.focus({ preventScroll: true });
  }, [state]);

  const toggle = (i: string) => setInterests((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    const local = !name.trim() ? "name" : !status ? "status" : !consent ? "consent" : "";
    if (local) return setError(local);
    setError("");
    setState("sending");

    const params = new URLSearchParams(window.location.search);
    const source = ["utm_source", "utm_medium", "utm_campaign", "utm_content"]
      .map((k) => params.get(k))
      .filter(Boolean)
      .join(" / ");

    try {
      const r = await fetch("/api/metstrade/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, status, field, interests, consent, website, source: source || document.referrer }),
      });
      const data = (await r.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!r.ok || !data.ok) {
        setError(data.error ?? "upstream");
        setState("idle");
        return;
      }
      window.dataLayer?.push({ event: "generate_lead", form: "yp_club", field: field ? FIELDS[Number(field)] : "", source });
      setState("done");
    } catch {
      setError("network");
      setState("idle");
    }
  }

  if (state === "done") {
    const next = NEXT[field];
    const trackLinkedIn = () =>
      window.dataLayer?.push({ event: "join_linkedin_group", form: "yp_club", field: field ? FIELDS[Number(field)] : "" });
    return (
      <div className="yp-join-card yp-join-done" role="status" ref={doneRef} tabIndex={-1}>
        <ol className="yp-steps" aria-label="Your progress">
          <li className="yp-steps__item is-done">
            <span className="yp-steps__dot" aria-hidden="true">
              <svg viewBox="0 0 22 22" width="22" height="22">
                <path d="M6.5 11.3l3 3 6-6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            Signed up
          </li>
          <li className="yp-steps__line" aria-hidden="true" />
          <li className="yp-steps__item is-next">
            <span className="yp-steps__dot" aria-hidden="true">2</span>
            Join on LinkedIn
          </li>
        </ol>

        <div className="yp-join-done__head">
          <h2>Welcome aboard, {name.trim().split(" ")[0]}!</h2>
          <p>
            Check <strong>{email}</strong> and click the link to confirm your sign-up.
          </p>
        </div>

        <div className="yp-join-li">
          <p className="yp-join-li__eyebrow">One more step</p>
          <h3>Meet the club on LinkedIn</h3>
          <p>
            This is where the club talks: ask questions, meet people working in boating and see new stories and
            invitations first.
          </p>
          <a
            className="yp-btn yp-btn--primary yp-join-li__btn"
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackLinkedIn}
          >
            <LinkedInIcon />
            <span>Join the LinkedIn group</span>
            <Arrow />
          </a>
          <p className="yp-join-li__note">Opens LinkedIn in a new tab · free to join</p>
        </div>

        <div className="yp-join-done__more">
          <p>Or keep exploring</p>
          <div className="yp-join-done__links">
            {next ? (
              <Link className="yp-link" href={next.href}>
                <span>{next.label}</span>
                <Arrow />
              </Link>
            ) : null}
            <Link className="yp-link" href={field ? `${BASE}?field=${field}#directory` : `${BASE}/careers`}>
              <span>{field ? `Explore ${FIELDS[Number(field)]}` : "Explore careers"}</span>
              <Arrow />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form className="yp-join-card yp-form" onSubmit={onSubmit} noValidate>
      <h2>Sign up for the club</h2>
      <p className="yp-form__lead">It’s free and takes less than a minute.</p>

      <label className="yp-input">
        <span>First name</span>
        <input
          name="name"
          autoComplete="given-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={80}
          required
          aria-invalid={error === "name"}
        />
      </label>

      <label className="yp-input">
        <span>Email address</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          maxLength={254}
          required
          aria-invalid={error === "email"}
        />
      </label>

      <label className="yp-input">
        <span>Where are you now?</span>
        <span className="yp-select__field">
          <select value={status} onChange={(e) => setStatus(e.target.value)} required aria-invalid={error === "status"}>
            <option value="">Choose one</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <Chevron />
        </span>
      </label>

      <label className="yp-input">
        <span>
          Which field interests you most? <em>Optional</em>
        </span>
        <span className="yp-select__field">
          <select value={field} onChange={(e) => setField(e.target.value)}>
            <option value="">Not sure yet</option>
            {FIELDS.map((f, i) => (
              <option key={f} value={String(i)}>
                {f}
              </option>
            ))}
          </select>
          <Chevron />
        </span>
      </label>

      <fieldset className="yp-choices">
        <legend>
          What would you like to hear about? <em>Optional</em>
        </legend>
        {INTERESTS.map((i) => (
          <label key={i} className="yp-choice">
            <input type="checkbox" checked={interests.includes(i)} onChange={() => toggle(i)} />
            <span>{i}</span>
          </label>
        ))}
      </fieldset>

      {/* Honeypot: hidden from people, bots fill it in. */}
      <label className="yp-hp" aria-hidden="true">
        Website
        <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </label>

      <label className="yp-choice yp-choice--consent">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={error === "consent"} />
        <span>
          Yes, send me Young Professionals Club updates and invitations by email. I can unsubscribe at any time.
        </span>
      </label>

      {error ? (
        <p className="yp-form__error" role="alert">
          {ERRORS[error] ?? ERRORS.upstream}
        </p>
      ) : null}

      <button type="submit" className="yp-btn yp-btn--primary yp-form__submit" disabled={state === "sending"}>
        <span>{state === "sending" ? "Signing you up…" : "Join the Club"}</span>
        <Arrow />
      </button>

      <p className="yp-form__privacy">
        We only use your details for the Young Professionals Club and never share them with third parties.
      </p>
    </form>
  );
}
