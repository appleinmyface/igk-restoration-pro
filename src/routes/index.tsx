import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Building2, Clock, ClipboardCheck, MapPin } from "lucide-react";
import { seoHead } from "@/lib/seo";
import { localBusinessSchema } from "@/lib/schema";
import { BUSINESS, SERVICE_AREAS } from "@/lib/business";
import { HOME_HERO_IMAGE, getService, SERVICES } from "@/lib/services";
import { CallButton } from "@/components/site/call-button";
import { EstimateForm } from "@/components/site/estimate-form";
import { FaqList } from "@/components/site/faq-list";
import { ICONS } from "@/components/site/service-icons";
import { btnBase, btnOutline, btnOutlineOnDark } from "@/components/site/button-styles";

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
      {/* Hero */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground/75">
              Local Restoration Help in Central Pennsylvania
            </p>
            <h1 className="mt-4 text-balance text-4xl font-extrabold leading-[1.1] sm:text-5xl">
              Water Damage & Mold Restoration in Huntingdon, PA
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-primary-foreground/85">
              When water, mold, or fire damages your property, IGK helps you understand the next
              steps and begin the restoration process.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallButton
                source="home_hero"
                variant="onDark"
                label={`Call ${BUSINESS.phoneDisplay}`}
              />
              <Link to="/contact" hash="estimate" className={`${btnBase} ${btnOutlineOnDark}`}>
                Request a Free Estimate
              </Link>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm font-semibold">
              <Clock className="size-4 text-flame" aria-hidden="true" />
              24/7 Emergency Services Available
            </p>
          </div>
          <div className="lg:col-span-6">
            <img
              src={HOME_HERO_IMAGE}
              alt="IGK Restoration technician at work on a property restoration job"
              width={1200}
              height={900}
              fetchPriority="high"
              className="aspect-[4/3] w-full rounded-md border border-primary-foreground/15 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section
        aria-label="Why property owners choose IGK"
        className="border-b border-border bg-card"
      >
        <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-4 px-4 py-6 sm:px-6 lg:grid-cols-4">
          {trustItems.map((item) => (
            <li
              key={item.label}
              className="flex items-center gap-3 text-sm font-semibold text-foreground sm:text-base"
            >
              <item.icon className="size-5 shrink-0 text-accent" aria-hidden="true" />
              {item.label}
            </li>
          ))}
        </ul>
      </section>

      {/* Priority services */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="priority-heading">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            Our priority services
          </p>
          <h2 id="priority-heading" className="mt-2 text-3xl font-bold text-primary sm:text-4xl">
            Water damage and mold, handled with care
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
            Both situations move quickly. Start with a call so we can help you decide what to do
            first.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {priorityServices.map((service) => {
            const Icon = ICONS[service.icon];
            return (
              <article
                key={service.slug}
                className="flex flex-col overflow-hidden rounded-md border border-border bg-card"
              >
                <img
                  src={service.heroImage}
                  alt={service.heroAlt}
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="flex items-center gap-2 text-2xl font-bold text-primary">
                    <Icon className="size-6 text-accent" aria-hidden="true" />
                    {service.name}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {service.cardSummary}
                  </p>
                  <ul className="mt-4 grid gap-2 text-sm text-foreground">
                    {service.situations.slice(0, 3).map((item) => (
                      <li key={item} className="flex gap-2">
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={service.path}
                    className="mt-6 inline-flex items-center gap-2 self-start font-semibold text-accent underline-offset-4 hover:underline"
                  >
                    Explore {service.name.toLowerCase()}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Additional services */}
      <section
        className="border-y border-border bg-secondary/60"
        aria-labelledby="additional-heading"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="additional-heading" className="text-2xl font-bold text-primary sm:text-3xl">
            Fire, smoke, odor, and crime scene restoration
          </h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Calm, clear help for the other situations property owners face.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {secondaryServices.map((service) => {
              const Icon = ICONS[service.icon];
              return (
                <li key={service.slug}>
                  <Link
                    to={service.path}
                    className="group flex h-full flex-col rounded-md border border-border bg-card p-5 transition-colors hover:border-accent"
                  >
                    <Icon className="size-6 text-accent" aria-hidden="true" />
                    <span className="mt-4 font-display text-lg font-semibold text-primary group-hover:underline underline-offset-4">
                      {service.name}
                    </span>
                    <span className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {service.cardSummary}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* About Isaac */}
      <section
        className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:items-start"
        aria-labelledby="about-heading"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            Meet the owner
          </p>
          <h2 id="about-heading" className="mt-2 text-3xl font-bold text-primary sm:text-4xl">
            Isaac Khallouf, owner and certified restoration professional
          </h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              Isaac has more than five years of hands-on restoration experience. He leads IGK with
              honest communication, dependable service, and care for the people who own the
              property.
            </p>
            <p>
              He'll explain what is happening, lay out your options in plain language, and take time
              to answer your questions before any work begins.
            </p>
          </div>
          <Link to="/about" className={`${btnBase} ${btnOutline} mt-8`}>
            About IGK and Isaac
          </Link>
        </div>
        <aside aria-label="Certifications" className="rounded-md border border-border bg-card p-6">
          <h3 className="font-display text-lg font-semibold text-primary">
            Certifications and licenses
          </h3>
          <ul className="mt-4 divide-y divide-border">
            {BUSINESS.certifications.map((item) => (
              <li key={item} className="flex gap-3 py-3 text-sm text-foreground">
                <BadgeCheck className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      {/* Process */}
      <section className="border-y border-border bg-secondary/60" aria-labelledby="process-heading">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 id="process-heading" className="text-3xl font-bold text-primary sm:text-4xl">
            How it works
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {processSteps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-accent bg-card p-6">
                <span className="font-display text-3xl font-extrabold text-accent">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-xl font-bold text-primary">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col gap-4 rounded-md border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-lg font-semibold text-primary">Urgent situation?</p>
              <p className="mt-1 text-muted-foreground">
                Please handle urgent damage by phone rather than waiting on a form. Emergency
                services are available 24/7.
              </p>
            </div>
            <CallButton source="home_process_urgent" className="shrink-0" />
          </div>
        </div>
      </section>

      {/* Service areas */}
      <section
        className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_2fr]"
        aria-labelledby="areas-heading"
      >
        <div>
          <h2 id="areas-heading" className="text-3xl font-bold text-primary sm:text-4xl">
            Communities we serve
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Based in Huntingdon, IGK serves property owners across central Pennsylvania.
          </p>
          <Link
            to="/service-areas"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-accent underline-offset-4 hover:underline"
          >
            View service area details
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4">
          {SERVICE_AREAS.map((area) => (
            <li key={area} className="flex items-center gap-2 text-foreground">
              <MapPin className="size-4 shrink-0 text-accent" aria-hidden="true" />
              {area}
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-3xl font-bold text-primary sm:text-4xl">
          Common questions
        </h2>
        <div className="mt-8">
          <FaqList items={homeFaqs} idPrefix="home" />
        </div>
      </section>

      {/* Contact */}
      <section
        id="estimate"
        className="scroll-mt-24 border-t border-border bg-secondary/60"
        aria-labelledby="contact-heading"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 id="contact-heading" className="text-3xl font-bold text-primary sm:text-4xl">
              Request a free estimate
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              For urgent damage, call first. Use the form for non-urgent estimate requests.
            </p>
            <div className="mt-6">
              <CallButton source="home_contact" className="w-full sm:w-auto" />
            </div>
            <dl className="mt-8 grid gap-4 text-sm">
              <div>
                <dt className="font-semibold text-foreground">Email</dt>
                <dd>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="text-accent underline-offset-4 hover:underline"
                  >
                    {BUSINESS.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Business hours</dt>
                <dd className="text-muted-foreground">
                  Monday–Saturday, 7:30 AM–5:00 PM. Sunday closed.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Emergency services</dt>
                <dd className="text-muted-foreground">Available 24/7 by phone.</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-md border border-border bg-card p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-primary">Estimate request</h3>
            <div className="mt-6">
              <EstimateForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
