import { campaignSearch, trackEstimateClick } from "@/lib/tracking";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Clock, ClipboardCheck, Building2 } from "lucide-react";
import { seoHead } from "@/lib/seo";
import { localBusinessSchema } from "@/lib/schema";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/business";
import { CallButton } from "@/components/site/call-button";
import { EstimateSection } from "@/components/site/estimate-section";
import { FaqList } from "@/components/site/faq-list";
import { ServiceChoices } from "@/components/site/service-choices";
import { Coverage } from "@/components/site/coverage";
import { GoogleReviews, ReviewLink } from "@/components/site/review";
import { btnBase, btnOutlineOnDark } from "@/components/site/button-styles";

import { ProjectComparison } from "@/components/site/project-photos";
import { OwnerVideo } from "@/components/site/owner-video";

const HERO_IMAGE = "/projects/basement-wide-1600.webp";
export const Route = createFileRoute("/")({
  head: () =>
    seoHead({
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      path: "/",
      image: { url: SITE_URL + HERO_IMAGE },
      schemas: [localBusinessSchema()],
    }),
  component: HomePage,
});

const questions = [
  {
    question: "What should I tell you?",
    answer:
      "Start with your town, what you noticed, and when it started. If water is still coming in, tell us when you call. You don’t need to know the cause.",
  },
  {
    question: "Is the estimate free?",
    answer:
      "Yes. We’ll explain what we found, what we recommend, and the cost before you decide whether to go ahead.",
  },
  {
    question: "When is my visit confirmed?",
    answer:
      "Sending a request doesn’t book a visit. We’ll contact you to agree on a date and time. For urgent damage, call us any time.",
  },
];
function HomePage() {
  return (
    <>
      <section className="response-hero" aria-labelledby="home-heading">
        <div className="site-container response-layout">
          <p className="response-location">
            <MapPin size={17} aria-hidden="true" />
            Huntingdon, PA · Central Pennsylvania
          </p>
          <h1 id="home-heading">Water damage and mold restoration in Central Pennsylvania.</h1>
          <p className="response-deck">
            Isaac Khallouf owns and operates IGK in Huntingdon. We remove water, dry homes and clean
            up mold. You’ll get a free estimate before you decide on the work.
          </p>
          <div data-primary-actions className="response-actions">
            <CallButton source="home_hero" label="Call IGK" />
            <Link
              to="/"
              search={campaignSearch}
              hash="estimate"
              onClick={() => trackEstimateClick("home_hero")}
              className={`${btnBase} ${btnOutlineOnDark}`}
            >
              Request a free estimate <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <ReviewLink />
          <p className="response-note">
            <span aria-hidden="true" />
            24/7 emergency calls
          </p>
        </div>
        <div className="response-photo">
          <img
            src={HERO_IMAGE}
            srcSet={`/projects/basement-wide-480.webp 480w, ${HERO_IMAGE} 1600w`}
            sizes="100vw"
            alt="Air movers and drying equipment in a basement with exposed wall framing"
            width={1600}
            height={1200}
            fetchPriority="high"
          />
        </div>
      </section>
      <ul className="proof-strip" aria-label="Service details">
        <li>
          <Clock />
          24/7 emergency calls
        </li>
        <li>
          <ClipboardCheck />
          Free estimates
        </li>
        <li>
          <Building2 />
          Homes and businesses
        </li>
      </ul>
      <ServiceChoices />
      <ProjectComparison project="ceiling" home />
      <GoogleReviews />
      <section
        aria-labelledby="meet-owner"
        className="site-container section-space grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
      >
        <div>
          <p className="eyebrow">Owner and operator · Huntingdon, PA</p>
          <h2 id="meet-owner" className="section-heading">
            Meet Isaac Khallouf
          </h2>
          <p className="mt-4 max-w-lg leading-relaxed">
            Before you invite someone into your home, it helps to know who’s coming. Here’s Isaac,
            in his own words.
          </p>
          <Link
            to="/"
            search={campaignSearch}
            hash="estimate"
            onClick={() => trackEstimateClick("home_owner")}
            className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-primary hover:underline"
          >
            Request a free estimate <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <OwnerVideo />
      </section>
      <section className="border-t border-border">
        <div className="site-container grid gap-3 py-10 lg:grid-cols-2 lg:gap-16">
          <h2 className="mb-4 text-2xl font-bold text-primary sm:text-3xl">What happens next?</h2>
          <FaqList items={questions} idPrefix="home" />
        </div>
      </section>
      <Coverage />
      <EstimateSection />
    </>
  );
}
