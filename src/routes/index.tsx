import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BadgeCheck, ClipboardCheck, MapPin, Check, Star } from "lucide-react";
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

// Customer story source checked December 9, 2026; outcomes are attributed to the reviewer.
const REVIEW_SOURCE =
  "https://backend.leadconnectorhq.com/appengine/reviews/get_widget/BMHjQ7CGtQe3MT4DLHuT";

function HomePage() {
  return (
    <>
      <section className="signature-hero" aria-labelledby="home-heading">
        <div className="site-container signature-hero-grid">
          <div className="signature-intro">
            <p className="eyebrow !text-sky-200">Locally owned in Huntingdon, Pennsylvania</p>
            <h1 id="home-heading">
              Water Damage &amp;
              <br />
              <span>Mold Restoration.</span>
              <small className="signature-local">in Huntingdon, PA.</small>
            </h1>
            <p className="signature-deck">
              Your home needs help.
              <br />
              Start with someone local.
            </p>
            <p className="signature-copy">
              Talk with Isaac and IGK about water damage, mold, and the work your property needs.
              Serving homes and businesses across Central Pennsylvania.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <CallButton source="home_hero" />
              <Link to="/" hash="estimate" className={`${btnBase} ${btnOutline}`}>
                Request a free estimate <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-sky-100">
              24/7 emergency help by phone. Free estimates before you decide.
            </p>
            <Link
              to="/"
              hash="reviews"
              className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-sky-200 underline underline-offset-4"
            >
              <Star size={15} aria-hidden="true" /> Read about a customer’s experience
            </Link>
          </div>
          <figure className="signature-portrait">
            <img
              src={HOME_HERO_IMAGE}
              alt="Isaac Khallouf, owner of IGK Restoration Services"
              width={900}
              height={1100}
              fetchPriority="high"
              className="signature-portrait-image"
            />
            <figcaption>
              <div>
                <span className="signature-name">Isaac Khallouf</span>
                <span className="signature-role">Owner · IGK Restoration Services</span>
              </div>
              <BadgeCheck size={30} aria-hidden="true" />
            </figcaption>
          </figure>
        </div>
        <div className="signature-assurances">
          <ul className="site-container grid gap-3 py-5 sm:grid-cols-3">
            <li>
              <MapPin size={18} aria-hidden="true" />
              Huntingdon based. Central PA focused.
            </li>
            <li>
              <BadgeCheck size={18} aria-hidden="true" />
              IICRC-certified owner
            </li>
            <li>
              <ClipboardCheck size={18} aria-hidden="true" />
              Free estimates. An informed decision.
            </li>
          </ul>
        </div>
      </section>

      <section className="site-container editorial-space" aria-labelledby="services-heading">
        <div className="editorial-heading">
          <p className="eyebrow">01 / What’s happening at your property?</p>
          <h2 id="services-heading" className="section-heading">
            The right help starts
            <br />
            with the actual problem.
          </h2>
        </div>
        <div className="service-editorials">
          {priorityServices.map((service, index) => (
            <article
              key={service.slug}
              className={`service-editorial ${index === 1 ? "service-editorial-mold" : ""}`}
            >
              <Link
                to={service.path}
                aria-label={`Explore ${service.name}`}
                className="service-editorial-photo"
              >
                <img
                  src={service.heroImage}
                  alt={service.heroAlt}
                  width={1000}
                  height={750}
                  loading="lazy"
                />
              </Link>
              <div className="service-editorial-copy">
                <span className="service-index">
                  {index === 0 ? "Water / Extraction / Drying" : "Mold / Containment / Cleanup"}
                </span>
                <h3>
                  {index === 0
                    ? "Water is spreading. Let’s talk now."
                    : "Noticed mold? Understand the next step."}
                </h3>
                <p>
                  {index === 0
                    ? "A burst pipe, a leaking appliance, or a flooded basement. IGK assesses the affected areas, removes standing water, and plans structural drying."
                    : "Visible growth, damp materials, or a problem that keeps returning. We discuss the affected areas and explain the recommended remediation work."}
                </p>
                <Link to={service.path} className="link-arrow mt-6">
                  {service.name} <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
                {index === 0 && (
                  <CallButton
                    source="home_water_feature"
                    variant="text"
                    label="Need urgent help? Call IGK"
                    className="mt-5 text-sm text-accent"
                  />
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="reviews" className="customer-story scroll-mt-28" aria-labelledby="story-heading">
        <div className="site-container editorial-space grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="eyebrow !text-sky-200">02 / A customer’s experience</p>
            <h2 id="story-heading" className="section-heading !text-white mt-4">
              An old basement.
              <br />A sewage backup.
              <br />
              Help that followed through.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-sky-100">
              Sharon Benson described hiring IGK to clean and disinfect a damp stone basement after
              a sewage backup.
            </p>
            <p className="mt-5 text-xs text-sky-200">
              Customer-reported experience · Basement cleanup
            </p>
          </div>
          <div className="story-detail">
            <div className="flex gap-1 text-[#ffbd70]" aria-label="5 out of 5 stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={18} fill="currentColor" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="story-quote">
              “He showed up when he said he would, explained everything that needed to be done”
            </blockquote>
            <p className="mt-5 text-sm font-semibold text-white">
              Sharon Benson <span className="font-normal text-sky-200">/ Review excerpt</span>
            </p>
            <dl className="story-outcomes">
              <div>
                <dt>The situation</dt>
                <dd>A sewage backup and mold in an older basement.</dd>
              </div>
              <div>
                <dt>Her experience</dt>
                <dd>
                  She reported that the work matched Isaac’s explanation and left the basement
                  cleaner and disinfected.
                </dd>
              </div>
            </dl>
            <a
              href={REVIEW_SOURCE}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-xs text-sky-200 underline underline-offset-4"
            >
              Read the original customer reviews <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section
        className="site-container editorial-space owner-editorial"
        aria-labelledby="owner-heading"
      >
        <div>
          <p className="eyebrow">03 / The person behind IGK</p>
          <h2 id="owner-heading" className="section-heading mt-4">
            A local owner.
            <br />
            Someone you can
            <br />
            <span className="text-accent">actually talk to.</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
            Isaac Khallouf brings over five years of restoration experience to IGK. He explains what
            he finds, discusses the work involved, and helps you make an informed decision.
          </p>
          <div className="owner-byline">
            <span className="owner-monogram" aria-hidden="true">
              IK
            </span>
            <div>
              <p className="font-semibold text-primary">Isaac Khallouf</p>
              <p className="mt-1 text-xs text-muted-foreground">Owner · Huntingdon, Pennsylvania</p>
            </div>
          </div>
          <Link to="/about" className="link-arrow mt-6">
            More about Isaac &amp; IGK <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="owner-training">
          <BadgeCheck size={32} className="text-accent" aria-hidden="true" />
          <h3 className="mt-5 text-xl font-semibold text-primary">
            Experience backed by training.
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Isaac’s professional credentials include:
          </p>
          <ul className="mt-5 divide-y divide-border">
            {BUSINESS.certifications.map((item) => (
              <li
                key={item}
                className="flex gap-3 py-3 text-sm leading-relaxed text-muted-foreground"
              >
                <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="additional-services" aria-labelledby="additional-heading">
        <div className="site-container grid gap-8 py-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="eyebrow">More ways we help</p>
            <h2 id="additional-heading" className="mt-4 text-2xl font-semibold text-primary">
              Damage takes different forms.
              <br />
              So does the work.
            </h2>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {secondaryServices.map((service) => {
              const Icon = ICONS[service.icon];
              return (
                <li key={service.slug}>
                  <Link to={service.path} className="additional-service-link">
                    <Icon size={20} aria-hidden="true" />
                    <span>{service.name}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="site-container editorial-space" aria-labelledby="process-heading">
        <div className="editorial-heading">
          <p className="eyebrow">04 / From the first conversation</p>
          <h2 id="process-heading" className="section-heading">
            Know what you’re agreeing to.
          </h2>
        </div>
        <ol className="editorial-process">
          {processSteps.map((step, index) => (
            <li key={step.title}>
              <span className="editorial-process-number">0{index + 1}</span>
              <h3 className="mt-4 text-lg font-semibold text-primary">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="coverage-editorial" aria-labelledby="areas-heading">
        <div className="site-container grid gap-8 py-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <MapPin size={24} className="text-accent" aria-hidden="true" />
            <h2 id="areas-heading" className="mt-4 text-2xl font-semibold text-primary">
              Huntingdon is home.
              <br />
              Central Pennsylvania is our community.
            </h2>
            <Link to="/service-areas" className="link-arrow mt-5">
              Check service coverage <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ul className="flex flex-wrap content-start gap-2">
            {LOCATIONS.map((area) => (
              <li key={area.slug}>
                <Link to="/$area" params={{ area: area.slug }} className="coverage-town">
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="site-container editorial-space grid gap-9 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20"
        aria-labelledby="faq-heading"
      >
        <div>
          <p className="eyebrow">Before you reach out</p>
          <h2 id="faq-heading" className="section-heading mt-4">
            A few practical answers.
          </h2>
        </div>
        <FaqList items={homeFaqs} idPrefix="home" />
      </section>
      <EstimateSection />
      <CtaBand source="home_final" title="Start with a conversation about your property." />
    </>
  );
}
