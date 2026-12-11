import { Mail, MapPin } from "lucide-react";
import { BUSINESS, HOURS } from "@/lib/business";
import { CallButton } from "./call-button";
import { EstimateForm } from "./estimate-form";

export function EstimateSection({ contact = false, town }: { contact?: boolean; town?: string }) {
  const Heading = contact ? "h1" : "h2";
  return (
    <section className="border-t border-border bg-[#f4f9fc]" aria-labelledby="estimate-heading">
      <div className="site-container grid items-start gap-8 py-12 md:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-32">
          <p className="eyebrow">
            {contact ? "Contact IGK" : town ? `Help in ${town}, PA` : "24/7 emergency calls"}
          </p>
          <Heading id="estimate-heading" className="section-heading mt-3">
            Need help now?
          </Heading>
          <p className="mt-4 max-w-md text-lg">
            For urgent damage, call us any time. Don’t wait for a form reply.
          </p>
          <CallButton
            source={contact ? "contact_page" : "estimate_section"}
            className="mt-6 w-full sm:w-auto"
          />
          <p className="mt-7 max-w-md">
            For a free estimate, send your town and a short description. We’ll contact you to
            arrange a visit.
          </p>
          <a
            href={`mailto:${BUSINESS.email}`}
            className="mt-4 inline-flex items-center gap-2 font-semibold text-accent hover:underline"
          >
            <Mail size={18} aria-hidden="true" />
            {BUSINESS.email}
          </a>
          {contact && (
            <div className="mt-6 border-t border-border pt-5">
              <p className="mb-2 flex items-center gap-2 font-semibold text-primary">
                <MapPin size={18} />
                {BUSINESS.baseLocation}
              </p>
              {HOURS.map((row) => (
                <p key={row.days}>
                  {row.days}: {row.time}
                </p>
              ))}
            </div>
          )}
        </div>
        <div
          id="estimate"
          tabIndex={-1}
          className="min-w-0 rounded-xl border border-border bg-white sm:px-4"
        >
          <EstimateForm />
        </div>
      </div>
    </section>
  );
}
