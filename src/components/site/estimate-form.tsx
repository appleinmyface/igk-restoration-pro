import { useEffect, useRef } from "react";
import { useLocation } from "@tanstack/react-router";
import { formDestination, watchForm } from "@/lib/tracking";

const FORM_URL = "https://link.marketingpioneers.com/widget/form/Qz2uo54Os6ieFxPWa930";
const EMBED_SCRIPT = "https://link.marketingpioneers.com/js/form_embed.js";
const FRAME_ID = "inline-Qz2uo54Os6ieFxPWa930";

/** The native GHL form owns fields, consent, validation, submission, and confirmation. */
export function EstimateForm({
  service,
  deferred = false,
}: {
  service?: string;
  deferred?: boolean;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const search = useLocation({ select: (location) => location.searchStr });
  const destination = formDestination(FORM_URL, search, service);
  useEffect(() => {
    return frame.current ? watchForm(frame.current, service ?? "general") : undefined;
  }, [destination, service]);
  useEffect(() => {
    // Keep one vendor script across client-side page changes. Its iframe message
    // handling remains available as the same form is mounted on other routes.
    if (document.querySelector(`script[src="${EMBED_SCRIPT}"]`)) return;
    const script = document.createElement("script");
    script.src = EMBED_SCRIPT;
    script.async = true;
    // A failed vendor load must not prevent a fresh attempt on the next route.
    script.addEventListener("error", () => script.remove(), { once: true });
    document.body.appendChild(script);
  }, []);

  return (
    <div className="min-w-0">
      <iframe
        ref={frame}
        loading={deferred ? "lazy" : "eager"}
        src={destination}
        style={{
          width: "100%",
          height: "889px",
          border: "none",
          borderRadius: "10px",
          display: "block",
        }}
        id={FRAME_ID}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="Website Form"
        data-height="889"
        data-layout-iframe-id={FRAME_ID}
        data-form-id="Qz2uo54Os6ieFxPWa930"
        data-cookie-consent="true"
        data-cookie-consent-provider="auto"
        title="Website Form"
      />
      <p className="p-4 text-sm leading-relaxed text-muted-foreground">
        Trouble viewing the form?{" "}
        <a
          href={destination}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-accent underline underline-offset-4"
        >
          Open the estimate form in a new tab
        </a>
        .
      </p>
    </div>
  );
}
