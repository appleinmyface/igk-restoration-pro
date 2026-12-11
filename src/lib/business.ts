// Centralized business details. Only verified details belong here.
// Source: igkrestoration.com and the owner's brief. Items marked TODO in HANDOFF.md need confirmation.

export const SITE_URL = "https://igkrestoration.com";

// Site-wide title and description. Every page's metadata derives from these.
export const SITE_BRAND_SUFFIX = "IGK Restoration";
export const SITE_TITLE = "IGK Restoration | Water & Mold Damage in Huntingdon, PA";
export const SITE_DESCRIPTION =
  "Locally owned water damage and mold restoration in Huntingdon, PA. IICRC-certified owner, free estimates, 24/7 emergency service. Call (855) 770-6237.";

export const ISAAC_PHOTO_URL =
  "https://vibe.filesafe.space/1796748716171425753/attachments/0652c106-21e3-4c8e-8cf8-43f2ca4a7a81.png";

export const LOGO_URL =
  "https://assets.cdn.filesafe.space/BMHjQ7CGtQe3MT4DLHuT/media/69b2f85cbfc81f8274be30b3.png";

export const BUSINESS = {
  name: "IGK Restoration Services",
  owner: "Isaac Khallouf",
  consentEntity: "IGK Property Restoration LLC",
  baseLocation: "Huntingdon, Pennsylvania",
  phoneDisplay: "(855) 770-6237",
  phoneTel: "+18557706237",
  email: "igkrestoration@gmail.com",
  addressLine: "304 Mifflin St #1, Huntingdon, PA 16652",
  address: {
    streetAddress: "304 Mifflin St #1",
    addressLocality: "Huntingdon",
    addressRegion: "PA",
    postalCode: "16652",
    addressCountry: "US",
  },
  marketingPioneersUrl: "https://marketingpioneers.com/",
  certifications: [
    "IICRC Water Damage Restoration Technician",
    "IICRC Fire and Smoke Restoration Technician",
    "IICRC Odor Control Technician",
    "IICRC Trauma and Crime Scene Restoration Technician",
    "Bloodborne Pathogen license, Commonwealth of Pennsylvania",
  ],
} as const;

export const HOURS = [
  { days: "Monday–Saturday", time: "7:30 AM–5:00 PM" },
  { days: "Sunday", time: "Closed" },
  { days: "Emergency service", time: "Available 24/7" },
] as const;

export const SERVICE_AREAS = [
  "Huntingdon",
  "Hollidaysburg",
  "Tyrone",
  "State College",
  "Bellefonte",
  "Philipsburg",
  "Johnstown",
  "Ebensburg",
  "Portage",
  "Lewistown",
  "Burnham",
  "Altoona",
  "Mount Union",
  "Orbisonia",
] as const;
