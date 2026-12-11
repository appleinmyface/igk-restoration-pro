import { ArrowUpRight, Star } from "lucide-react";

// Snapshot from IGK’s public Google Maps profile. Keep the count and date together.
// Recheck the listing before release; these are excerpts, not a live ratings feed.
const google = {
  score: "5.0",
  count: 22,
  checked: "Dec 11, 2026",
  url: "https://www.google.com/maps/place/IGK+Restoration+Services/@40.4850254,-78.008694,17z/data=!4m8!3m7!1s0x44af4142ceb2ab6b:0xd10f19df496d96bc!8m2!3d40.4850254!4d-78.008694!9m1!1b1!16s%2Fg%2F11z2swvg3b?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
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
      className="mt-3 inline-flex min-h-11 items-center gap-2.5 text-sm font-semibold text-white hover:underline underline-offset-4"
    >
      <Stars />
      <span>
        {google.score} · {google.count} Google reviews
      </span>
    </a>
  );
}

export function GoogleReviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="bg-primary text-white">
      <div className="site-container py-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="reviews-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
              What customers say about IGK
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
              <strong className="text-xl">
                {google.score}
                <span className="sr-only"> out of 5</span>
              </strong>
              <Stars />
              <span className="text-sm">
                {google.count} Google reviews · {google.checked}
              </span>
            </div>
          </div>
          <a
            href={google.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4 hover:text-sky-200"
          >
            Read reviews on Google <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <div className="mt-6 grid divide-y divide-white/20 border-t border-white/25 md:mt-9 md:grid-cols-3 md:divide-x md:divide-y-0 md:pt-8">
          {[reviews.water, reviews.mold, reviews.basement].map(({ name, job, quote }) => (
            <figure
              key={name}
              className="flex flex-col gap-4 py-6 last:pb-0 md:px-8 md:py-0 md:first:pl-0 md:last:pr-0"
            >
              <figcaption className="text-sm font-semibold text-sky-200">
                {job} <span className="sr-only">review by {name}</span>
              </figcaption>
              <blockquote className="text-lg font-medium leading-relaxed tracking-tight lg:text-xl">
                “{quote}”
              </blockquote>
              <p aria-hidden="true" className="mt-auto text-sm font-semibold">
                {name}
              </p>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Review({ type }: { type: keyof typeof reviews }) {
  const { name, job, quote } = reviews[type];
  return (
    <figure className="border-l-4 border-[#46afd4] pl-5 sm:pl-8">
      <blockquote className="text-balance text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
        “{quote}”
      </blockquote>
      <figcaption className="mt-4 text-base">
        <strong>{name}</strong> · {job}
        <a
          href={google.url}
          className="mt-2 block w-fit text-sm underline underline-offset-4 hover:no-underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Read reviews on Google
        </a>
      </figcaption>
    </figure>
  );
}
