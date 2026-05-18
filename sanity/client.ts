// Read-only Sanity client used by server components / route handlers when
// fetching content for the live site. Cached via Next.js's fetch layer
// (we pass it through next-sanity which respects `next: { revalidate }`).
//
// Uses a server-only Viewer token. Anonymous reads against this project's
// dataset return null even when visibility is "public" — likely because the
// Growth Trial plan's public-read access only covers assets (images), not
// documents. A Viewer token sidesteps that entirely and is also the
// recommended pattern for production-grade fetching.

import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  token: process.env.SANITY_API_READ_TOKEN,
  // useCdn:true = edge-cached, faster, eventually consistent (~few seconds
  // delay after publish). Off in dev so edits show up immediately; on in
  // prod for performance + the free-tier API request quota.
  useCdn: process.env.NODE_ENV === "production",
  perspective: "published", // Ignore drafts on the live site.
});
