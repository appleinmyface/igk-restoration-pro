import { Link } from "@tanstack/react-router";
import { CheckCircle2, MapPin } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import type { Service } from "@/lib/services";
import { CallButton } from "./call-button";
import { FaqList } from "./faq-list";
import { ICONS } from "./service-icons";
import { btnBase, btnOutline, btnOutlineOnDark } from "./button-styles";

const sectionTitle = "text-2xl font-bold text-primary sm:text-3xl";
const eyebrowClass = "text-sm font-semibold uppercase tracking-wider text-accent";

export function ServicePage({ service }: { service: Service }) {
  const Icon = ICONS[service.icon];

  return (
    <>
      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className={`${eyebrowClass} inline-flex items-center gap-2`}>
              <Icon className="size-4" aria-hidden="true" />
              {service.eyebrow}
            </p>
            <h1 className="mt-3 text-balance text-4xl font-extrabold leading-tight text-primary sm:text-5xl">
              {service.h1}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {service.intro}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton source={`${service.slug}_hero`} label={`Call ${BUSINESS.phoneDisplay}`} />
              <Link to="/contact" hash="estimate" className={`${btnBase} ${btnOutline}`}>
                Request a Free Estimate
              </Link>
            </div>
            {service.emergency && (
              <p className="mt-4 text-sm font-semibold text-foreground">
                Emergency? Call now. Emergency services are available 24/7.
              </p>
            )}
          </div>
          <img
            src={service.heroImage}
            alt={service.heroAlt}
            width={1200}
            height={900}
            fetchPriority="high"
            className="aspect-[4/3] w-full rounded-md border border-border object-cover"
          />
        </div>
      </section>

      <section className="bg-secondary/60" aria-labelledby="situations-heading">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="situations-heading" className={sectionTitle}>
            Common situations
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {service.situations.map((situation) => (
              <li
                key={situation}
                className="flex gap-3 rounded-md border border-border bg-card p-4 text-foreground"
              >
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <span>{situation}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className={sectionTitle}>Service overview</h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted-foreground">
            {service.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <aside className="h-fit rounded-md border border-border bg-card p-6">
          <p className="flex items-center gap-2 font-display text-lg font-semibold text-primary">
            <MapPin className="size-5 text-accent" aria-hidden="true" />
            Service area
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">{service.areaNote}</p>
          <Link
            to="/service-areas"
            className="mt-5 inline-flex font-semibold text-accent underline-offset-4 hover:underline"
          >
            View all service areas
          </Link>
        </aside>
      </section>

      <section className="border-y border-border bg-background" aria-labelledby="process-heading">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 id="process-heading" className={sectionTitle}>
            How the process works
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-5">
            {service.process.map((step, index) => (
              <li key={step.title} className="border-t-2 border-accent pt-5">
                <span className="font-display text-sm font-bold text-accent">Step {index + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className={sectionTitle}>
          Frequently asked questions
        </h2>
        <div className="mt-8">
          <FaqList items={service.faqs} idPrefix={service.slug} />
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Talk with IGK about your {service.name.toLowerCase()}
            </h2>
            <p className="mt-3 max-w-xl text-primary-foreground/85">
              Call to describe the situation, or request a free estimate. Estimates are free.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CallButton
              source={`${service.slug}_footer_cta`}
              variant="onDark"
              label={`Call ${BUSINESS.phoneDisplay}`}
            />
            <Link to="/contact" hash="estimate" className={`${btnBase} ${btnOutlineOnDark}`}>
              Request a Free Estimate
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
