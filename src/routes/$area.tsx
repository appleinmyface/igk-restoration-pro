import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { findLocation } from "@/lib/locations";
import { BUSINESS } from "@/lib/business";
import { SERVICES } from "@/lib/services";
import { seoHead } from "@/lib/seo";
import { CallButton } from "@/components/site/call-button";
import { EstimateForm } from "@/components/site/estimate-form";

export const Route = createFileRoute("/$area")({
  beforeLoad: ({ params }) => {
    const aliases: Record<string, string> = {
      home: "/",
      holidaysburg: "/hollidaysburg",
      "smoke-remediation": "/mold-remediation",
      "terms-and-conditions": "/terms",
    };
    const destination = aliases[params.area];
    if (destination) throw redirect({ href: destination, statusCode: 301 });
  },
  loader: ({ params }) => {
    const location = findLocation(params.area);
    if (!location) throw notFound();
    return location;
  },
  head: ({ loaderData }) =>
    loaderData
      ? seoHead({
          title: `Restoration Services in ${loaderData.name}, PA | IGK`,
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
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <Link to="/service-areas" className="font-semibold text-accent hover:underline">
            All service areas
          </Link>
          <h1 className="mt-4 text-balance text-4xl font-extrabold text-primary sm:text-5xl">
            Restoration services in {location.name}, PA
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
            IGK Restoration Services helps residential and commercial property owners in{" "}
            {location.name} with water damage, mold, fire, smoke, odor, and trauma cleanup. Based in
            Huntingdon, we serve your community with clear communication and free estimates.
          </p>
          <div className="mt-7">
            <CallButton
              source={`location_${location.slug}`}
              label={`Call ${BUSINESS.phoneDisplay}`}
            />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            24/7 emergency services available. Call to discuss the situation and current
            availability.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-bold text-primary">Help for your home or business</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article key={service.slug} className="rounded-md border border-border p-6">
              <h3 className="text-xl font-bold text-primary">
                <Link to={service.path} className="hover:underline">
                  {service.name}
                </Link>
              </h3>
              <p className="mt-3 text-muted-foreground">{service.cardSummary}</p>
              <Link
                to={service.path}
                className="mt-4 inline-block font-semibold text-accent hover:underline"
              >
                Learn about {service.name.toLowerCase()} →
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section
        id="estimate"
        className="mx-auto grid max-w-6xl scroll-mt-24 gap-10 px-4 pb-16 sm:px-6 md:grid-cols-2"
      >
        <div>
          <h2 className="text-3xl font-bold text-primary">Request help in {location.name}</h2>
          <p className="mt-4 text-muted-foreground">
            Tell us what happened and where the property is located. We will discuss the appropriate
            assessment and recommended next steps. For urgent damage, call instead of waiting for a
            form response.
          </p>
        </div>
        <div className="rounded-md border border-border bg-card p-6">
          <EstimateForm />
        </div>
      </section>
    </>
  );
}
