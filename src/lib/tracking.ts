// Queue engagement events for Tag Manager, even when the container loads later.
// Never copy contact fields, raw query strings or iframe payloads into analytics.
type TrackingWindow = Window & { dataLayer?: Array<Record<string, unknown>> };

function pushEvent(event: string, params: Record<string, string>) {
  if (typeof window === "undefined") return;
  const w = window as TrackingWindow;
  const layer = (w.dataLayer ??= []);
  if (Array.isArray(layer)) layer.push({ event, ...params });
}

export function trackPhoneClick(source: string) {
  pushEvent("phone_click", { source });
}

export function trackEstimateClick(source: string) {
  pushEvent("estimate_click", { source });
}

export function trackFormSuccess(form: string, service: string) {
  pushEvent("form_submit_success", { form, service });
}

const campaignKeys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_id",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "campaignid",
  "adgroupid",
  "adid",
  "matchtype",
  "device",
];

/** Router links carry campaign identifiers, never the full landing-page query. */
export function campaignSearch(previous: Record<string, unknown>): Record<string, string> {
  const entries: [string, string][] = [];
  for (const key of campaignKeys) {
    const value = previous[key];
    if (typeof value !== "string" && typeof value !== "number") continue;
    const text = String(value);
    if (text && text.length <= 512) entries.push([key, text]);
  }
  return Object.fromEntries(entries);
}

function campaignParams(search: string) {
  const incoming = new URLSearchParams(search);
  const filtered = new URLSearchParams();
  for (const key of campaignKeys) {
    const value = incoming.get(key);
    if (value && value.length <= 512) filtered.set(key, value);
  }
  return filtered;
}

/** Only forward known campaign keys to the fixed legacy destination. */
export function campaignSuffix(search: string) {
  const query = campaignParams(search).toString();
  return query ? `?${query}` : "";
}

export function formDestination(base: string, search: string, service?: string) {
  const url = new URL(base);
  for (const [key, value] of campaignParams(search)) url.searchParams.set(key, value);
  if (service) url.searchParams.set("landing_service", service);
  return url.href;
}

// Fail closed: resizing, field changes, generic messages and thank-you views are not submissions.
export function watchForm(frame: HTMLIFrameElement, service: string) {
  const origin = new URL(frame.src).origin;
  const form = frame.dataset["formId"];
  function receive(event: MessageEvent) {
    if (
      !form ||
      event.origin !== origin ||
      !frame.contentWindow ||
      event.source !== frame.contentWindow
    )
      return;
    const data = event.data;
    if (!Array.isArray(data) || data[0] !== "ghl-form-submit") return;
    window.removeEventListener("message", receive);
    trackFormSuccess(form, service);
  }
  window.addEventListener("message", receive);
  return () => window.removeEventListener("message", receive);
}
