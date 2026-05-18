// The /studio route mounts the Sanity Studio inside the Next.js app. The
// catch-all (`[[...tool]]`) lets Studio's internal routing (tools, panes,
// document IDs) work without colliding with Next.js routing.

"use client";

import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
