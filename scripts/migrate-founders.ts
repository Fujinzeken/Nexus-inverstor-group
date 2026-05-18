// One-time migration: seed Sanity with the 3 founders from About.tsx.
// Roles and bios are seeded as English-only — the client can fill in
// Russian and Uzbek translations directly in Studio.
//
// Run with: npm run migrate:founders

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

type SourceFounder = {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  image?: string;
};

const FOUNDERS: SourceFounder[] = [
  {
    id: "suxrob",
    name: "Suxrob G'aybulloyev",
    role: "Director · AloqaVentures",
    bio: "12 years of leadership across banking, finance, and venture capital. Architect of the AloqaVentures portfolio.",
    initials: "SG",
    image: "/assets/suxrob.jpg",
  },
  {
    id: "doniyor",
    name: "Doniyor Turdimetov",
    role: "Co-founder · Alliance Business Club",
    bio: "20-year entrepreneur and Mastermind founder. Bridges the operator community with capital.",
    initials: "DT",
    image: "/assets/doniyor.jpg",
  },
  {
    id: "davron",
    name: "Davron Parmonov",
    role: "Deputy Director · AloqaVentures",
    bio: "9 years in finance and venture, advisor to IT Park Ventures, focused on deal sourcing and diligence.",
    initials: "DP",
    image: "/assets/davron.jpg",
  },
];

async function uploadImage(localPath: string, id: string) {
  const fullPath = path.join(
    process.cwd(),
    "public",
    localPath.replace(/^\//, ""),
  );
  if (!fs.existsSync(fullPath)) {
    console.warn(`  (no headshot at ${fullPath}, skipping image)`);
    return null;
  }
  const buf = fs.readFileSync(fullPath);
  const ext = path.extname(localPath).slice(1);
  const asset = await client.assets.upload("image", buf, {
    filename: `${id}.${ext}`,
  });
  return asset._id;
}

async function main() {
  console.log(`Migrating ${FOUNDERS.length} founders…`);

  for (let i = 0; i < FOUNDERS.length; i++) {
    const f = FOUNDERS[i];
    process.stdout.write(`  [${i + 1}/${FOUNDERS.length}] ${f.name}… `);
    const assetId = f.image ? await uploadImage(f.image, f.id) : null;
    await client.createOrReplace({
      _id: `founder.${f.id}`,
      _type: "founder",
      name: f.name,
      ...(assetId
        ? {
            image: {
              _type: "image",
              asset: { _type: "reference", _ref: assetId },
            },
          }
        : {}),
      initials: f.initials,
      order: i,
      // RU/UZ left empty intentionally — coalesce in the runtime query falls
      // back to EN, and the client can fill the proper translations in
      // Studio without code changes.
      role: { _type: "localizedString", en: f.role, ru: "", uz: "" },
      bio: { _type: "localizedText", en: f.bio, ru: "", uz: "" },
    });
    console.log("done");
  }

  console.log(`\n✓ Migrated ${FOUNDERS.length} founders.`);
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
