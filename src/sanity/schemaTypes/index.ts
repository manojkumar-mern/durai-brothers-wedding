import type { SchemaTypeDefinition } from "sanity";
import { siteSettings } from "./siteSettings";
import { weddingStory } from "./weddingStory";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [siteSettings, weddingStory],
};
