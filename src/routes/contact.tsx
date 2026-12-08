import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { seoHead } from "@/lib/seo";
import { BUSINESS, HOURS } from "@/lib/business";
import { CallButton } from "@/components/site/call-button";
import { EstimateForm } from "@/components/site/estimate-form";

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
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">Contact</p>
        <h1 className="mt-3 text-balance text-4xl font-extrabold leading-tight text-primary sm:text-5xl">
          Request a free estimate
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          For urgent damage, call first. Our emergency services are available 24/7. For non-urgent
          work, send the form and we'll follow up to schedule an estimate.
        </p>

        <div className="mt-8">
          <CallButton source="contact_page" className="w-full sm:w-auto" />
        </div>

        <ul className="mt-10 grid gap-5 text-foreground">
          <li className="flex gap-3">
            <Phone className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold">Phone</span>
              <a
                href={`tel:+${BUSINESS.phoneTel.replace("+", "")}`}
                className="text-lg font-semibold text-primary underline-offset-4 hover:underline"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </span>
          </li>
          <li className="flex gap-3">
            <Mail className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold">Email</span>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-accent underline-offset-4 hover:underline"
              >
                {BUSINESS.email}
              </a>
            </span>
          </li>
          <li className="flex gap-3">
            <MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold">Based in</span>
              <span className="text-muted-foreground">{BUSINESS.baseLocation}</span>
            </span>
          </li>
          <li className="flex gap-3">
            <Clock className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold">Hours</span>
              <ul className="text-muted-foreground">
                {HOURS.map((row) => (
                  <li key={row.days}>
                    {row.days}: {row.time}
                  </li>
                ))}
              </ul>
            </span>
          </li>
        </ul>
      </div>

      <div
        id="estimate"
        className="scroll-mt-24 rounded-md border border-border bg-card p-6 sm:p-8"
      >
        <h2 className="font-display text-xl font-semibold text-primary">Estimate request</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Estimates are free. We'll review your request and contact you.
        </p>
        <div className="mt-6">
          <EstimateForm />
        </div>
      </div>
    </section>
  );
}
