import { campaignSearch, campaignSuffix, trackEstimateClick } from "@/lib/tracking";
import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { findLocation, LOCATIONS } from "@/lib/locations";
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
          title:
            loaderData.slug === "huntingdon"
              ? "Huntingdon, PA Restoration Service Area | IGK Restoration"
              : `Restoration Services in ${loaderData.name}, PA | ${SITE_BRAND_SUFFIX}`,
          description:
            loaderData.slug === "huntingdon"
              ? "Based in Huntingdon, IGK serves local homes, rentals and businesses. Call to check availability for urgent cleanup or arrange a free water or mold estimate."
              : `Restoration for homes and businesses in ${loaderData.name}, ${loaderData.county} County. Call IGK in Huntingdon to check urgent availability or request a free estimate.`,
          path: `/${loaderData.slug}`,
        })
      : { meta: [{ name: "robots", content: "noindex" }] },
  component: LocationPage,
});

function LocationPage() {
  const location = Route.useLoaderData();
  const hometown = location.slug === "huntingdon";
  return (
    <>
      <section className="bg-secondary">
        <div className="site-container py-12 lg:py-16">
          <Link
            to="/service-areas"
            search={campaignSearch}
            className="font-bold text-accent hover:underline"
          >
            ← All service areas
          </Link>
          <h1 className="page-title max-w-4xl">
            {hometown
              ? "Restoration help for Huntingdon homes and businesses"
              : `Restoration services in ${location.name}, PA`}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">
            {hometown
              ? "Huntingdon is Isaac Khallouf’s home base. If your house, rental property or business has water damage, call with the property location to check availability. For a mold concern or other non-urgent cleanup, request a free estimate and we’ll arrange a visit."
              : `Our Huntingdon team serves homes and businesses in ${location.name}, ${location.county} County. If water is still spreading, call with the property location to check availability. For other cleanup, tell us what happened to arrange an estimate.`}
          </p>
          <div data-primary-actions className="mt-6 flex flex-col gap-3 sm:flex-row">
            <CallButton source={`location_${location.slug}`} />
            <Link
              to="/$area"
              params={{ area: location.slug }}
              search={campaignSearch}
              hash="estimate"
              onClick={() => trackEstimateClick(`location_${location.slug}`)}
              className={`${btnBase} ${btnOutline}`}
            >
              Get a free estimate
            </Link>
          </div>
        </div>
      </section>
      <ServiceChoices />
      {hometown && (
        <section className="bg-secondary" aria-labelledby="local-visit-heading">
          <div className="site-container grid gap-6 py-10 md:grid-cols-2 md:gap-12">
            <div>
              <h2 id="local-visit-heading" className="section-heading">
                Arranging a visit in Huntingdon
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed">
                Tell us which room is affected and whether the problem is still spreading. If you’re
                arranging access for a tenant or a business, let us know who can meet us at the
                property.
              </p>
            </div>
            <div className="self-center border-l-2 border-accent pl-5">
              <p className="font-bold text-primary">Who will assess the damage?</p>
              <p className="mt-2 max-w-md leading-relaxed">
                Isaac owns IGK. He’ll explain what he finds and walk you through the estimate before
                you decide on the work.
              </p>
              <Link
                to="/about"
                search={campaignSearch}
                className="mt-2 inline-flex min-h-11 items-center font-bold text-accent underline"
              >
                Meet Isaac and watch his introduction
              </Link>
            </div>
          </div>
        </section>
      )}
      <nav
        aria-label={`Other communities in ${location.county} County`}
        className="site-container pb-8 pt-6"
      >
        <p className="font-semibold text-primary">Elsewhere in {location.county} County</p>
        <ul className="flex flex-wrap gap-x-6">
          {LOCATIONS.filter((t) => t.county === location.county && t.slug !== location.slug).map(
            (t) => (
              <li key={t.slug}>
                <Link
                  to="/$area"
                  params={{ area: t.slug }}
                  search={campaignSearch}
                  className="inline-flex min-h-11 items-center text-accent underline"
                >
                  {t.name}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>
      <EstimateSection town={location.name} />
    </>
  );
}
