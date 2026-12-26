import { defineLive } from "next-sanity/live";
import { client } from "@/sanity/lib/client";

// Read-only token that can see drafts. It only reaches the browser inside the editor's preview.
const token = process.env.SANITY_API_READ_TOKEN;

export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: token,
  browserToken: token,
});
