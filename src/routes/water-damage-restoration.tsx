import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/service-page";
import { seoHead } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { getService } from "@/lib/services";

const service = getService("water-damage-restoration");

export const Route = createFileRoute("/water-damage-restoration")({
  head: () =>
    seoHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.path,
      image: { url: service.heroImage },
      schemas: [serviceSchema(service)],
    }),
  component: WaterDamageRoute,
});

function WaterDamageRoute() {
  return <ServicePage service={service} />;
}
