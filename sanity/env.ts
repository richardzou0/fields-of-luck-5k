// Public project details. They are safe to ship; the secret tokens live in .env.local.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "u1a2ilg5";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-12-01";
export const studioUrl = "/studio";
