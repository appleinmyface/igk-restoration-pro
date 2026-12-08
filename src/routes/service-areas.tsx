import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { seoHead } from "@/lib/seo";
import { BUSINESS } from "@/lib/business";
import { LOCATIONS } from "@/lib/locations";
import { CallButton } from "@/components/site/call-button";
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
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            Service areas
          </p>
          <h1 className="mt-3 text-balance text-4xl font-extrabold leading-tight text-primary sm:text-5xl">
            Restoration service across central Pennsylvania
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            IGK Restoration Services is based in Huntingdon and serves property owners in the
            communities below. If your town isn't listed, or you're unsure, call{" "}
            {BUSINESS.phoneDisplay} and we'll confirm coverage.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-label="Communities served">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LOCATIONS.map((area) => (
            <li
              key={area.slug}
              className="flex items-center gap-3 rounded-md border border-border bg-card px-5 py-4 font-semibold text-primary"
            >
              <MapPin className="size-5 shrink-0 text-accent" aria-hidden="true" />
              <Link to="/$area" params={{ area: area.slug }} className="hover:underline">
                {area.name}, <span className="font-normal text-muted-foreground">PA</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-border bg-secondary/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-primary sm:text-3xl">Don't see your town?</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Call us. We'll tell you whether we can help with your property.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CallButton source="service_areas_cta" label={`Call ${BUSINESS.phoneDisplay}`} />
            <Link to="/contact" hash="estimate" className={`${btnBase} ${btnOutline}`}>
              Request a Free Estimate
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
