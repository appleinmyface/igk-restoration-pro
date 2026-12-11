import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, MapPin } from "lucide-react";
import type { Service } from "@/lib/services";
import { SITE_URL } from "@/lib/business";
import { CallButton } from "./call-button";
import { FaqList } from "./faq-list";
import { ICONS } from "./service-icons";
import { EstimateSection } from "./estimate-section";
import { CtaBand } from "./cta-band";
import { Review } from "./review";
import { btnBase, btnOutline } from "./button-styles";

export function ServicePage({ service }: { service: Service }) {
  const Icon = ICONS[service.icon];
  const water = service.path === "/water-damage-restoration";
  const mold = service.path === "/mold-remediation";
  const sensitive = service.path === "/crime-scene-restoration";
  const callFirst = service.emergency || sensitive;
  const inline = water || mold;
  const estimate = (
    <Link
      to={inline ? service.path : "/contact"}
      hash="estimate"
      className={`${btnBase} ${callFirst ? btnOutline : "bg-primary text-white hover:bg-navy-deep"}`}
    >
      {sensitive ? "Send a request" : "Get a free estimate"}{" "}
      <ArrowRight size={17} aria-hidden="true" />
    </Link>
  );
  return (
    <>
      <section className="bg-secondary">
        <div className="site-container grid items-center gap-8 py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:py-16">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <Icon size={20} aria-hidden="true" />
              {service.eyebrow}
            </p>
            <h1 className="page-title">{service.h1}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">{service.intro}</p>
            {service.path === "/fire-damage-restoration" && (
              <p className="mt-4 font-bold text-primary">
                If there’s an active fire or immediate danger, call 911 first.
              </p>
            )}
            <div data-primary-actions className="mt-7 flex flex-col flex-wrap gap-3 sm:flex-row">
              {!callFirst && estimate}
              <CallButton
                source={`${service.slug}_hero`}
                variant={callFirst ? "primary" : "outline"}
              />
              {callFirst && estimate}
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">
              <MapPin size={17} className="shrink-0" aria-hidden="true" />
              {water
                ? "24/7 emergency calls · Serving Central PA"
                : "Huntingdon, PA · Serving Central Pennsylvania"}
            </p>
          </div>
          <img
            src={service.heroImage.replace(SITE_URL, "")}
            alt={service.heroAlt}
            width={1025}
            height={625}
            fetchPriority="high"
            className={`aspect-[16/10] w-full rounded-xl lg:aspect-[5/4] ${sensitive ? "object-contain" : "object-cover"}`}
          />
        </div>
      </section>
      <section className="site-container section-space grid items-start gap-9 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <h2 className="section-heading">
            {water
              ? "Where did the water go?"
              : mold
                ? "What does a mold assessment cover?"
                : sensitive
                  ? "What to expect when you reach out"
                  : "What needs to be cleaned or replaced?"}
          </h2>
          {service.overview.map((p) => (
            <p key={p} className="mt-5 max-w-2xl leading-relaxed">
              {p}
            </p>
          ))}
          {mold && (
            <p className="mt-5 leading-relaxed">
              Your estimate depends on how much material is affected, how easy it is to reach, and
              what needs to be contained, cleaned, or removed.
            </p>
          )}
          <Link
            to="/service-areas"
            className="mt-6 inline-flex items-center gap-2 font-bold text-accent hover:underline"
          >
            Check your service area <ArrowRight size={16} />
          </Link>
        </div>
        {water ? (
          <figure>
            <img
              src="/moisture-inspection.webp"
              alt="Checking a damp wall with a moisture meter"
              width={1025}
              height={625}
              loading="lazy"
              className="w-full rounded-xl"
            />
            <figcaption className="mt-3 text-sm text-muted-foreground">
              Moisture readings help us track what still needs drying.
            </figcaption>
          </figure>
        ) : (
          <div>
            <h3 className="text-2xl font-bold text-primary">
              {sensitive ? "How we can help" : "When to reach out"}
            </h3>
            <ul className="mt-3">
              {service.situations.map((s) => (
                <li key={s} className="flex gap-3 border-b border-border py-3">
                  <Check className="mt-1 shrink-0 text-accent" size={18} aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
      {inline && (
        <section className="bg-primary text-white">
          <div className="site-container py-12">
            <Review type={water ? "water" : "mold"} />
          </div>
        </section>
      )}
      <section className="site-container section-space grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="section-heading">Common questions</h2>
          <p className="mt-4 max-w-md leading-relaxed">{service.areaNote}</p>
        </div>
        <FaqList
          items={[
            {
              question: "What happens from the first call through cleanup?",
              answer: (
                <ol className="list-decimal space-y-4 pl-5">
                  {service.process.map((step) => (
                    <li key={step.title}>
                      <strong>{step.title}.</strong> {step.body}
                    </li>
                  ))}
                </ol>
              ),
            },
            ...service.faqs,
          ]}
          idPrefix={service.slug}
        />
      </section>
      {inline ? (
        <EstimateSection />
      ) : (
        <CtaBand
          source={`${service.slug}_footer_cta`}
          title={sensitive ? "Contact IGK privately" : "Talk through the damage with IGK"}
        >
          {estimate}
        </CtaBand>
      )}
    </>
  );
}
