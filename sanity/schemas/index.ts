import type { SchemaTypeDefinition } from "sanity";
import { aboutThesis } from "./aboutThesis";
import { founder } from "./founder";
import { localizedString, localizedText } from "./localized";
import { member } from "./member";
import { portfolio } from "./portfolio";
import { stats } from "./stats";
import { translation } from "./translation";

export const schemaTypes: SchemaTypeDefinition[] = [
  // Document types
  translation,
  stats,
  aboutThesis,
  member,
  portfolio,
  founder,
  // Object types (reusable field blocks, not directly editable as docs)
  localizedString,
  localizedText,
];
