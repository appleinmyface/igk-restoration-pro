import { campaignSuffix } from "@/lib/tracking";
import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { findLocation } from "@/lib/locations";
import { seoHead } from "@/lib/seo";
import { SITE_BRAND_SUFFIX } from "@/lib/business";
import { CallButton } from "@/components/site/call-button";
import { EstimateSection } from "@/components/site/estimate-section";
import { ServiceChoices } from "@/components/site/service-choices";
import { btnBase, btnOutline } from "@/components/site/button-styles";

export const Route = createFileRoute("/$area")({
  beforeLoad: ({ params, location }) => {
    const aliases: Record<string, string> = {
      home: "/",
      holidaysburg: "/hollidaysburg",
      "smoke-remediation": "/mold-remediation",
      "terms-and-conditions": "/terms",
    };
    const destination = Object.hasOwn(aliases, params.area) ? aliases[params.area] : undefined;
    if (destination)
      throw redirect({ href: destination + campaignSuffix(location.searchStr), statusCode: 301 });
  },
  loader: ({ params }) => {
    const location = findLocation(params.area);
    if (!location) throw notFound();
    return location;
  },
  head: ({ loaderData }) =>
    loaderData
      ? seoHead({
          title: `Restoration Services in ${loaderData.name}, PA | ${SITE_BRAND_SUFFIX}`,
          description: `Water damage, mold, fire, smoke, odor and crime scene restoration for homes and businesses in ${loaderData.name}, PA. Call IGK for a free estimate.`,
          path: `/${loaderData.slug}`,
        })
      : { meta: [{ name: "robots", content: "noindex" }] },
  component: LocationPage,
});

function LocationPage() {
  const location = Route.useLoaderData();
  return (
    <>
      <section className="bg-secondary">
        <div className="site-container py-12 lg:py-16">
          <Link to="/service-areas" className="font-bold text-accent hover:underline">
            ← All service areas
          </Link>
          <h1 className="page-title max-w-4xl">Restoration services in {location.name}, PA</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">
            We serve homes and businesses in {location.name}. For urgent damage, call any time to
            check availability.
          </p>
          <div data-primary-actions className="mt-6 flex flex-col gap-3 sm:flex-row">
            <CallButton source={`location_${location.slug}`} />
            <Link
              to="/$area"
              params={{ area: location.slug }}
              search={true}
              hash="estimate"
              className={`${btnBase} ${btnOutline}`}
            >
              Get a free estimate
            </Link>
          </div>
        </div>
      </section>
      <ServiceChoices />
      <EstimateSection town={location.name} />
    </>
  );
}
