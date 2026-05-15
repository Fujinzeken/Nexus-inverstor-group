// Application form → Telegram group bridge.
//
// Receives the multipart POST from the Apply modal, formats the fields into a
// readable HTML-mode Telegram message, and forwards it (plus the optional
// pitch-deck attachment) to the group identified by TELEGRAM_CHAT_ID using
// the bot identified by TELEGRAM_BOT_TOKEN.
//
// Spam mitigation: a hidden honeypot field (`hp_company`) and a soft in-memory
// per-IP rate limit. The endpoint is otherwise public.

import { NextResponse, type NextRequest } from "next/server";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

// Telegram caps sendDocument at 50 MB but Vercel serverless caps request body
// well below that. 8 MB is a comfortable upper bound for a pitch deck while
// staying within Vercel Pro's 6 MB body limit comfortably; bigger decks get
// a polite reject so the applicant knows to email it instead.
const MAX_FILE_BYTES = 8 * 1024 * 1024;

const DIRECTION_LABELS: Record<string, string> = {
  ai: "AI / Artificial Intelligence",
  fintech: "Fintech",
  healthtech: "Healthtech",
  edtech: "Edtech",
  ecommerce: "E-commerce",
  logistics: "Logistics",
  mobility: "Mobility",
  saas: "SaaS",
  consumer: "Consumer",
  marketplace: "Marketplace",
  media: "Media",
  other: "Other",
};

const SALES_LABELS: Record<string, string> = {
  preRevenue: "Pre-revenue",
  under10k: "Under $10k MRR",
  tier10to50: "$10k–$50k MRR",
  tier50to250: "$50k–$250k MRR",
  tier250plus: "$250k+ MRR",
};

const FOUNDER_LABELS: Record<string, string> = {
  founder: "Founder",
  coFounder: "Co-founder",
  notAFounder: "Not a founder",
};

const HEAR_LABELS: Record<string, string> = {
  wordOfMouth: "Word of mouth",
  socialMedia: "Social media",
  press: "Press",
  event: "Event",
  search: "Search",
  other: "Other",
};

// In-memory rate limit. Resets on cold start, which is fine — this exists to
// throttle accidental double-submits and dumb spam, not to gate real users.
const recentSubmissions = new Map<string, number>();
const RATE_LIMIT_WINDOW_MS = 60_000;

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function field(value: FormDataEntryValue | null): string {
  const v = (value ?? "").toString().trim();
  return v ? escapeHtml(v) : "—";
}

function labelled(
  map: Record<string, string>,
  value: FormDataEntryValue | null,
): string {
  const k = (value ?? "").toString();
  return escapeHtml(map[k] ?? k ?? "—");
}

export async function POST(req: NextRequest) {
  if (!BOT_TOKEN || !CHAT_ID) {
    console.error(
      "Apply endpoint hit but TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID env vars are unset.",
    );
    return NextResponse.json(
      { ok: false, error: "Server not configured." },
      { status: 500 },
    );
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  const now = Date.now();
  const last = recentSubmissions.get(ip);
  if (last && now - last < RATE_LIMIT_WINDOW_MS) {
    return NextResponse.json(
      { ok: false, error: "rate-limited" },
      { status: 429 },
    );
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "bad-request" },
      { status: 400 },
    );
  }

  // Honeypot: humans never fill `hp_company`. Pretend success so bots don't
  // learn the field exists or retry.
  if (((form.get("hp_company") ?? "") as string).toString().trim()) {
    return NextResponse.json({ ok: true });
  }

  const required = [
    "startup_name",
    "description",
    "direction",
    "sales",
    "team_size",
    "first_name",
    "last_name",
    "age",
    "founder_status",
    "role",
    "phone",
    "email",
    "referral",
    "request",
  ];
  for (const k of required) {
    const v = form.get(k);
    if (!v || v.toString().trim() === "") {
      return NextResponse.json(
        { ok: false, error: "missing-field", field: k },
        { status: 400 },
      );
    }
  }

  const startupName = field(form.get("startup_name"));
  const description = field(form.get("description"));
  const direction = labelled(DIRECTION_LABELS, form.get("direction"));
  const sales = labelled(SALES_LABELS, form.get("sales"));
  const teamSize = field(form.get("team_size"));
  const webpage = field(form.get("webpage"));
  const firstName = field(form.get("first_name"));
  const lastName = field(form.get("last_name"));
  const age = field(form.get("age"));
  const founderStatus = labelled(FOUNDER_LABELS, form.get("founder_status"));
  const role = field(form.get("role"));
  const phoneDial = field(form.get("phone_dial"));
  const phone = field(form.get("phone"));
  const email = field(form.get("email"));
  const social = field(form.get("social"));
  const founded = field(form.get("founded"));
  const referral = labelled(HEAR_LABELS, form.get("referral"));
  const request = field(form.get("request"));

  const text = [
    `🚀 <b>New application — ${startupName}</b>`,
    ``,
    `<b>📋 Basics</b>`,
    `• Direction: ${direction}`,
    `• Sales tier: ${sales}`,
    `• Team size: ${teamSize}`,
    ``,
    `<b>📝 Description</b>`,
    description,
    ``,
    `<b>👤 Applicant</b>`,
    `• Name: ${firstName} ${lastName} (age ${age})`,
    `• Role: ${role} — ${founderStatus}`,
    `• Phone: +${phoneDial} ${phone}`,
    `• Email: ${email}`,
    `• Social: ${social}`,
    ``,
    `<b>🌐 Company</b>`,
    `• Website: ${webpage}`,
    `• Founded: ${founded}`,
    ``,
    `<b>📊 Discovery</b>`,
    `• Heard via: ${referral}`,
    ``,
    `<b>💬 What they want from Nexus Club</b>`,
    request,
  ].join("\n");

  // sendMessage first — the application details. If this fails we abort and
  // surface an error, so the applicant doesn't think they submitted into a void.
  const msgRes = await fetch(
    `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    },
  );

  if (!msgRes.ok) {
    const body = await msgRes.text();
    console.error("Telegram sendMessage failed:", msgRes.status, body);
    return NextResponse.json(
      { ok: false, error: "delivery-failed" },
      { status: 502 },
    );
  }

  // sendDocument second — pitch deck attachment, if one was uploaded. If this
  // fails we don't fail the whole submission; the text already landed in the
  // group and the team can request the file separately.
  const presentation = form.get("presentation");
  if (presentation instanceof File && presentation.size > 0) {
    if (presentation.size > MAX_FILE_BYTES) {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: `⚠️ Pitch deck for <b>${startupName}</b> was too large to attach (${(
            presentation.size /
            1024 /
            1024
          ).toFixed(1)} MB, limit is 8 MB). Request it directly from the applicant.`,
          parse_mode: "HTML",
        }),
      });
    } else {
      const doc = new FormData();
      doc.append("chat_id", CHAT_ID);
      doc.append("caption", `📎 Pitch deck — ${startupName}`);
      doc.append("document", presentation, presentation.name);

      const docRes = await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendDocument`,
        { method: "POST", body: doc },
      );

      if (!docRes.ok) {
        const body = await docRes.text();
        console.error("Telegram sendDocument failed:", docRes.status, body);
      }
    }
  }

  recentSubmissions.set(ip, now);
  // Prune stale entries so the Map doesn't grow without bound.
  if (recentSubmissions.size > 500) {
    for (const [k, t] of recentSubmissions) {
      if (now - t > RATE_LIMIT_WINDOW_MS * 10) recentSubmissions.delete(k);
    }
  }

  return NextResponse.json({ ok: true });
}
