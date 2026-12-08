import { SERVICE_AREAS } from "./business";

export const LOCATIONS = SERVICE_AREAS.map((name) => ({
  name,
  slug: name.toLowerCase().replaceAll(" ", "-"),
}));

export function findLocation(slug: string) {
  return LOCATIONS.find((location) => location.slug === slug);
}
