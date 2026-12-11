import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Clock, ClipboardCheck, Building2 } from "lucide-react";
import { seoHead } from "@/lib/seo";
import { localBusinessSchema } from "@/lib/schema";
import { ISAAC_PHOTO_URL, SITE_URL } from "@/lib/business";
import { CallButton } from "@/components/site/call-button";
import { EstimateSection } from "@/components/site/estimate-section";
import { FaqList } from "@/components/site/faq-list";
import { ServiceChoices } from "@/components/site/service-choices";
import { Coverage } from "@/components/site/coverage";
import { Review } from "@/components/site/review";
import { btnBase, btnOutlineOnDark } from "@/components/site/button-styles";

const HERO_IMAGE = "/moisture-inspection.webp";
export const Route = createFileRoute("/")({
  head: () =>
    seoHead({
      title: "Water Damage & Mold Restoration in Huntingdon, PA | IGK",
      description:
        "Local water damage and mold restoration in Huntingdon, PA. Call (855) 770-6237 for 24/7 emergency help or request a free estimate.",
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
          <h1 id="home-heading">
            Water damage
            <br />
            or mold?
          </h1>
          <p className="response-deck">
            We remove water, dry your property, and clean up mold. Isaac will explain the work and
            give you a free estimate before you decide.
          </p>
          <div data-primary-actions className="response-actions">
            <CallButton source="home_hero" />
            <Link to="/" search={true} hash="estimate" className={`${btnBase} ${btnOutlineOnDark}`}>
              Get a free estimate <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <p className="response-note">
            <span aria-hidden="true" />
            24/7 emergency calls
          </p>
        </div>
        <div className="response-photo">
          <img
            src={HERO_IMAGE}
            alt="A technician checking a stained wall with a moisture meter"
            width={1025}
            height={625}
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
      <section id="reviews" className="bg-primary text-white">
        <div className="site-container grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <img
              src={ISAAC_PHOTO_URL}
              alt="Isaac Khallouf"
              className="aspect-[4/5] w-32 rounded-xl object-cover object-top sm:w-44"
              loading="lazy"
              width={176}
              height={220}
            />
            <div>
              <p className="text-sm font-semibold text-sky-200">Owner and operator</p>
              <h2 className="mt-1 text-3xl font-bold">Isaac Khallouf</h2>
              <p className="mt-3 leading-relaxed text-white/90">
                Isaac is your point of contact. He’ll show you where the damage extends and explain
                what can be saved.
              </p>
              <Link
                to="/about"
                className="mt-5 inline-flex items-center gap-2 font-bold hover:underline"
              >
                Meet Isaac <ArrowRight size={17} />
              </Link>
            </div>
          </div>
          <Review type="basement" />
        </div>
      </section>
      <section className="site-container section-space grid gap-8 md:grid-cols-[1fr_1.45fr]">
        <h2 className="section-heading">What happens next?</h2>
        <FaqList items={questions} idPrefix="home" />
      </section>
      <Coverage />
      <EstimateSection />
    </>
  );
}
