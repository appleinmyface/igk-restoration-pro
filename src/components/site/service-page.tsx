import { campaignSearch } from "@/lib/tracking";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ClipboardCheck,
  House,
  MapPin,
  Phone,
  Search,
} from "lucide-react";
import { ProjectComparison, FieldPhoto } from "./project-photos";
import type { Service } from "@/lib/services";
import { BUSINESS, ISAAC_PHOTO_URL, SITE_URL } from "@/lib/business";
import { CallButton } from "./call-button";
import { FaqList } from "./faq-list";
import { ICONS } from "./service-icons";
import { EstimateForm } from "./estimate-form";
import { ServiceRating } from "./review";
import { ServiceActions } from "./service-actions";

type Props = { service: Service };

function RequestPanel({ service }: Props) {
  return (
    <div
      id="estimate"
      tabIndex={-1}
      className="min-w-0 self-start overflow-hidden rounded-2xl border border-border bg-white shadow-[0_16px_48px_-24px_#071e3c55]"
    >
      {service.intent === "private" && (
        <p className="bg-secondary p-5 font-medium text-primary">
          In “How can we help?”, just enter your town and preferred callback time. Please leave out
          incident details.
        </p>
      )}
      <EstimateForm service={service.slug} deferred={service.intent !== "estimate"} />
    </div>
  );
}

function Opening({ service }: Props) {
  const earlyForm = service.intent === "estimate";
  const discreet = service.intent === "private";
  const Icon = ICONS[service.icon];
  return (
    <section
      className={`landing-intro ${earlyForm ? "landing-intro--estimate" : ""} ${discreet ? "landing-intro--private" : ""}`}
      aria-labelledby="service-title"
    >
      <div className="landing-scene" aria-hidden="true">
        <img
          src={service.heroImage.replace(SITE_URL, "")}
          alt=""
          srcSet={
            service.slug === "water-damage-restoration"
              ? "/projects/basement-drying-480.webp 480w, /projects/basement-drying-1440.webp 1440w"
              : undefined
          }
          sizes={service.slug === "water-damage-restoration" ? "100vw" : undefined}
          width={service.slug === "water-damage-restoration" ? 1440 : 1025}
          height={service.slug === "water-damage-restoration" ? 1080 : 625}
          fetchPriority="high"
        />
      </div>
      <div className="landing-grid">
        <div className="landing-copy">
          <p className="flex items-center gap-2 text-sm font-semibold text-sky-100">
            <MapPin size={17} aria-hidden="true" /> Huntingdon, PA · Central Pennsylvania
          </p>
          <h1 id="service-title">{service.h1}</h1>
          <p className="max-w-[32rem] text-base leading-relaxed text-slate-100 sm:text-lg">
            {service.intro}
          </p>
          {service.path === "/fire-damage-restoration" && (
            <p className="mt-3 font-semibold">
              If there’s an active fire or immediate danger, call 911 first.
            </p>
          )}
          <div className="mt-6">
            <ServiceActions service={service} placement="hero" />
          </div>
          <ServiceRating type={service.review} />
          {service.slug === "water-damage-restoration" && (
            <p className="mt-3 text-sm text-sky-100">
              IGK project photo: air movers around a basement with exposed wall framing.
            </p>
          )}
          {earlyForm && (
            <p className="mt-4 text-sm leading-relaxed text-sky-100">
              Include your town and where you noticed the problem. We’ll contact you to arrange a
              visit.
            </p>
          )}
        </div>
        {earlyForm && <RequestPanel service={service} />}
        <div className="landing-trust">
          <ul
            className="grid grid-cols-1 gap-4 text-sm font-semibold text-primary min-[480px]:grid-cols-3 sm:text-base"
            aria-label="About IGK"
          >
            <li>
              <House />
              Locally owned
            </li>
            <li>
              <BadgeCheck />
              {service.review === "mold" ? "Free estimates" : "IICRC-certified owner"}
            </li>
            <li>
              <ClipboardCheck />
              {service.review === "mold" ? "Homes & businesses" : "Free estimates"}
            </li>
          </ul>
          {earlyForm && (
            <div className="mt-8 hidden border-t pt-7 lg:block">
              <p className="flex items-center gap-2 font-bold text-primary">
                <Icon size={20} aria-hidden="true" /> {service.eyebrow}
              </p>
              <p className="mt-3 max-w-lg leading-relaxed">{service.overview}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Expertise({ service }: Props) {
  const discreet = service.intent === "private";
  return (
    <section className="bg-muted">
      <div className="site-container section-space grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="section-heading text-balance">{service.overviewTitle}</h2>
          <p
            className={`mt-4 max-w-xl leading-relaxed ${service.intent === "estimate" ? "lg:hidden" : ""}`}
          >
            {service.overview}
          </p>
          {!discreet && (
            <ul className="mt-6 grid gap-x-5 gap-y-3 sm:grid-cols-2">
              {service.situations.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[0.95rem] leading-relaxed">
                  <Check size={18} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
        <aside
          aria-label="Meet your restoration professional"
          className="min-w-0 rounded-2xl bg-primary p-6 text-white sm:p-9"
        >
          <div>
            <div className="flex items-center gap-4 sm:gap-5">
              <img
                src={ISAAC_PHOTO_URL}
                alt="Isaac Khallouf"
                className="h-24 w-20 shrink-0 rounded-lg object-cover object-top sm:h-32 sm:w-28"
                width={112}
                height={128}
                loading="lazy"
              />
              <div>
                <p className="text-sm font-medium text-sky-200">Owner &amp; operator</p>
                <h3 className="mt-1 text-xl font-bold sm:text-2xl">{BUSINESS.owner}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/90">{service.training}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-100">
              Isaac explains what he finds and what the work would cost before you approve it.
            </p>
            <div className="mt-4">
              <ServiceActions service={service} placement="reviews" />
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

const stepIcons = [Phone, Search, ClipboardCheck];
function Process({ service }: Props) {
  return (
    <section id="process" className="site-container section-space">
      <h2 className="section-heading">
        {service.intent === "private"
          ? "At your own pace"
          : "From first contact to a free estimate"}
      </h2>
      <ol className="landing-steps mt-8 grid gap-6 md:grid-cols-3 md:gap-10">
        {service.process.map(({ title, body }, i) => {
          const Icon = stepIcons[i] ?? ClipboardCheck;
          return (
            <li
              key={title}
              className="relative grid grid-cols-[auto_1fr] items-start gap-4 md:block"
            >
              <span className="grid size-12 place-items-center rounded-full bg-secondary text-primary">
                <Icon size={22} aria-hidden="true" />
              </span>
              <div className="md:mt-5">
                <h3 className="text-xl font-bold tracking-tight text-primary">{title}</h3>
                <p className="mt-2 leading-relaxed">{body}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Costs({ service }: Props) {
  const earlyForm = service.intent === "estimate";
  const discreet = service.intent === "private";
  return (
    <section className="bg-secondary">
      <div className="site-container grid items-start gap-8 py-12 lg:grid-cols-[1fr_1.12fr] lg:gap-16 lg:py-16">
        <div className={earlyForm ? "" : "lg:sticky lg:top-32"}>
          <p className="eyebrow">{service.eyebrow}</p>
          <h2 className="section-heading mt-3">
            {discreet ? "Discuss costs privately" : "What affects the cost?"}
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed">{service.cost}</p>
          <p className="mt-4 max-w-xl leading-relaxed">
            {discreet
              ? "You can ask about access, timing and costs by phone before deciding whether to arrange a visit."
              : "Your estimate explains the work IGK recommends. If you’re filing a claim, ask your insurer what your policy covers and what photos or paperwork they need."}
          </p>
          {!earlyForm && (
            <>
              <p className="mt-6 font-semibold text-primary">
                {discreet
                  ? "Prefer to talk directly?"
                  : "Need help now? Call rather than waiting for a form reply."}
              </p>
              <CallButton source={`${service.slug}_estimate`} className="mt-3" />
              <p className="mt-5 max-w-md leading-relaxed">
                {discreet
                  ? "We’ll contact you to discuss your request."
                  : "For a free estimate, send your town and a short description. We’ll contact you to arrange a visit."}
              </p>
            </>
          )}
        </div>
        {earlyForm ? (
          <div id="questions">
            <FaqList items={service.faqs} idPrefix={service.slug} />
          </div>
        ) : (
          <RequestPanel service={service} />
        )}
      </div>
    </section>
  );
}

export function ServicePage({ service }: Props) {
  const earlyForm = service.intent === "estimate";
  return (
    <article data-service={service.slug}>
      <Opening service={service} />
      {service.slug === "mold-remediation" && <ProjectComparison project="ceiling" />}
      <Expertise service={service} />
      <Process service={service} />
      {service.slug === "mold-remediation" && <ProjectComparison project="shower" />}
      {service.slug === "water-damage-restoration" && (
        <section className="project-band">
          <div className="site-container project-layout">
            <div>
              <p className="eyebrow">Structural drying</p>
              <h2 className="section-heading mt-3">Drying beneath the floor</h2>
              <p className="mt-4 max-w-md leading-relaxed">
                Water can reach spaces you can’t see from inside the room. IGK checks those areas
                when planning the drying work.
              </p>
            </div>
            <FieldPhoto
              photo="crawlspace-drying"
              alt="Blue air movers around wooden supports in a low crawlspace"
              caption="Air movers set up in a crawlspace during an IGK job."
            />
          </div>
        </section>
      )}
      <Costs service={service} />
      <section
        id="coverage"
        className={`site-container grid items-start gap-7 py-12 lg:gap-16 lg:py-16 ${earlyForm ? "md:grid-cols-2 md:items-center" : "lg:grid-cols-[1fr_1.12fr]"}`}
      >
        <div>
          <h2 className="section-heading">
            {service.review
              ? "Service area and availability"
              : earlyForm
                ? "Do we serve your town?"
                : "Common questions"}
          </h2>
          <p className="mt-4 max-w-lg leading-relaxed">{service.areaNote}</p>
          <Link
            to="/service-areas"
            search={campaignSearch}
            className="mt-4 inline-flex min-h-11 items-center gap-2 font-bold text-accent hover:underline"
          >
            See all service areas <ArrowRight size={17} />
          </Link>
          {service.review && (
            <p>
              <Link
                to="/$area"
                params={{ area: "huntingdon" }}
                search={campaignSearch}
                className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4"
              >
                Arranging a visit in Huntingdon
              </Link>
            </p>
          )}
        </div>
        {earlyForm ? (
          <img
            src="/huntingdon.svg"
            alt=""
            loading="lazy"
            width={360}
            height={200}
            className="hidden max-h-44 justify-self-center md:block"
          />
        ) : (
          <div id="questions">
            <FaqList items={service.faqs} idPrefix={service.slug} />
          </div>
        )}
      </section>
      <section className="bg-primary text-white">
        <div className="site-container flex flex-col gap-6 py-10 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-balance text-2xl font-bold sm:text-3xl">
            {earlyForm
              ? "Request your free estimate"
              : service.intent === "private"
                ? "Reach out when you’re ready"
                : "Need help with cleanup?"}
          </h2>
          <ServiceActions service={service} placement="closing" />
        </div>
      </section>
    </article>
  );
}
