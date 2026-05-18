// Sanity Studio config — loaded by the /studio route in the Next.js app.
// Studio runs entirely client-side; this config tells it which project to
// connect to, which schemas to render forms for, and how to structure the
// sidebar.

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes } from "./sanity/schemas";
import { structure } from "./sanity/structure";

export default defineConfig({
  name: "default",
  title: "Nexus Club",
  basePath: "/studio",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({ structure }),
    // Vision = GROQ query playground. Handy for debugging; safe to leave on.
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
