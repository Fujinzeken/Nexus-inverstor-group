// Runtime fetcher for founder cards. Locale-aware.

import { sanityClient } from "../client";
import type { Locale } from "./portfolio";

export type FounderDoc = {
  _id: string;
  name: string;
  imageUrl: string | null;
  initials: string;
  role: string;
  bio: string;
};

export async function fetchFounders(locale: Locale): Promise<FounderDoc[]> {
  const query = `*[_type == "founder"] | order(order asc) {
    _id,
    name,
    "imageUrl": image.asset->url,
    initials,
    "role": coalesce(role[$locale], role.en, ""),
    "bio": coalesce(bio[$locale], bio.en, "")
  }`;

  try {
    return await sanityClient.fetch<FounderDoc[]>(
      query,
      { locale },
      { next: { revalidate: 60, tags: ["founder"] } },
    );
  } catch (err) {
    console.error("[founders] Sanity fetch failed:", err);
    return [];
  }
}
