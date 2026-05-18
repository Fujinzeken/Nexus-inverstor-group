// Runtime fetcher for the founding-members marquee. Returns members in
// display order, with logo asset URL + image dimensions resolved server-
// side so the marquee can render with Next/Image's optimization.

import { sanityClient } from "../client";

export type MemberDoc = {
  _id: string;
  name: string;
  logoUrl: string;
  wide: "none" | "true" | "xl" | "xxl";
  scale: string | null;
  noFilter: boolean;
};

const QUERY = `*[_type == "member"] | order(order asc) {
  _id,
  name,
  "logoUrl": logo.asset->url,
  "wide": coalesce(wide, "none"),
  "scale": scale,
  "noFilter": coalesce(noFilter, false)
}`;

export async function fetchMembers(): Promise<MemberDoc[]> {
  try {
    const docs = await sanityClient.fetch<MemberDoc[]>(
      QUERY,
      {},
      { next: { revalidate: 60, tags: ["member"] } },
    );
    return docs.filter((d) => d.logoUrl);
  } catch (err) {
    console.error("[members] Sanity fetch failed:", err);
    return [];
  }
}
