import { useId, useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { LoaderCircle } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { SERVICES } from "@/lib/services";
import { estimateRequestSchema } from "@/lib/estimate-schema";
import { submitEstimateRequest } from "@/lib/estimate.functions";
import { trackFormSuccess } from "@/lib/tracking";
import { btnBase, btnPrimary } from "./button-styles";

const fieldClass =
  "mt-1.5 w-full rounded-lg border border-input bg-secondary/35 px-3.5 py-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:opacity-60";
const labelClass = "block text-xs font-semibold text-primary";
const consentClass = "flex gap-3 text-[11px] leading-relaxed text-muted-foreground";

const MARKETING_CONSENT = `I consent to receive marketing text messages from ${BUSINESS.consentEntity} regarding special offers and discounts. Frequency may vary. Message & data rates may apply. Text HELP for assistance, reply STOP to opt out.`;
const SERVICE_CONSENT = `I consent to receive non-marketing text messages from ${BUSINESS.consentEntity} regarding appointment confirmations and reminders, customer support updates, and service-related follow-ups. Message & data rates may apply. Text HELP for assistance, reply STOP to opt out.`;

type FormStatus = "idle" | "submitting" | "error";

export function EstimateForm({ defaultService }: { defaultService?: string }) {
  const id = useId();
  const navigate = useNavigate();
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const submitting = status === "submitting";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      fullName: String(data.get("fullName") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      serviceNeeded: String(data.get("serviceNeeded") ?? "").trim(),
      cityOrZip: String(data.get("cityOrZip") ?? "").trim(),
      description: String(data.get("description") ?? "").trim(),
      marketingSmsConsent: data.get("marketingSmsConsent") === "on",
      serviceSmsConsent: data.get("serviceSmsConsent") === "on",
      website: String(data.get("website") ?? ""),
      sourcePath: window.location.pathname,
    };

    const parsed = estimateRequestSchema.safeParse(payload);
    if (!parsed.success) {
      setStatus("error");
      setErrorMessage(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
      return;
    }
    setStatus("submitting");
    setErrorMessage("");
    try {
      const result = await submitEstimateRequest({ data: parsed.data });
      if (!result.ok) {
        setStatus("error");
        setErrorMessage(result.message);
        return;
      }
      // Success is shown only after the receiving system has confirmed the request.
      trackFormSuccess("estimate_request");
      form.reset();
      setStatus("idle");
      await navigate({ to: "/thank-you" });
    } catch {
      setStatus("error");
      setErrorMessage(
        `We couldn't send your request. Please try again, or call ${BUSINESS.phoneDisplay} now.`,
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5" aria-describedby={`${id}-status`}>
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Leave this field empty</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="text-sm text-muted-foreground">
        <span className="text-accent" aria-hidden="true">
          *
        </span>{" "}
        Required
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={labelClass}>
            Full name{" "}
            <span className="text-accent" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id={`${id}-name`}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            maxLength={120}
            disabled={submitting}
            placeholder="Your name"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={labelClass}>
            Phone{" "}
            <span className="text-accent" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            maxLength={30}
            disabled={submitting}
            placeholder="(555) 555-5555"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-service`} className={labelClass}>
            Service needed{" "}
            <span className="text-accent" aria-hidden="true">
              *
            </span>
          </label>
          <select
            id={`${id}-service`}
            name="serviceNeeded"
            required
            disabled={submitting}
            defaultValue={defaultService ?? ""}
            className={fieldClass}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {SERVICES.map((service) => (
              <option key={service.slug} value={service.name}>
                {service.name}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-location`} className={labelClass}>
            City or ZIP code{" "}
            <span className="text-accent" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id={`${id}-location`}
            name="cityOrZip"
            type="text"
            required
            maxLength={80}
            disabled={submitting}
            placeholder="Huntingdon or 16652"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-description`} className={labelClass}>
          Brief description{" "}
          <span className="text-accent" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id={`${id}-description`}
          name="description"
          required
          rows={4}
          maxLength={1000}
          disabled={submitting}
          placeholder="What happened, where in the property, and whether water is still present."
          className={fieldClass}
        />
      </div>

      <fieldset className="grid gap-3">
        <legend className="sr-only">Text message preferences (optional)</legend>
        <label className={consentClass}>
          <input
            name="marketingSmsConsent"
            type="checkbox"
            disabled={submitting}
            className="mt-1 size-4 shrink-0 accent-primary"
          />
          <span>{MARKETING_CONSENT}</span>
        </label>
        <label className={consentClass}>
          <input
            name="serviceSmsConsent"
            type="checkbox"
            disabled={submitting}
            className="mt-1 size-4 shrink-0 accent-primary"
          />
          <span>{SERVICE_CONSENT}</span>
        </label>
      </fieldset>

      <p className="text-sm text-muted-foreground">
        By submitting, you agree to our{" "}
        <a
          href="/privacy-policy"
          className="font-semibold text-accent underline-offset-4 hover:underline"
        >
          Privacy Policy
        </a>{" "}
        and{" "}
        <a href="/terms" className="font-semibold text-accent underline-offset-4 hover:underline">
          Terms
        </a>
        .
      </p>

      <div>
        <button
          type="submit"
          disabled={submitting}
          className={`${btnBase} ${btnPrimary} w-full sm:w-auto`}
        >
          {submitting ? (
            <>
              <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
              Sending your request…
            </>
          ) : (
            "Request My Free Estimate"
          )}
        </button>
      </div>

      <div id={`${id}-status`} role="status" aria-live="polite" className="min-h-6 text-sm">
        {status === "error" && (
          <p role="alert" className="font-semibold text-destructive">
            {errorMessage}
          </p>
        )}
      </div>
    </form>
  );
}
