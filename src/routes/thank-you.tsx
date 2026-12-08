import { createFileRoute, Link } from "@tanstack/react-router";
import { seoHead } from "@/lib/seo";
import { BUSINESS } from "@/lib/business";
import { CallButton } from "@/components/site/call-button";
import { btnBase, btnOutline } from "@/components/site/button-styles";

export const Route = createFileRoute("/thank-you")({
  head: () =>
    seoHead({
      title: "Thank You | IGK Restoration Services",
      description: "Your estimate request was received by IGK Restoration Services.",
      path: "/thank-you",
      noindex: true,
    }),
  component: ThankYouPage,
});

function ThankYouPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 md:py-28">
      <p className="text-sm font-semibold uppercase tracking-wider text-accent">Request received</p>
      <h1 className="mt-3 text-balance text-4xl font-extrabold leading-tight text-primary sm:text-5xl">
        Thank you. Your estimate request is in.
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
        IGK will review your request and reach out to arrange next steps. If the damage is urgent,
        please call now rather than waiting for a reply.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <CallButton source="thank_you" label={`Call ${BUSINESS.phoneDisplay}`} />
        <Link to="/" className={`${btnBase} ${btnOutline}`}>
          Back to home
        </Link>
      </div>
    </section>
  );
}
