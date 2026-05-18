// Runtime translation fetcher. Pulls all Translation docs from Sanity and
// rebuilds the nested message object that next-intl expects.
//
// Caching strategy:
//   - useCdn:true on the client = served from Sanity's edge cache.
//   - We pass `next: { revalidate: 60, tags: ["translation"] }` so Next.js
//     also caches the response for 60 sec at the route level. Edits land
//     within ~60 sec.
//   - For instant invalidation, wire a Sanity webhook to POST /api/revalidate
//     with the "translation" tag. (Future work — 60 sec is fine for now.)

import { sanityClient } from "../client";

type TranslationDoc = {
  key: string;
  en?: string;
  ru?: string;
  uz?: string;
};

const TRANSLATIONS_QUERY = `*[_type == "translation"]{ key, en, ru, uz }`;

// Unflatten { "Hero.headline": "..." } → { Hero: { headline: "..." } }
function unflatten(flat: Record<string, string>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [path, value] of Object.entries(flat)) {
    const parts = path.split(".");
    let cursor = out;
    for (let i = 0; i < parts.length - 1; i++) {
      const p = parts[i];
      if (typeof cursor[p] !== "object" || cursor[p] === null) {
        cursor[p] = {};
      }
      cursor = cursor[p] as Record<string, unknown>;
    }
    cursor[parts[parts.length - 1]] = value;
  }
  return out;
}

export async function fetchMessages(
  locale: "en" | "ru" | "uz",
): Promise<Record<string, unknown>> {
  const docs = await sanityClient.fetch<TranslationDoc[]>(
    TRANSLATIONS_QUERY,
    {},
    {
      next: { revalidate: 60, tags: ["translation"] },
    },
  );

  const flat: Record<string, string> = {};
  for (const d of docs) {
    const val = d[locale];
    if (typeof val === "string" && val.length > 0) {
      flat[d.key] = val;
    }
  }

  return unflatten(flat);
}
