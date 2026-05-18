import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    // Allow Next/Image to fetch + optimize assets uploaded to Sanity. The
    // hostname pattern covers any project on Sanity's CDN.
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/**" },
    ],
  },
};

export default withNextIntl(nextConfig);
