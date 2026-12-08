import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/service-page";
import { seoHead } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { getService } from "@/lib/services";

const service = getService("mold-remediation");

export const Route = createFileRoute("/mold-remediation")({
  head: () =>
    seoHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.path,
      image: { url: service.heroImage },
      schemas: [serviceSchema(service)],
    }),
  component: MoldRoute,
});

function MoldRoute() {
  return <ServicePage service={service} />;
}
