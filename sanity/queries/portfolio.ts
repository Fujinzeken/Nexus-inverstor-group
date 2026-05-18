// Runtime fetcher for portfolio entries. Locale-aware — picks the correct
// localized text server-side so the component receives flat strings.

import { sanityClient } from "../client";

export type Locale = "en" | "ru" | "uz";

export type PortfolioDoc = {
  _id: string;
  name: string;
  logoUrl: string;
  sector: string;
  website: string;
  websiteLabel: string;
  description: string;
};

export async function fetchPortfolio(locale: Locale): Promise<PortfolioDoc[]> {
  // GROQ projection resolves the locale's text inline. coalesce() falls back
  // to English if the requested locale is missing for a given field.
  const query = `*[_type == "portfolio"] | order(order asc) {
    _id,
    name,
    "logoUrl": logo.asset->url,
    "sector": coalesce(sector[$locale], sector.en, ""),
    website,
    websiteLabel,
    "description": coalesce(description[$locale], description.en, "")
  }`;

  try {
    const docs = await sanityClient.fetch<PortfolioDoc[]>(
      query,
      { locale },
      { next: { revalidate: 60, tags: ["portfolio"] } },
    );
    return docs.filter((d) => d.logoUrl);
  } catch (err) {
    console.error("[portfolio] Sanity fetch failed:", err);
    return [];
  }
}
