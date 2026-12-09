import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, MapPin, ShieldCheck } from "lucide-react";
import type { Service } from "@/lib/services";
import { CallButton } from "./call-button";
import { FaqList } from "./faq-list";
import { ICONS } from "./service-icons";
import { CtaBand } from "./cta-band";
import { EstimateSection } from "./estimate-section";
import { BUSINESS } from "@/lib/business";
import { btnBase, btnOutline, btnPrimary } from "./button-styles";

export function ServicePage({ service }: { service: Service }) {
  const Icon = ICONS[service.icon];
  const hasEstimate = ["water-damage-restoration", "mold-remediation"].includes(service.slug);
  const estimateLink = (
    <Link
      to={hasEstimate ? service.path : "/contact"}
      hash="estimate"
      className={`${btnBase} ${service.emergency ? btnOutline : btnPrimary}`}
    >
      Request a free estimate <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
  return (
    <>
      <section className="friendly-hero border-b border-border">
        <div className="site-container grid gap-10 py-10 md:py-16 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <Link
              to="/"
              className="mb-8 inline-block text-xs text-muted-foreground hover:text-primary"
            >
              Home <span className="mx-2">/</span> Restoration services
            </Link>
            <p className="eyebrow flex items-center gap-2">
              <Icon size={15} />
              {service.eyebrow}
            </p>
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.12] text-primary sm:text-5xl lg:text-[3.4rem]">
              {service.h1}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              {service.intro}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {!service.emergency && estimateLink}
              <CallButton
                source={`${service.slug}_hero`}
                variant={service.emergency ? "primary" : "outline"}
                label={
                  service.emergency ? "Call for emergency help" : `Call ${BUSINESS.phoneDisplay}`
                }
              />
              {service.emergency && estimateLink}
            </div>
            {service.emergency && (
              <p className="mt-3 text-sm font-semibold text-primary">{BUSINESS.phoneDisplay}</p>
            )}
            <p className="mt-5 flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <ShieldCheck size={15} className="text-accent" />
              {service.emergency
                ? "24/7 emergency services available by phone"
                : "Local service · Clear communication · Free estimates"}
            </p>
          </div>
          <div className="photo-frame relative">
            <img
              src={service.heroImage}
              alt={service.heroAlt}
              width={1200}
              height={1000}
              fetchPriority="high"
              className="aspect-[5/4] w-full object-cover lg:aspect-[1/1]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/75 to-transparent px-7 pb-7 pt-16">
              <p className="text-xs font-medium tracking-wide text-white">
                Care for your property. Clarity for you.
              </p>
            </div>
          </div>
        </div>
      </section>
      {hasEstimate && <EstimateSection service={service.name} />}
      <section
        className="site-container section-space grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20"
        aria-labelledby="situations-heading"
      >
        <div>
          <p className="eyebrow">When to reach out</p>
          <h2 id="situations-heading" className="section-heading mt-4">
            Recognize
            <br />
            the situation?
          </h2>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
            You don’t need all the answers before calling. Tell us what you’ve noticed.
          </p>
        </div>
        <ul className="grid content-start gap-x-8 sm:grid-cols-2">
          {service.situations.map((s) => (
            <li
              key={s}
              className="flex gap-3 border-b border-border py-5 text-sm leading-relaxed text-foreground"
            >
              <Check size={16} className="mt-0.5 shrink-0 text-accent" />
              {s}
            </li>
          ))}
        </ul>
      </section>
      <section className="warm-section border-y border-border">
        <div className="site-container section-space grid gap-10 lg:grid-cols-[1.4fr_0.8fr] lg:gap-20">
          <div>
            <p className="eyebrow">An informed approach</p>
            <h2 className="section-heading mt-4">Understand the work ahead.</h2>
            <div className="mt-6 max-w-2xl space-y-5 text-base leading-[1.8] text-muted-foreground">
              {service.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <aside className="surface-panel h-fit p-7">
            <MapPin size={24} strokeWidth={1.5} className="text-accent" />
            <h3 className="mt-5 text-xl font-semibold text-primary">Your local restoration team</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{service.areaNote}</p>
            <Link to="/service-areas" className="link-arrow mt-6">
              View service areas <ArrowUpRight size={16} />
            </Link>
          </aside>
        </div>
      </section>
      <section className="site-container section-space" aria-labelledby="process-heading">
        <p className="eyebrow">A clear process</p>
        <h2 id="process-heading" className="section-heading mt-4">
          From the first call
          <br />
          to the next step.
        </h2>
        <ol className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {service.process.map((step, index) => (
            <li key={step.title} className="flex gap-4 border-t border-border pt-6">
              <span className="font-display text-lg font-medium text-accent/70">0{index + 1}</span>
              <div>
                <h3 className="text-base font-semibold text-primary">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="calm-section border-t border-border">
        <div className="site-container section-space grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
          <div>
            <p className="eyebrow">Helpful answers</p>
            <h2 className="section-heading mt-4">About this service.</h2>
            <Link to="/contact" className="link-arrow mt-6">
              Ask us a question <ArrowRight size={16} />
            </Link>
          </div>
          <FaqList items={service.faqs} idPrefix={service.slug} />
        </div>
      </section>
      <CtaBand
        source={`${service.slug}_footer_cta`}
        title={`Let’s talk about your ${service.name.toLowerCase()}.`}
      />
    </>
  );
}
