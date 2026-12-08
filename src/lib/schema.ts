import { BUSINESS, LOGO_URL, SERVICE_AREAS, SITE_URL } from "./business";
import type { Service } from "./services";

/** LocalBusiness JSON-LD using only verified business details. */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS.name,
    url: SITE_URL,
    logo: LOGO_URL,
    telephone: `+${BUSINESS.phoneTel.replace("+", "")}`,
    email: BUSINESS.email,
    description:
      "Locally owned property restoration in Huntingdon, Pennsylvania: water damage, mold remediation, fire, smoke, odor control, and crime scene restoration. Free estimates; emergency services available 24/7.",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.streetAddress,
      addressLocality: BUSINESS.address.addressLocality,
      addressRegion: BUSINESS.address.addressRegion,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.addressCountry,
    },
    areaServed: SERVICE_AREAS.map((name) => ({
      "@type": "City",
      name,
      containedInPlace: { "@type": "State", name: "Pennsylvania" },
    })),
    founder: { "@type": "Person", name: BUSINESS.owner },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "07:30",
        closes: "17:00",
      },
    ],
  };
}

/** Service JSON-LD for each service page. */
export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.metaDescription,
    url: `${SITE_URL}${service.path}`,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: { "@type": "State", name: "Pennsylvania" },
  };
}
