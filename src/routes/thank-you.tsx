import { createFileRoute, Link } from "@tanstack/react-router";
import { seoHead } from "@/lib/seo";
import { BUSINESS } from "@/lib/business";
import { CallButton } from "@/components/site/call-button";
import { btnBase, btnOutline } from "@/components/site/button-styles";

export const Route = createFileRoute("/thank-you")({
  head: () =>
    seoHead({
      title: "Thank You | IGK Restoration Services",
      description: "What happens after you request an estimate from IGK Restoration Services.",
      path: "/thank-you",
      noindex: true,
    }),
  component: ThankYouPage,
});

function ThankYouPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 md:py-28">
      <p className="text-sm font-semibold uppercase tracking-wider text-accent">Free estimates</p>
      <h1 className="mt-3 text-balance text-4xl font-extrabold leading-tight text-primary sm:text-5xl">
        What happens after you send a request?
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
        Once we receive your request, we’ll reach out to arrange a visit. Your appointment isn’t
        confirmed until we agree on a time. If the damage is urgent, please call now rather than
        waiting for a reply.
      </p>
      <div
        data-primary-actions
        className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
      >
        <CallButton source="thank_you" label={`Call ${BUSINESS.phoneDisplay}`} />
        <Link to="/" className={`${btnBase} ${btnOutline}`}>
          Back to home
        </Link>
      </div>
    </section>
  );
}
