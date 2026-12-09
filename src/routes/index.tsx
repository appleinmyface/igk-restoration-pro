import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  ClipboardCheck,
  MapPin,
  Check,
  Star,
  Quote,
  ShieldCheck,
} from "lucide-react";
import { seoHead } from "@/lib/seo";
import { localBusinessSchema } from "@/lib/schema";
import { BUSINESS } from "@/lib/business";
import { HOME_HERO_IMAGE, getService, SERVICES } from "@/lib/services";
import { CallButton } from "@/components/site/call-button";
import { EstimateSection } from "@/components/site/estimate-section";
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

// Review excerpts checked against the widget embedded on igkrestoration.com, December 9, 2026.
// No aggregate rating/count: the widget total has not been reconciled with the current listing.
const REVIEW_SOURCE =
  "https://backend.leadconnectorhq.com/appengine/reviews/get_widget/BMHjQ7CGtQe3MT4DLHuT";
const customerReviews = [
  {
    name: "Sharon Benson",
    context: "Basement cleanup",
    quote: "explained everything that needed to be done",
  },
  {
    name: "Kathryn Blake",
    context: "Water cleanup",
    quote: "They were very professional, communicating promptly",
  },
  {
    name: "Sandy Newfield",
    context: "Mold remediation",
    quote: "explained the entire mold remediation process to me.",
  },
];
const problemSolutions = [
  {
    problem: "Water is spreading.",
    solution:
      "From burst pipes to flooded basements, we assess affected areas, remove water, and plan structural drying. Call for urgent help.",
  },
  {
    problem: "You’ve noticed mold.",
    solution:
      "We discuss the affected areas and the moisture behind the problem, then explain the recommended containment and remediation work.",
  },
  {
    problem: "You’re unsure what comes next.",
    solution:
      "Start with a conversation and a free estimate. Understand the recommended work before deciding how to proceed.",
  },
];

function HomePage() {
  return (
    <>
      <section className="hero-contrast overflow-hidden">
        <div className="site-container grid gap-10 py-10 md:py-14 lg:min-h-[640px] lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16">
          <div className="py-3 lg:py-10">
            <p className="hero-kicker eyebrow flex items-center gap-2">
              <span className="h-px w-7 bg-accent" /> Huntingdon, PA · Central Pennsylvania
            </p>
            <h1 className="mt-6 max-w-xl text-[clamp(2.6rem,4.6vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.055em] text-primary">
              Water Damage &amp;
              <br />
              <span className="text-accent">Mold Restoration</span>
              <span className="mt-3 block text-[0.6em] leading-tight tracking-tight">
                in Huntingdon, PA.
              </span>
            </h1>
            <p className="hero-copy mt-6 max-w-md text-base leading-[1.8] text-muted-foreground">
              When damage happens, you need a clear next step. Get local help with water removal,
              structural drying, and mold remediation for your home or business.
            </p>
            <ul className="hero-benefits mt-6 grid gap-2 text-sm font-medium text-primary">
              {[
                "24/7 emergency help by phone",
                "An experienced, IICRC-certified owner",
                "Free estimates before you decide",
              ].map((reason) => (
                <li key={reason} className="flex items-center gap-2.5">
                  <Check size={16} className="shrink-0 text-accent" aria-hidden="true" />
                  {reason}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CallButton source="home_hero" />
              <Link to="/" hash="estimate" className={`${btnBase} ${btnOutline}`}>
                Request a free estimate <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <Link
              to="/"
              hash="reviews"
              className="hero-review-link mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent underline underline-offset-4"
            >
              <Star size={15} aria-hidden="true" /> Read customer experiences
            </Link>
            <div className="hero-meta mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-[#73a533]" />
                Request an estimate. Decide after discussing the work.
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
                alt="Isaac Khallouf, owner of IGK Restoration Services, on site in Huntingdon, Pennsylvania"
                width={1200}
                height={1200}
                fetchPriority="high"
                className="h-full w-full object-cover object-[center_18%]"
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
                  Locally owned. Personally accountable.
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Led by Isaac Khallouf, an IICRC-certified restoration professional.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Why property owners choose IGK" className="trust-band">
        <ul className="site-container grid grid-cols-2 gap-5 py-7 lg:grid-cols-4">
          {trustItems.map((item) => (
            <li
              key={item.label}
              className="trust-item flex items-center gap-3 text-xs font-medium text-primary sm:text-sm"
            >
              <span className="trust-icon shrink-0">
                <item.icon size={19} strokeWidth={1.6} aria-hidden="true" />
              </span>
              {item.label}
            </li>
          ))}
        </ul>
      </section>

      <section className="site-container section-space" aria-labelledby="priority-heading">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Restoration for the problems you’re facing</p>
            <h2 id="priority-heading" className="section-heading mt-4 max-w-xl">
              Water where it shouldn’t be.
              <br />
              Mold you need help with.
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
                className="service-feature group overflow-hidden rounded-2xl border border-border transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/5"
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
      </section>
      <section id="reviews" className="review-band scroll-mt-28" aria-labelledby="reviews-heading">
        <div className="site-container section-space">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">In our customers’ words</p>
              <h2 id="reviews-heading" className="section-heading mt-4">
                Clear communication.
                <br />
                Care that people notice.
              </h2>
            </div>
            <a
              href={REVIEW_SOURCE}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow"
            >
              Read customer reviews <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {customerReviews.map((review) => (
              <figure
                key={review.name}
                className="review-card flex flex-col rounded-2xl border border-border bg-white p-6 sm:p-8"
              >
                <div className="flex gap-1 text-[#9a6b13]" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={16} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
                <Quote size={26} className="mt-6 text-accent/30" aria-hidden="true" />
                <blockquote className="my-4 flex-1 text-lg font-medium leading-relaxed text-primary">
                  “{review.quote}”
                </blockquote>
                <figcaption className="border-t border-border pt-4">
                  <span className="block text-sm font-semibold text-primary">{review.name}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {review.context} · Review excerpt
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="review-note mt-5 text-xs text-muted-foreground">
            Excerpts from customer reviews displayed on IGK’s existing website. Individual
            experiences vary.
          </p>
        </div>
      </section>
      <section className="site-container section-space" aria-labelledby="problems-heading">
        <div className="max-w-2xl">
          <p className="eyebrow">From a stressful problem to a practical plan</p>
          <h2 id="problems-heading" className="section-heading mt-4">
            You don’t have to figure
            <br />
            the damage out alone.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Tell us what you’ve noticed. We’ll explain the appropriate next steps for your property.
          </p>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {problemSolutions.map((item, index) => (
            <article
              key={item.problem}
              className="problem-card rounded-2xl border border-border p-6 sm:p-8"
            >
              <span className="text-xs font-semibold tracking-widest text-accent">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-primary">{item.problem}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.solution}</p>
            </article>
          ))}
        </div>
        <Link to="/" hash="estimate" className="link-arrow mt-7">
          Talk through your situation <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </section>
      <section className="warm-section" aria-labelledby="about-heading">
        <div className="site-container section-space grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div>
            <p className="eyebrow">Meet your local restoration professional</p>
            <h2 id="about-heading" className="section-heading mt-4">
              Meet Isaac.
              <br />
              Your property matters to him.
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
          <aside
            className="credential-card surface-panel p-7 sm:p-9"
            aria-label="Professional credentials"
          >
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
      <section className="site-container section-space" aria-labelledby="more-services-heading">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Help beyond water and mold</p>
            <h2 id="more-services-heading" className="section-heading mt-4">
              More ways to care
              <br />
              for your property.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Explore the service that fits your situation, then speak with IGK about the work
            involved.
          </p>
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {secondaryServices.map((service) => {
            const Icon = ICONS[service.icon];
            return (
              <article
                key={service.slug}
                className="showcase-card group overflow-hidden rounded-2xl border border-border bg-white"
              >
                <Link to={service.path} className="block h-full">
                  <img
                    src={service.heroImage}
                    alt={service.heroAlt}
                    width={600}
                    height={450}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="p-5">
                    <Icon size={22} className="text-accent" aria-hidden="true" />
                    <h3 className="mt-3 text-lg font-semibold text-primary">{service.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {service.cardSummary}
                    </p>
                    <span className="link-arrow mt-5">
                      View service <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </section>
      <section
        className="calm-section border-y border-border"
        aria-label="Local, experienced restoration help"
      >
        <div className="site-container flex flex-col gap-6 py-9 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <ShieldCheck size={30} className="shrink-0 text-accent" aria-hidden="true" />
            <div>
              <h2 className="text-xl font-semibold text-primary">
                A local owner. A clear conversation.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Ask about your property, the recommended work, and what happens next before making a
                decision.
              </p>
            </div>
          </div>
          <CallButton source="home_lower_proof" className="shrink-0" />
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
                <span className="process-step-number font-display text-base font-semibold">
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
      <section
        className="area-section site-container section-space grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20"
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
      <section className="calm-section border-y border-border" aria-labelledby="faq-heading">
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
      <EstimateSection />
      <CtaBand source="home_final" title="Let’s get your property moving forward." />
    </>
  );
}
