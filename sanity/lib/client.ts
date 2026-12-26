import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId, studioUrl } from "@/sanity/env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
  // In the editor's preview, text carries invisible markers so clicking it opens the right field.
  stega: { studioUrl },
});
