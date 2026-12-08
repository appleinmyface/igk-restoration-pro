import { createFileRoute } from "@tanstack/react-router";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () =>
    seoHead({
      title: "Terms of Use | IGK Restoration Services",
      description: "Terms for using the IGK Restoration Services website.",
      path: "/terms",
    }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-20">
      <h1 className="text-4xl font-extrabold text-primary">Terms of Use</h1>
      <div className="mt-8 space-y-5 leading-relaxed text-muted-foreground">
        <p>
          Information on this website describes IGK Restoration Services and its general services.
          It is provided for general information and does not replace an on-site assessment or a
          written estimate.
        </p>
        <p>
          Estimates are provided free of charge. Any work begins only after you review and approve
          the recommended scope.
        </p>
        <p>
          Content on this site may be updated at any time. Please call us for current availability
          and service area coverage.
        </p>
      </div>
    </section>
  );
}
