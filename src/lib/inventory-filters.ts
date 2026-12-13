import type { DZTypes } from "@dealerzone/libs";

export type FilterOptions = {
  makes: DZTypes.Make[];
  locations: DZTypes.Location[];
  titles: DZTypes.Title[];
  categories: DZTypes.Category[];
};

export type FilterSection = {
  id: string;
  name: string;
  options: { value: string; label: string }[];
};

export function filterSections({ makes, titles, categories }: FilterOptions): FilterSection[] {
  const toOptions = (items: { slug: string; name: string }[]) =>
    items.map((item) => ({ value: item.slug, label: item.name }));

  return [
    { id: "make", name: "Make", options: toOptions(makes) },
    { id: "category", name: "Body", options: toOptions(categories) },
    { id: "title", name: "Title", options: toOptions(titles) },
    {
      id: "status",
      name: "Status",
      options: [
        { value: "Listed", label: "Available" },
        { value: "On Hold", label: "On Hold" },
      ],
    },
  ].filter((section) => section.options.length > 0);
}
