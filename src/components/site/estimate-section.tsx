import { BadgeCheck, Check, MapPin } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { CallButton } from "./call-button";
import { EstimateForm } from "./estimate-form";

export function EstimateSection({ service }: { service?: string }) {
  return (
    <section
      id="estimate"
      className="border-y border-border bg-secondary/30 scroll-mt-28"
      aria-labelledby="estimate-heading"
    >
      <div className="site-container grid gap-8 py-12 md:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:pt-4">
          <p className="eyebrow">A clear next step</p>
          <h2 id="estimate-heading" className="section-heading mt-4">
            Tell us what happened.
            <br />
            We’ll talk through the next step.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            Request a free estimate for {service ? service.toLowerCase() : "your home or business"}.
            Share your location and what you’ve noticed so we can discuss the help you need.
          </p>
          <ul className="mt-7 space-y-4 text-sm text-primary">
            <li className="flex gap-3">
              <MapPin size={19} className="shrink-0 text-accent" />
              Based in Huntingdon. Serving Central Pennsylvania.
            </li>
            <li className="flex gap-3">
              <BadgeCheck size={19} className="shrink-0 text-accent" />
              Owner Isaac Khallouf has over five years of restoration experience.
            </li>
            <li className="flex gap-3">
              <Check size={19} className="shrink-0 text-accent" />
              Discuss the recommended work before deciding.
            </li>
          </ul>
          <div className="mt-8 rounded-xl border border-border bg-white p-5">
            <p className="font-semibold text-primary">Damage needs urgent attention?</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Call for 24/7 emergency help. Don’t wait for a form response.
            </p>
            <CallButton
              source="estimate_section"
              variant="text"
              label={BUSINESS.phoneDisplay}
              className="mt-4 text-lg text-accent"
            />
          </div>
          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
            Regular hours: Monday–Saturday, 7:30 AM–5:00 PM. Sunday closed; emergency service
            available 24/7.
          </p>
        </div>
        <div className="surface-panel friendly-panel p-6 sm:p-8">
          <h3 className="text-2xl font-semibold text-primary">Request a free estimate</h3>
          <p className="mb-6 mt-2 text-sm leading-relaxed text-muted-foreground">
            This starts a conversation with IGK. An appointment is confirmed separately.
          </p>
          <EstimateForm {...(service ? { defaultService: service } : {})} />
        </div>
      </div>
    </section>
  );
}
