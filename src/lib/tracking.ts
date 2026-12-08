// Tracking hooks. They only push events to window.dataLayer when the site owner
// has installed one (for example, a single Tag Manager container). No tags are loaded here.
// A phone click is recorded as "phone_click". It is not a completed call.

type TrackingWindow = Window & { dataLayer?: Array<Record<string, unknown>> };

function pushEvent(event: string, params: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const w = window as TrackingWindow;
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event, ...params });
  }
}

export function trackPhoneClick(source: string) {
  pushEvent("phone_click", { source });
}

export function trackFormSuccess(form: string) {
  pushEvent("form_submit_success", { form });
}
