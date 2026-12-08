import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BadgeCheck, Building2, ClipboardCheck, MapPin, Check } from "lucide-react";
import { seoHead } from "@/lib/seo";
import { localBusinessSchema } from "@/lib/schema";
import { BUSINESS } from "@/lib/business";
import { HOME_HERO_IMAGE, getService, SERVICES } from "@/lib/services";
import { CallButton } from "@/components/site/call-button";
import { EstimateForm } from "@/components/site/estimate-form";
import { FaqList } from "@/components/site/faq-list";
import { LOCATIONS } from "@/lib/locations";
import { CtaBand } from "@/components/site/cta-band";
import { ICONS } from "@/components/site/service-icons";
import { btnBase, btnOutline } from "@/components/site/button-styles";

export const Route = createFileRoute("/")({
  head: () =>
    seoHead({
      title: "Water Damage & Mold Restoration in Huntingdon, PA | IGK",
      description:
        "Local water damage and mold restoration in Huntingdon, PA. Call (855) 770-6237 for 24/7 emergency help or request a free estimate.",
      path: "/",
      image: { url: HOME_HERO_IMAGE },
      schemas: [localBusinessSchema()],
    }),
  component: HomePage,
});

const trustItems = [
  { icon: MapPin, label: "Locally Owned" },
  { icon: BadgeCheck, label: "IICRC-Certified Owner" },
  { icon: ClipboardCheck, label: "Free Estimates" },
  { icon: Building2, label: "Residential & Commercial" },
];

const priorityServices = [getService("water-damage-restoration"), getService("mold-remediation")];
const secondaryServices = SERVICES.filter(
  (s) => !["water-damage-restoration", "mold-remediation"].includes(s.slug),
);

const processSteps = [
  {
    title: "Call and describe the problem",
    body: "Start with a phone call. Tell us what happened, where it is, and whether water or damage is still spreading.",
  },
  {
    title: "Discuss the response and assessment",
    body: "We talk through the appropriate response and arrange a property assessment at a time that works for you.",
  },
  {
    title: "Review the recommended work",
    body: "You get a clear explanation of the restoration work we recommend before you approve anything.",
  },
];

const homeFaqs = [
  {
    question: "Are you available 24/7?",
    answer: `Yes. Emergency services are available 24/7. Call ${BUSINESS.phoneDisplay}. For non-urgent requests, our regular hours are Monday through Saturday, 7:30 AM to 5:00 PM. We are closed Sundays.`,
  },
  {
    question: "Are estimates free?",
    answer:
      "Yes. IGK offers free estimates. We'll assess the property and explain the recommended work before you decide.",
  },
  {
    question: "Do you serve my community?",
    answer:
      "We serve communities across central Pennsylvania, listed on our service areas page. If your town isn't listed or you're unsure, call us and we'll confirm coverage.",
  },
  {
    question: "Do you work on commercial properties too?",
    answer:
      "Yes. IGK serves both residential and commercial property owners. Tell us about the property when you call so we can plan accordingly.",
  },
  {
    question: "Who will I be working with?",
    answer:
      "Isaac Khallouf, the owner, is your main point of contact. He has over five years of restoration experience and holds IICRC certifications.",
  },
];

function HomePage() {
  return (
    <>
      <section className="overflow-hidden bg-secondary/60">
        <div className="site-container grid gap-10 py-10 md:py-14 lg:min-h-[640px] lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16">
          <div className="py-3 lg:py-10">
            <p className="eyebrow flex items-center gap-2">
              <span className="h-px w-7 bg-accent" /> Huntingdon, PA · Central Pennsylvania
            </p>
            <h1 className="mt-6 max-w-xl text-[clamp(2.6rem,4.6vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.055em] text-primary">
              Your property.
              <br />
              Our expertise.
              <br />
              <span className="text-muted-foreground">A way forward.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-[1.8] text-muted-foreground">
              Water damage, mold, and property restoration handled with experience and personal
              care. Local help when you need it most.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CallButton source="home_hero" label="Call for restoration help" />
              <Link to="/contact" hash="estimate" className={`${btnBase} ${btnOutline}`}>
                Free estimate <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-[#73a533]" />
                24/7 emergency services
              </span>
              <span className="inline-flex items-center gap-2">
                <Check size={14} className="text-accent" /> Free estimates
              </span>
            </div>
          </div>
          <div className="relative pb-7 lg:pb-10">
            <div className="photo-frame relative aspect-[5/4] sm:aspect-[6/5] lg:aspect-[5/6]">
              <img
                src={HOME_HERO_IMAGE}
                alt="Water-affected residential interior"
                width={1200}
                height={1200}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent" />
              <div className="absolute bottom-7 left-7 right-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">
                  IGK Restoration Services
                </p>
                <p className="mt-2 max-w-xs font-display text-2xl font-medium leading-tight tracking-tight text-white">
                  Restoring the places
                  <br />
                  that matter to you.
                </p>
              </div>
            </div>
            <div className="absolute -bottom-0 left-4 right-4 flex items-center gap-4 rounded-xl border border-border bg-white px-5 py-5 shadow-[0_16px_40px_-20px_#15335d55] sm:left-7 sm:right-7">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                <BadgeCheck size={25} />
              </span>
              <div>
                <p className="text-sm font-semibold text-primary">
                  Certified expertise. Local commitment.
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Owner-led care from the first conversation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Why property owners choose IGK"
        className="border-b border-border bg-white"
      >
        <ul className="site-container grid grid-cols-2 gap-5 py-7 lg:grid-cols-4">
          {trustItems.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-3 text-xs font-medium text-primary sm:text-sm"
            >
              <item.icon
                size={19}
                strokeWidth={1.5}
                className="shrink-0 text-accent"
                aria-hidden="true"
              />
              {item.label}
            </li>
          ))}
        </ul>
      </section>

      <section className="site-container section-space" aria-labelledby="priority-heading">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Focused on what your property needs</p>
            <h2 id="priority-heading" className="section-heading mt-4 max-w-xl">
              The right help.
              <br />
              At a difficult time.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            From an unexpected leak to a lingering mold problem, we help you understand the damage
            and the next steps.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {priorityServices.map((service, index) => {
            const Icon = ICONS[service.icon];
            return (
              <article
                key={service.slug}
                className="group overflow-hidden rounded-2xl border border-border bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/5"
              >
                <Link
                  to={service.path}
                  aria-label={`Explore ${service.name}`}
                  className="block overflow-hidden"
                >
                  <img
                    src={service.heroImage}
                    alt={service.heroAlt}
                    loading="lazy"
                    width={1200}
                    height={700}
                    className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                  />
                </Link>
                <div className="p-6 sm:p-8">
                  <div className="mb-5 flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider ${index === 0 ? "bg-sky-50 text-accent" : "bg-[#f1f6e9] text-[#42651d]"}`}
                    >
                      <Icon size={13} />
                      {index === 0 ? "Water & moisture" : "Mold & containment"}
                    </span>
                    <span className="text-xs text-muted-foreground">0{index + 1}</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-primary sm:text-3xl">
                    {service.name}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                    {service.cardSummary}
                  </p>
                  <Link to={service.path} className="link-arrow mt-7">
                    Explore service <ArrowUpRight size={17} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-8 border-t border-border pt-8">
          <p className="eyebrow mb-5">Complete property restoration</p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {secondaryServices.map((service) => {
              const Icon = ICONS[service.icon];
              return (
                <li key={service.slug}>
                  <Link
                    to={service.path}
                    className="group flex h-full items-center gap-3 rounded-xl bg-secondary/65 p-4 text-sm font-medium text-primary transition-colors hover:bg-secondary"
                  >
                    <Icon size={20} strokeWidth={1.5} className="shrink-0 text-muted-foreground" />
                    <span className="flex-1">{service.name}</span>
                    <ArrowUpRight
                      size={15}
                      className="text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-secondary/65" aria-labelledby="about-heading">
        <div className="site-container section-space grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div>
            <p className="eyebrow">Experience you can speak to</p>
            <h2 id="about-heading" className="section-heading mt-4">
              Professional restoration.
              <br />A personal approach.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
              When your property is damaged, you deserve clear answers. Owner Isaac Khallouf brings
              over five years of hands-on restoration experience and a commitment to keeping you
              informed.
            </p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
              From explaining what we find to discussing the work ahead, we take the time to help
              you make informed decisions.
            </p>
            <Link to="/about" className="link-arrow mt-7">
              Meet Isaac & IGK <ArrowUpRight size={17} />
            </Link>
            <div className="brand-line mt-8" />
          </div>
          <aside className="surface-panel p-7 sm:p-9" aria-label="Professional credentials">
            <span className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-secondary text-primary">
              <BadgeCheck size={26} strokeWidth={1.5} />
            </span>
            <h3 className="text-xl font-semibold text-primary">
              Trained for the work.
              <br />
              Committed to your property.
            </h3>
            <ul className="mt-6 divide-y divide-border">
              {BUSINESS.certifications.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 py-3 text-xs leading-relaxed text-muted-foreground"
                >
                  <Check size={15} className="mt-0.5 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="site-container section-space" aria-labelledby="process-heading">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.5fr] lg:gap-20">
          <div>
            <p className="eyebrow">From uncertainty to a clear plan</p>
            <h2 id="process-heading" className="section-heading mt-4">
              Know what
              <br />
              happens next.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Every property is different. Our first step is understanding yours.
            </p>
          </div>
          <ol className="divide-y divide-border">
            {processSteps.map((step, index) => (
              <li key={step.title} className="flex gap-5 py-7 first:pt-0">
                <span className="pt-1 font-display text-xl font-medium text-accent/65">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-primary">{step.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        source="home_midpage"
        title="Property damage doesn’t have to mean figuring it out alone."
      />

      <section
        className="site-container section-space grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20"
        aria-labelledby="areas-heading"
      >
        <div>
          <p className="eyebrow">Rooted in Huntingdon</p>
          <h2 id="areas-heading" className="section-heading mt-4">
            Local to you.
            <br />
            Here for your property.
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Serving homes and businesses throughout Central Pennsylvania. Call to confirm
            availability for your property.
          </p>
          <Link to="/service-areas" className="link-arrow mt-6">
            Explore our service areas <ArrowUpRight size={17} />
          </Link>
        </div>
        <ul className="grid grid-cols-2 content-start gap-x-5 sm:grid-cols-3">
          {LOCATIONS.map((area) => (
            <li key={area.slug}>
              <Link
                to="/$area"
                params={{ area: area.slug }}
                className="group flex items-center justify-between gap-2 border-b border-border py-4 text-[13px] text-primary"
              >
                <span>{area.name}</span>
                <ArrowUpRight
                  size={13}
                  className="shrink-0 text-muted-foreground group-hover:text-accent"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-border bg-secondary/45" aria-labelledby="faq-heading">
        <div className="site-container section-space grid gap-9 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
          <div>
            <p className="eyebrow">A few helpful answers</p>
            <h2 id="faq-heading" className="section-heading mt-4">
              Questions?
              <br />
              Start here.
            </h2>
            <p className="mt-5 text-sm text-muted-foreground">
              For anything else, we’re a phone call away.
            </p>
          </div>
          <FaqList items={homeFaqs} idPrefix="home" />
        </div>
      </section>

      <section
        id="estimate"
        className="site-container section-space grid scroll-mt-32 gap-10 lg:grid-cols-[0.9fr_1.15fr] lg:gap-24"
        aria-labelledby="contact-heading"
      >
        <div className="lg:pt-5">
          <p className="eyebrow">Let’s talk about your property</p>
          <h2 id="contact-heading" className="section-heading mt-4">
            A clearer path
            <br />
            starts here.
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Tell us what happened and where you need help. For urgent damage, call first rather than
            waiting for a form response.
          </p>
          <div className="mt-8">
            <CallButton
              source="home_contact"
              variant="text"
              className="font-display text-xl text-primary"
              label={BUSINESS.phoneDisplay}
            />
          </div>
          <a
            href={`mailto:${BUSINESS.email}`}
            className="mt-3 inline-block text-sm text-muted-foreground hover:text-accent"
          >
            {BUSINESS.email}
          </a>
          <div className="mt-9 max-w-sm border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
            <p className="font-semibold text-primary">Regular hours</p>
            <p className="mt-1">Monday–Saturday · 7:30 AM–5:00 PM</p>
            <p>Sunday closed · Emergency services available 24/7</p>
          </div>
        </div>
        <div className="surface-panel p-6 sm:p-9">
          <p className="eyebrow">No-obligation inquiry</p>
          <h3 className="mt-2 text-2xl font-semibold text-primary">Request a free estimate</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Share a few details. We’ll discuss the next steps.
          </p>
          <div className="mt-7">
            <EstimateForm />
          </div>
        </div>
      </section>
    </>
  );
}
