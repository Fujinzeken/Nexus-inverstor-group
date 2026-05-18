// Runtime fetcher for the About thesis singleton.

import { sanityClient } from "../client";

export type AboutThesis = {
  marketCap1995: string;
  techShare1995: string;
  otherShare1995: string;
  marketCap2025: string;
  techShare2025: string;
  otherShare2025: string;
  shiftCallout: string;
};

// Fallbacks match the original hardcoded values so the section never blanks
// out if Sanity is unreachable or the singleton hasn't been seeded yet.
const FALLBACK: AboutThesis = {
  marketCap1995: "$461B",
  techShare1995: "16.6%",
  otherShare1995: "83.4%",
  marketCap2025: "$25.5T",
  techShare2025: "91.6%",
  otherShare2025: "8.4%",
  shiftCallout: "75%",
};

export async function fetchAboutThesis(): Promise<AboutThesis> {
  try {
    const doc = await sanityClient.fetch<AboutThesis | null>(
      `*[_id == "aboutThesis.main"][0]{
        marketCap1995, techShare1995, otherShare1995,
        marketCap2025, techShare2025, otherShare2025,
        shiftCallout
      }`,
      {},
      { next: { revalidate: 60, tags: ["aboutThesis"] } },
    );
    if (!doc) return FALLBACK;
    return { ...FALLBACK, ...doc };
  } catch (err) {
    console.error("[aboutThesis] Sanity fetch failed, using fallback:", err);
    return FALLBACK;
  }
}
