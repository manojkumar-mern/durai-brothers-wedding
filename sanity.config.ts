import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { StudioLogo } from "./src/sanity/components/StudioLogo";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";
import { studioTheme } from "./src/sanity/theme";
import { bookingsPlugin } from "./src/sanity/tools/bookingsTool";

export default defineConfig({
  name: "default",
  title: "Durai Brothers Wedding Films",
  icon: StudioLogo,
  basePath: "/studio",
  projectId,
  dataset,
  theme: studioTheme,
  schema,
  plugins: [
    structureTool({ structure }),
    bookingsPlugin(),
    ...(process.env.NODE_ENV === "development"
      ? [visionTool({ defaultApiVersion: apiVersion })]
      : []),
  ],
});
