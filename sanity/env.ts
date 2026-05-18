// Sanity project + dataset config. Read by both the runtime client (fetching
// content for the live site) and the Studio embed (the editor UI at /studio).
//
// `NEXT_PUBLIC_*` vars are inlined into the client bundle by Next.js, which is
// fine — project ID and dataset name are not secrets. The API token is a
// secret and lives in process.env.SANITY_API_WRITE_TOKEN, never NEXT_PUBLIC_*.

export const projectId = assertValue(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  "Missing NEXT_PUBLIC_SANITY_PROJECT_ID — set it in .env.local",
);

export const dataset = assertValue(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  "Missing NEXT_PUBLIC_SANITY_DATASET — set it in .env.local (usually 'production')",
);

// API version pins the Sanity HTTP API to a specific date. Locking it means
// Sanity won't surprise us with breaking changes; bump deliberately when
// upgrading.
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-10-01";

function assertValue<T>(v: T | undefined, errorMessage: string): T {
  if (v === undefined) throw new Error(errorMessage);
  return v;
}
