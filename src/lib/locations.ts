import { SERVICE_AREAS } from "./business";

export const LOCATIONS = SERVICE_AREAS.map((name) => ({
  name,
  slug: name.toLowerCase().replaceAll(" ", "-"),
})).sort((a, b) => a.name.localeCompare(b.name, "en"));

export function findLocation(slug: string) {
  return LOCATIONS.find((location) => location.slug === slug);
}
