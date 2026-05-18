// Runtime fetcher for the portfolio stats singleton.

import { sanityClient } from "../client";

export type Stats = {
  deployedAmount: string;
  startupCount: number;
};

// Fallback values used if Sanity is unreachable or the singleton hasn't
// been seeded yet. Match the original hardcoded values so the panel never
// renders blank.
const FALLBACK: Stats = { deployedAmount: "$170K", startupCount: 2 };

export async function fetchStats(): Promise<Stats> {
  try {
    const doc = await sanityClient.fetch<Stats | null>(
      `*[_id == "stats.main"][0]{ deployedAmount, startupCount }`,
      {},
      { next: { revalidate: 60, tags: ["stats"] } },
    );
    if (!doc) return FALLBACK;
    return {
      deployedAmount: doc.deployedAmount ?? FALLBACK.deployedAmount,
      startupCount:
        typeof doc.startupCount === "number"
          ? doc.startupCount
          : FALLBACK.startupCount,
    };
  } catch (err) {
    console.error("[stats] Sanity fetch failed, using fallback:", err);
    return FALLBACK;
  }
}
