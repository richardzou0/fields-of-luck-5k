import type { StructureResolver } from "sanity/structure";

// The content list, grouped the way Jason thinks of the site. Each item is a single document.
export const structure: StructureResolver = (S) => {
  const single = (id: string, title: string) =>
    S.documentListItem().schemaType(id).id(id).title(title).child(S.document().schemaType(id).documentId(id).title(title));

  return S.list()
    .title("Website")
    .items([
      single("raceDetails", "Race details"),
      single("homePage", "Home sections"),
      single("faq", "FAQ"),
      single("partners", "Partners"),
      single("recap", "2026 Recap"),
      single("gallery", "2026 Gallery"),
      S.divider(),
      single("settings", "Site settings"),
    ]);
};
