import { SITE_URL } from "./business";

type SeoOptions = {
  title: string;
  description: string;
  path: string;
  image?: { url: string };
  noindex?: boolean;
  schemas?: object[];
};

/** Builds per-route head metadata: title, description, Open Graph, Twitter, canonical, JSON-LD. */
export function seoHead({ title, description, path, image, noindex, schemas = [] }: SeoOptions) {
  const url = `${SITE_URL}${path}`;
  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
  if (image) {
    meta.push({ property: "og:image", content: image.url });
    meta.push({ name: "twitter:image", content: image.url });
  }
  if (noindex) {
    meta.push({ name: "robots", content: "noindex, nofollow" });
  }
  return {
    meta,
    links: [{ rel: "canonical", href: url }],
    scripts: schemas.map((schema) => ({
      type: "application/ld+json",
      children: JSON.stringify(schema),
    })),
  };
}
