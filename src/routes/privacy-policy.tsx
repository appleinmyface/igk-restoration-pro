import { createFileRoute } from "@tanstack/react-router";
import { seoHead } from "@/lib/seo";
import { BUSINESS } from "@/lib/business";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    seoHead({
      title: "Privacy Policy | IGK Restoration Services",
      description:
        "How IGK Restoration Services handles information submitted through its website and estimate requests.",
      path: "/privacy-policy",
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-20">
      <h1 className="text-4xl font-extrabold text-primary">Privacy Policy</h1>
      <div className="mt-8 space-y-5 leading-relaxed text-muted-foreground">
        <p>
          IGK Restoration Services collects the information you enter in our estimate request form:
          your name, phone number and the details you choose to share. We use it to respond to your
          request and to schedule an estimate.
        </p>
        <p>
          Our estimate form can receive the service page and advertising campaign identifiers from
          your visit to help us understand which ads lead to inquiries.
        </p>
        <p>
          Text message consent is optional. Marketing and service text messages are sent only if you
          check the matching box. Reply STOP to opt out or HELP for assistance.
        </p>
        <p>
          We do not sell the information you submit. Questions about your information can be sent to{" "}
          <a
            href={`mailto:${BUSINESS.email}`}
            className="font-semibold text-accent underline-offset-4 hover:underline"
          >
            {BUSINESS.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
