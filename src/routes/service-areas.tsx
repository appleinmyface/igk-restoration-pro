import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { seoHead } from "@/lib/seo";
import { LOCATIONS } from "@/lib/locations";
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
        <ul className="my-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {LOCATIONS.map((area) => (
            <li key={area.slug}>
              <Link
                to="/$area"
                params={{ area: area.slug }}
                className="flex min-h-14 items-center justify-between border-b border-border py-3 text-lg font-semibold text-primary hover:text-accent"
              >
                {area.name} <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/contact" search={true} hash="estimate" className={`${btnBase} ${btnOutline}`}>
          Get a free estimate
        </Link>
      </section>
    </>
  );
}
