import { Link } from "@tanstack/react-router";
import { ArrowRight, Star } from "lucide-react";
import { trackEstimateClick } from "@/lib/tracking";
import { btnBase, btnPrimary } from "./button-styles";
import { CallButton } from "./call-button";

// Snapshot from IGK’s public Google Maps profile. Keep the count and date together.
// Recheck the listing before release; these are excerpts, not a live ratings feed.
const google = {
  score: "5.0",
  count: 22,
  checked: "Dec 11, 2026",
};

const reviews = {
  water: {
    name: "Kathryn Blake",
    job: "Water cleanup",
    quote: "They were very professional, communicating promptly",
  },
  mold: {
    name: "Sandy Newfield",
    job: "Mold remediation",
    quote: "Isaac was very knowledgeable and explained the entire mold remediation process to me.",
  },
  basement: {
    name: "Sharon Benson",
    job: "Basement cleanup",
    quote: "He showed up when he said he would, explained everything that needed to be done",
  },
};

function Stars() {
  return (
    <span aria-hidden="true" className="inline-flex gap-0.5 text-[#ffc04d]">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={16} fill="currentColor" />
      ))}
    </span>
  );
}

export function ReviewLink() {
  return (
    <a
      href="#reviews"
      aria-label={`Read IGK customer feedback on this page: ${google.score} out of 5 from ${google.count} Google reviews as of ${google.checked}`}
      className="mt-3 inline-flex min-h-11 items-center gap-2.5 text-sm font-semibold text-white hover:underline underline-offset-4"
    >
      <Stars />
      <span>
        {google.score} · {google.count} Google reviews
      </span>
    </a>
  );
}

function Attribution({ type }: { type: keyof typeof reviews }) {
  const { name, job } = reviews[type];
  return (
    <figcaption className="mt-3 text-sm leading-relaxed">
      <strong>{name}</strong>
      <span className="mx-2" aria-hidden="true">
        ·
      </span>
      {job}
    </figcaption>
  );
}

export function GoogleReviews() {
  return (
    <section
      id="reviews"
      tabIndex={-1}
      aria-labelledby="reviews-heading"
      className="border-y border-border bg-[#f2f7fa]"
    >
      <div className="site-container grid gap-7 py-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-14 lg:py-16">
        <div>
          <p className="eyebrow">Google reviews</p>
          <h2 id="reviews-heading" className="section-heading mt-3 max-w-sm text-balance">
            In our customers’ words
          </h2>
          <div className="mt-5 flex items-center gap-3 text-primary">
            <strong className="text-4xl tracking-tight">
              {google.score}
              <span className="sr-only"> out of 5</span>
            </strong>
            <span className="rounded-full bg-primary px-3 py-1">
              <Stars />
            </span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Based on {google.count} Google reviews as of {google.checked}.
          </p>
        </div>
        <div className="min-w-0">
          <figure className="rounded-2xl bg-primary p-6 text-white sm:p-8">
            <p className="text-sm font-semibold text-sky-200">After a basement sewage backup</p>
            <blockquote className="mt-3 text-balance text-2xl font-semibold leading-snug">
              “{reviews.basement.quote}”
            </blockquote>
            <Attribution type="basement" />
          </figure>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {(["water", "mold"] as const).map((type) => (
              <figure key={type} className="border-l-2 border-accent pl-4 text-primary">
                <blockquote className="text-base font-medium leading-relaxed">
                  “{reviews[type].quote}”
                </blockquote>
                <Attribution type={type} />
              </figure>
            ))}
          </div>
          <div className="mt-7 border-t border-border pt-5" data-primary-actions="reviews">
            <p className="mb-3 text-sm text-foreground">
              We’ll explain the work and the cost before you decide.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link
                to="/"
                search={true}
                hash="estimate"
                onClick={() => trackEstimateClick("home_reviews")}
                className={`${btnBase} ${btnPrimary}`}
              >
                Request a free estimate <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <CallButton
                variant="text"
                className="min-h-11 text-sm text-primary"
                source="home_reviews"
                label="Call for urgent help"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Review({ type }: { type: keyof typeof reviews }) {
  return (
    <figure className="border-l-4 border-[#46afd4] pl-4 sm:pl-5">
      <p className="mb-2 text-sm font-semibold">Google review excerpt · {reviews[type].job}</p>
      <blockquote className="text-balance text-xl font-medium leading-snug sm:text-2xl">
        “{reviews[type].quote}”
      </blockquote>
      <figcaption className="mt-3 text-sm font-semibold">{reviews[type].name}</figcaption>
    </figure>
  );
}
