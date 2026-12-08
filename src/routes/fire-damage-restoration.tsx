import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/service-page";
import { seoHead } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { getService } from "@/lib/services";

const service = getService("fire-damage-restoration");

export const Route = createFileRoute("/fire-damage-restoration")({
  head: () =>
    seoHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.path,
      image: { url: service.heroImage },
      schemas: [serviceSchema(service)],
    }),
  component: FireRoute,
});

function FireRoute() {
  return <ServicePage service={service} />;
}
