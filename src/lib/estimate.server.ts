import type { EstimateRequestInput } from "./estimate-schema";

// Server-only. Lead-capture endpoint and public tracking identifiers.
// These identifiers are not secrets; no private API keys are used or stored here.
const TRACKING_ENDPOINT = "https://backend.leadconnectorhq.com/external-tracking/events";
const TRACKING_ID = "tk_1bcca8b066e94ff4972e58636c1c6496";
const LOCATION_ID = "BMHjQ7CGtQe3MT4DLHuT";
const PROJECT_ID = "1796748716171425753";
const FORM_ID = "estimate-request";
const FORM_DISPLAY_NAME = "Estimate Request";

const FAILURE_MESSAGE =
  "We couldn't send your request. Please try again, or call (855) 770-6237 now.";

export type EstimateSubmitResult = { ok: true } | { ok: false; message: string };

/**
 * Sends an estimate request to the lead-capture endpoint and waits for its response.
 * Returns ok only when the receiving system responds with a success status.
 */
export async function sendEstimateToCrm(
  input: EstimateRequestInput,
): Promise<EstimateSubmitResult> {
  // Reject automated submissions without reporting a lead or a success event.
  if (input.website) return { ok: false, message: FAILURE_MESSAGE };
  const [firstName = "", ...restName] = input.fullName.split(/\s+/);
  const lastName = restName.join(" ");
  const isZip = /^\d{5}(-\d{4})?$/.test(input.cityOrZip);
  const locationKey = isZip ? "postal_code" : "city";

  const formData: Record<string, unknown> = {
    first_name: firstName,
    last_name: lastName,
    phone: input.phone,
    [locationKey]: input.cityOrZip,
    calendar_notes: [
      `Service needed: ${input.serviceNeeded}`,
      `Description: ${input.description}`,
      `SMS consent (marketing): ${input.marketingSmsConsent ? "yes" : "no"}`,
      `SMS consent (service): ${input.serviceSmsConsent ? "yes" : "no"}`,
    ].join("\n"),
  };

  const formLabels: Record<string, string> = {
    first_name: "First name",
    last_name: "Last name",
    phone: "Phone",
    city: "City",
    postal_code: "ZIP code",
    calendar_notes: "Service needed, description, and consent",
  };

  const event = {
    type: "external_form_submission",
    timestamp: Date.now(),
    formId: FORM_ID,
    formData,
    formLabels,
    path: input.sourcePath,
    trackingId: TRACKING_ID,
    locationId: LOCATION_ID,
    projectId: PROJECT_ID,
    sessionId: crypto.randomUUID(),
    properties: {
      deviceType: "unknown",
      source: "ai_studio",
      projectId: PROJECT_ID,
      formName: FORM_DISPLAY_NAME,
    },
  };

  const body = new FormData();
  body.append("event", JSON.stringify(event));

  let response: Response;
  try {
    response = await fetch(TRACKING_ENDPOINT, {
      method: "POST",
      headers: { version: "2021-07-28" },
      body,
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    return { ok: false, message: FAILURE_MESSAGE };
  }

  if (!response.ok) {
    return { ok: false, message: FAILURE_MESSAGE };
  }
  return { ok: true };
}
