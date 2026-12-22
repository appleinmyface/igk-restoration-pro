import { campaignSearch, trackEstimateClick } from "@/lib/tracking";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { seoHead } from "@/lib/seo";
import { COUNTIES, LOCATIONS } from "@/lib/locations";
import { Coverage } from "@/components/site/coverage";
import { btnBase, btnOutline } from "@/components/site/button-styles";

export const Route = createFileRoute("/service-areas")({
  head: () =>
    seoHead({
      title: "Service Areas in Central PA | IGK Restoration",
      description:
        "IGK Restoration Services serves Huntingdon, State College, Altoona, Johnstown, and communities across central Pennsylvania. Confirm coverage by phone.",
      path: "/service-areas",
    }),
  component: ServiceAreasPage,
});

function ServiceAreasPage() {
  return (
    <>
      <Coverage directory />
      <section className="site-container section-space">
        <h2 className="section-heading">Find your town</h2>
        <p className="mt-3 max-w-2xl">
          IGK travels from Huntingdon to the communities listed below. If your town isn’t listed,
          call with the property’s town or ZIP code to check coverage and availability.
        </p>
        <div className="my-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {COUNTIES.map((county) => (
            <div key={county}>
              <h3 className="text-lg font-bold text-primary">{county} County</h3>
              <ul>
                {LOCATIONS.filter((area) => area.county === county).map((area) => (
                  <li key={area.slug}>
                    <Link
                      to="/$area"
                      params={{ area: area.slug }}
                      search={campaignSearch}
                      className="flex min-h-12 items-center justify-between border-b border-border py-2 font-semibold text-accent hover:underline"
                    >
                      {area.name} <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link
          to="/contact"
          search={campaignSearch}
          hash="estimate"
          onClick={() => trackEstimateClick("area_directory")}
          className={`${btnBase} ${btnOutline}`}
        >
          Get a free estimate
        </Link>
      </section>
    </>
  );
}
