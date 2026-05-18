// One-time migration: seed Sanity with the original 2 portfolio companies
// (joymee + AliPos), including localized sector + description text pulled
// straight from messages/{en,ru,uz}.json.
//
// Run with: npm run migrate:portfolio
// Idempotent — re-running refreshes the existing docs.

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

type SourcePortfolio = {
  id: string;
  name: string;
  logo: string;
  website: string;
  websiteLabel: string;
  sector: { en: string; ru: string; uz: string };
  description: { en: string; ru: string; uz: string };
};

const ENTRIES: SourcePortfolio[] = [
  {
    id: "joymee",
    name: "joymee",
    logo: "/assets/joymee.svg",
    website: "https://www.joymee.uz",
    websiteLabel: "www.joymee.uz",
    sector: {
      en: "RealEstate",
      ru: "Недвижимость",
      uz: "Ko'chmas mulk",
    },
    description: {
      en: "Real-estate listings platform for Uzbekistan with map, gallery, and search — connecting buyers, renters, and property owners.",
      ru: "Платформа объявлений о недвижимости для Узбекистана с картой, галереей и поиском — соединяет покупателей, арендаторов и владельцев недвижимости.",
      uz: "O'zbekiston uchun ko'chmas mulk e'lonlari platformasi — xarita, galereya va qidiruv bilan xaridorlar, ijarachilar va mulk egalarini bog'laydi.",
    },
  },
  {
    id: "alipos",
    name: "AliPos",
    logo: "/assets/alipos.webp",
    website: "https://www.alipos.uz",
    websiteLabel: "www.alipos.uz",
    sector: {
      en: "POS / ERP",
      ru: "POS / ERP",
      uz: "POS / ERP",
    },
    description: {
      en: "Restaurant business automation software — POS and ERP tools for cafes, bars, and restaurants across Uzbekistan.",
      ru: "ПО для автоматизации ресторанного бизнеса — POS и ERP инструменты для кафе, баров и ресторанов по всему Узбекистану.",
      uz: "Restoran biznesini avtomatlashtirish dasturi — O'zbekiston bo'ylab kafe, bar va restoranlar uchun POS va ERP vositalari.",
    },
  },
];

async function uploadLogo(localPath: string, id: string) {
  const fullPath = path.join(
    process.cwd(),
    "public",
    localPath.replace(/^\//, ""),
  );
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Logo file not found: ${fullPath}`);
  }
  const buf = fs.readFileSync(fullPath);
  const ext = path.extname(localPath).slice(1);
  const asset = await client.assets.upload("image", buf, {
    filename: `${id}.${ext}`,
  });
  return asset._id;
}

async function main() {
  console.log(`Migrating ${ENTRIES.length} portfolio entries…`);

  for (let i = 0; i < ENTRIES.length; i++) {
    const p = ENTRIES[i];
    process.stdout.write(`  [${i + 1}/${ENTRIES.length}] ${p.name}… `);
    const assetId = await uploadLogo(p.logo, p.id);
    await client.createOrReplace({
      _id: `portfolio.${p.id}`,
      _type: "portfolio",
      name: p.name,
      logo: { _type: "image", asset: { _type: "reference", _ref: assetId } },
      order: i,
      website: p.website,
      websiteLabel: p.websiteLabel,
      sector: { _type: "localizedString", ...p.sector },
      description: { _type: "localizedText", ...p.description },
    });
    console.log("done");
  }

  console.log(`\n✓ Migrated ${ENTRIES.length} portfolio entries.`);
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
