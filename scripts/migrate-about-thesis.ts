// One-time migration: seed the About thesis singleton with the original
// S&P 500 historical figures from About.tsx.
//
// Run with: npm run migrate:about-thesis

import { createClient } from "@sanity/client";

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

async function main() {
  console.log(`Seeding aboutThesis singleton in ${projectId}/${dataset}…`);

  await client.createOrReplace({
    _id: "aboutThesis.main",
    _type: "aboutThesis",
    marketCap1995: "$461B",
    techShare1995: "16.6%",
    otherShare1995: "83.4%",
    marketCap2025: "$25.5T",
    techShare2025: "91.6%",
    otherShare2025: "8.4%",
    shiftCallout: "75%",
  });

  console.log("✓ About thesis seeded.");
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
