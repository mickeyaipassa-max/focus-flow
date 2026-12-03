import { NextRequest, NextResponse } from "next/server";
import { FIELDS } from "../../../metstrade/data";
import { INTERESTS, STATUSES } from "../../../metstrade/join/options";

/**
 * Aanmelding voor de Metstrade Young Professionals Club (/metstrade/join).
 * Zet de aanmelder in een MailerLite-groep. Vereist env vars
 * MAILERLITE_API_KEY en MAILERLITE_YP_GROUP_ID (Netlify site settings) —
 * nooit in git.
 *
 * Double opt-in: zet in MailerLite "Double opt-in for API and integrations"
 * aan, dan stuurt MailerLite zelf de bevestigingsmail.
 *
 * Optionele custom fields in MailerLite (worden genegeerd als ze er niet zijn):
 * yp_status, yp_field, yp_interests, yp_source.
 */

const NO_STORE = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Body = {
  name?: unknown;
  email?: unknown;
  status?: unknown;
  field?: unknown;
  interests?: unknown;
  consent?: unknown;
  source?: unknown;
  website?: unknown; // honeypot
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function fail(error: string, status = 400) {
  return NextResponse.json({ ok: false, error }, { status, headers: NO_STORE });
}

async function upsert(apiKey: string, payload: object) {
  return fetch("https://connect.mailerlite.com/api/subscribers", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
}

export async function POST(request: NextRequest) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return fail("invalid_request");
  }

  // Bots vullen het verborgen veld in: doe alsof het gelukt is.
  if (str(body.website, 200)) return NextResponse.json({ ok: true }, { headers: NO_STORE });

  const name = str(body.name, 80);
  const email = str(body.email, 254).toLowerCase();
  const status = str(body.status, 60);
  const fieldIdx = str(body.field, 2);
  const interests = Array.isArray(body.interests)
    ? body.interests.filter((i): i is string => typeof i === "string" && INTERESTS.includes(i))
    : [];
  const source = str(body.source, 200);

  if (!name) return fail("name");
  if (!EMAIL.test(email)) return fail("email");
  if (!STATUSES.includes(status)) return fail("status");
  if (fieldIdx && !(/^\d$/.test(fieldIdx) && Number(fieldIdx) < FIELDS.length)) return fail("field");
  if (body.consent !== true) return fail("consent");

  const apiKey = process.env.MAILERLITE_API_KEY ?? "";
  const groupId = process.env.MAILERLITE_YP_GROUP_ID ?? "";
  if (!apiKey || !groupId) return fail("not_configured", 503);

  const base = { email, groups: [groupId] };
  const fields = {
    name,
    yp_status: status,
    yp_field: fieldIdx ? FIELDS[Number(fieldIdx)] : "Not sure yet",
    yp_interests: interests.join(", "),
    yp_source: source,
  };

  try {
    let r = await upsert(apiKey, { ...base, fields });
    // Ontbrekende custom fields geven een 422: probeer opnieuw met alleen de naam.
    if (r.status === 422) r = await upsert(apiKey, { ...base, fields: { name } });
    if (!r.ok) return fail("upstream", 502);
  } catch {
    return fail("upstream", 502);
  }

  return NextResponse.json({ ok: true }, { headers: NO_STORE });
}
