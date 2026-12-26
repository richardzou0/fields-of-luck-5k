"use client";

import { defineConfig } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { dataset, projectId, studioUrl } from "@/sanity/env";
import { schemaTypes, singletons } from "@/sanity/schemaTypes";
import { structure } from "@/sanity/structure";
import { resolve } from "@/sanity/presentation";

// The editor at /studio. "Edit the site" comes first: the live site with click-to-edit.
export default defineConfig({
  name: "default",
  title: "Fields of Luck 5K",
  basePath: studioUrl,
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // Every document is one of a kind, so none can be created from the + menu.
    templates: (templates) => templates.filter((t) => !singletons.includes(t.schemaType)),
  },
  document: {
    // No duplicating or deleting the one-of-a-kind documents.
    actions: (actions, { schemaType }) =>
      singletons.includes(schemaType)
        ? actions.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action))
        : actions,
    newDocumentOptions: (items) => items.filter((item) => !singletons.includes(item.templateId)),
  },
  plugins: [
    presentationTool({
      name: "edit",
      title: "Edit the site",
      resolve,
      previewUrl: { previewMode: { enable: "/api/draft-mode/enable" } },
    }),
    structureTool({ name: "content", title: "All content", structure }),
  ],
});
