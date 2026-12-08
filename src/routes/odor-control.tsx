import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/service-page";
import { seoHead } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { getService } from "@/lib/services";

const service = getService("odor-control");

export const Route = createFileRoute("/odor-control")({
  head: () =>
    seoHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.path,
      image: { url: service.heroImage },
      schemas: [serviceSchema(service)],
    }),
  component: OdorRoute,
});

function OdorRoute() {
  return <ServicePage service={service} />;
}
