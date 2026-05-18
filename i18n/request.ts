import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";
import { fetchMessages } from "../sanity/queries/translations";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  // Messages come from Sanity at runtime, cached for 60 sec via next-sanity.
  // Falls back to the JSON files if the Sanity fetch fails (network blip,
  // misconfigured env in a preview, etc.) so the site never goes blank.
  let messages: Record<string, unknown>;
  let source: "sanity" | "json-empty-fallback" | "json-error-fallback" =
    "sanity";
  try {
    messages = await fetchMessages(locale);
    if (Object.keys(messages).length === 0) {
      source = "json-empty-fallback";
      messages = (await import(`../messages/${locale}.json`)).default;
    }
  } catch (err) {
    source = "json-error-fallback";
    console.error("[i18n] Sanity fetch failed, falling back to JSON:", err);
    messages = (await import(`../messages/${locale}.json`)).default;
  }

  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.log(
      `[i18n] locale=${locale} source=${source} keys=${countLeaves(messages)}`,
    );
  }

  return { locale, messages };
});

function countLeaves(o: Record<string, unknown>): number {
  let n = 0;
  for (const v of Object.values(o)) {
    if (typeof v === "object" && v !== null) {
      n += countLeaves(v as Record<string, unknown>);
    } else {
      n++;
    }
  }
  return n;
}
