import { createFileRoute } from "@tanstack/react-router";
import { seoHead } from "@/lib/seo";
import { EstimateSection } from "@/components/site/estimate-section";

export const Route = createFileRoute("/contact")({
  head: () =>
    seoHead({
      title: "Free Estimates | Contact IGK Restoration Services",
      description:
        "Request a free estimate from IGK Restoration Services in Huntingdon, PA, or call (855) 770-6237. Emergency services are available 24/7.",
      path: "/contact",
    }),
  component: ContactPage,
});

function ContactPage() {
  return <EstimateSection contact />;
}
