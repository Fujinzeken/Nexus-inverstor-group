// One-time migration: read messages/{en,ru,uz}.json and create one
// Translation document per leaf key in Sanity.
//
// Run with: npx tsx scripts/migrate-translations.ts
//
// Requires SANITY_API_WRITE_TOKEN in env (an Editor-permission token from
// https://sanity.io/manage → API → Tokens).
//
// Idempotent: uses _id derived from the dot-path key, so re-running updates
// existing docs in place instead of duplicating them.

import { createClient } from "@sanity/client";
import fs from "node:fs";
import path from "node:path";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId) throw new Error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID");
if (!token) throw new Error("Missing SANITY_API_WRITE_TOKEN");

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-10-01",
  token,
  useCdn: false,
});

function readMessages(locale: string): Record<string, unknown> {
  const file = path.join(process.cwd(), "messages", `${locale}.json`);
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

// Flatten { Hero: { headline: "..." } } → { "Hero.headline": "..." }
function flatten(
  obj: Record<string, unknown>,
  prefix = "",
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v === null || v === undefined) continue;
    if (typeof v === "object" && !Array.isArray(v)) {
      Object.assign(out, flatten(v as Record<string, unknown>, key));
    } else if (typeof v === "string") {
      out[key] = v;
    } else {
      // Numbers/booleans → coerce to string; arrays would need a different
      // schema and don't appear in this project's messages.
      out[key] = String(v);
    }
  }
  return out;
}

// Sanity _id charset: a-z, A-Z, 0-9, dot, dash, underscore. Dots are fine and
// already match our key structure, so the _id IS the key (translation.<key>).
function makeId(key: string): string {
  return `translation.${key}`;
}

async function main() {
  console.log(`Migrating to project ${projectId}, dataset ${dataset}…`);

  const en = flatten(readMessages("en"));
  const ru = flatten(readMessages("ru"));
  const uz = flatten(readMessages("uz"));

  // Union of all keys across locales — defensive in case the three files
  // ever drift. EN is authoritative for the section grouping.
  const allKeys = new Set<string>([
    ...Object.keys(en),
    ...Object.keys(ru),
    ...Object.keys(uz),
  ]);

  console.log(`Found ${allKeys.size} unique translation keys.`);

  const tx = client.transaction();
  let count = 0;
  for (const key of allKeys) {
    const section = key.split(".")[0];
    tx.createOrReplace({
      _id: makeId(key),
      _type: "translation",
      key,
      section,
      en: en[key] ?? "",
      ru: ru[key] ?? "",
      uz: uz[key] ?? "",
    });
    count++;
  }

  await tx.commit();
  console.log(`✓ Migrated ${count} translations.`);
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
