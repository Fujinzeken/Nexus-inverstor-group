// One-time migration: read the hardcoded MEMBERS array from the original
// Members.tsx, upload each logo to Sanity's asset store, and create a
// member document per row.
//
// Run with: npm run migrate:members
//
// Idempotent: each member has a deterministic _id derived from its name,
// so re-running updates existing docs rather than creating duplicates.
// (Logo asset uploads ARE re-uploaded each run — Sanity dedupes by
// content hash so this isn't wasteful.)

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

type SourceMember = {
  name: string;
  logo: string;
  wide?: boolean | "xl" | "xxl";
  scale?: string;
  noFilter?: boolean;
};

// Mirrors the original hardcoded MEMBERS array from Members.tsx as of the
// migration point. Order matters — drives the `order` field.
const MEMBERS: SourceMember[] = [
  { name: "Shaffof", logo: "/assets/members/shaffof.png", wide: true },
  { name: "Space Coworking", logo: "/assets/members/IMG_1409.png" },
  { name: "Xorozman Oil", logo: "/assets/members/IMG_1411.png" },
  {
    name: "Royal Taxi",
    logo: "/assets/members/IMG_1414.png",
    scale: "scale-[1.7]",
  },
  { name: "GDF", logo: "/assets/members/IMG_1415.png" },
  {
    name: "Sun-Hightech",
    logo: "/assets/members/IMG_1416.png",
    scale: "scale-150",
  },
  { name: "Max Way", logo: "/assets/members/IMG_1417.png" },
  { name: "Rozmetov", logo: "/assets/members/IMG_1418.png" },
  { name: "UTax", logo: "/assets/members/IMG_1420.png", scale: "scale-150" },
  { name: "ProCab", logo: "/assets/members/IMG_1421.png", scale: "scale-150" },
  {
    name: "Orient Group",
    logo: "/assets/members/IMG_1422.png",
    wide: true,
    noFilter: true,
  },
  { name: "Alutex", logo: "/assets/members/alutex.png", scale: "scale-150" },
  {
    name: "Founders Hub",
    logo: "/assets/members/foundershub-logo-inverted-rgb-1200px-w-72ppi.png",
    scale: "scale-150",
  },
  { name: "Sam Express", logo: "/assets/members/samexpress.png" },
  {
    name: "Universalbank",
    logo: "/assets/members/tg_image_466448288.png",
    wide: "xl",
  },
  { name: "Trustbank", logo: "/assets/members/trastbank.svg", scale: "scale-150" },
];

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function wideToString(w: SourceMember["wide"]): string {
  if (w === true) return "true";
  if (w === "xl") return "xl";
  if (w === "xxl") return "xxl";
  return "none";
}

async function uploadLogo(localPath: string, name: string) {
  const fullPath = path.join(process.cwd(), "public", localPath.replace(/^\//, ""));
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Logo file not found: ${fullPath}`);
  }
  const buf = fs.readFileSync(fullPath);
  const ext = path.extname(localPath).slice(1);
  const filename = `${slugify(name)}.${ext}`;
  const asset = await client.assets.upload("image", buf, { filename });
  return asset._id;
}

async function main() {
  console.log(`Migrating ${MEMBERS.length} members to ${projectId}/${dataset}…`);

  for (let i = 0; i < MEMBERS.length; i++) {
    const m = MEMBERS[i];
    process.stdout.write(`  [${i + 1}/${MEMBERS.length}] ${m.name}… `);
    const assetId = await uploadLogo(m.logo, m.name);
    await client.createOrReplace({
      _id: `member.${slugify(m.name)}`,
      _type: "member",
      name: m.name,
      logo: { _type: "image", asset: { _type: "reference", _ref: assetId } },
      order: i,
      wide: wideToString(m.wide),
      scale: m.scale ?? null,
      noFilter: m.noFilter ?? false,
    });
    console.log("done");
  }

  console.log(`\n✓ Migrated ${MEMBERS.length} members.`);
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
