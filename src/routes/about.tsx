import { campaignSearch, trackEstimateClick } from "@/lib/tracking";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck } from "lucide-react";
import { seoHead } from "@/lib/seo";
import { BUSINESS, ISAAC_PHOTO_URL } from "@/lib/business";
import { FieldPhoto } from "@/components/site/project-photos";
import { OwnerVideo } from "@/components/site/owner-video";
import { Review } from "@/components/site/review";
import { CallButton } from "@/components/site/call-button";
import { btnBase, btnOutline } from "@/components/site/button-styles";

export const Route = createFileRoute("/about")({
  head: () =>
    seoHead({
      title: "About Isaac Khallouf & IGK Restoration Services",
      description:
        "Meet Isaac Khallouf, owner of IGK Restoration Services in Huntingdon, PA. Over five years of restoration experience and IICRC certifications.",
      path: "/about",
      image: { url: ISAAC_PHOTO_URL },
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="bg-secondary">
        <div className="site-container grid items-center gap-10 py-12 lg:grid-cols-[1.2fr_1fr] lg:py-16">
          <div>
            <p className="eyebrow">IGK owner and operator · Huntingdon, PA</p>
            <h1 className="page-title">Meet Isaac Khallouf</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">
              Isaac has spent more than five years restoring homes and businesses. On your first
              visit, he’ll ask what happened, check the affected areas, and explain the work and
              cost before you decide.
            </p>
            <div data-primary-actions className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <CallButton source="about_cta" />
              <Link
                to="/contact"
                search={campaignSearch}
                hash="estimate"
                onClick={() => trackEstimateClick("about_hero")}
                className={`${btnBase} ${btnOutline}`}
              >
                Get a free estimate
              </Link>
            </div>
          </div>
          <OwnerVideo priority />
        </div>
      </section>
      <section className="site-container pt-12" aria-labelledby="crew-at-work">
        <h2 className="section-heading" id="crew-at-work">
          On the job with IGK
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <FieldPhoto
            photo="crew-kitchen"
            alt="IGK crew member cleaning the trim above a kitchen window"
            caption="Cleaning along the window trim in a homeowner’s kitchen."
          />
          <FieldPhoto
            photo="crew-wall"
            alt="Crew member in protective clothing working on an exposed wall beside a window"
            caption="Detail work on an exposed interior wall."
          />
        </div>
      </section>
      <section className="site-container section-space grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="section-heading">A basement cleanup after a sewage backup</h2>
          <p className="mt-5 leading-relaxed">
            Sharon Benson hired IGK to clean and disinfect an older stone basement. She said the
            work matched what Isaac had explained before he started.
          </p>
          <Link
            to="/contact"
            search={campaignSearch}
            hash="estimate"
            onClick={() => trackEstimateClick("about_review")}
            className="mt-3 inline-flex min-h-11 items-center font-semibold text-accent underline"
          >
            Request a visit for your property
          </Link>
        </div>
        <Review type="basement" />
      </section>
      <section className="bg-[#f4f9fc]">
        <div className="site-container section-space grid gap-7 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="section-heading">Isaac’s training</h2>
          <ul>
            {BUSINESS.certifications.map((c) => (
              <li className="flex items-center gap-3 border-b border-border py-4" key={c}>
                <BadgeCheck className="shrink-0 text-accent" aria-hidden="true" size={21} />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
