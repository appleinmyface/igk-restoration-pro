import { SERVICE_AREAS } from "./business";

const countyByTown = {
  Huntingdon: "Huntingdon",
  "Mount Union": "Huntingdon",
  Orbisonia: "Huntingdon",
  Altoona: "Blair",
  Hollidaysburg: "Blair",
  Tyrone: "Blair",
  Bellefonte: "Centre",
  Philipsburg: "Centre",
  "State College": "Centre",
  Ebensburg: "Cambria",
  Johnstown: "Cambria",
  Portage: "Cambria",
  Burnham: "Mifflin",
  Lewistown: "Mifflin",
} satisfies Record<(typeof SERVICE_AREAS)[number], string>;

export const LOCATIONS = SERVICE_AREAS.map((name) => ({
  name,
  county: countyByTown[name],
  slug: name.toLowerCase().replaceAll(" ", "-"),
})).sort((a, b) => a.name.localeCompare(b.name, "en"));

export function findLocation(slug: string) {
  return LOCATIONS.find((location) => location.slug === slug);
}

export const COUNTIES = [...new Set(LOCATIONS.map((town) => town.county))].sort();
