// Used by `sanity` CLI commands (deploy, dataset operations, etc.).
// Kept minimal — just project + dataset wiring.

import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  },
});
