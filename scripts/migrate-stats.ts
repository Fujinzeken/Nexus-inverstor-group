// One-time migration: seed the stats singleton with the current hardcoded
// values from Services.tsx. Idempotent — re-running just refreshes the doc.
//
// Run with: npm run migrate:stats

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
  console.log(`Seeding stats singleton in ${projectId}/${dataset}…`);

  await client.createOrReplace({
    _id: "stats.main",
    _type: "stats",
    deployedAmount: "$170K",
    startupCount: 2,
  });

  console.log("✓ Stats seeded.");
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
