import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Skip API routes, trpc, internals, static assets, and /studio (Sanity
  // Studio handles its own client-side routing and isn't locale-aware).
  matcher: "/((?!api|trpc|_next|_vercel|studio|.*\\..*).*)",
};
