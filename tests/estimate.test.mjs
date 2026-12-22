import { test } from "node:test";
import assert from "node:assert/strict";
import { estimateRequestSchema } from "../src/lib/estimate-schema.ts";
import { sendEstimateToCrm } from "../src/lib/estimate.server.ts";

import {
  campaignSearch,
  campaignSuffix,
  formDestination,
  trackEstimateClick,
  trackPhoneClick,
  watchForm,
} from "../src/lib/tracking.ts";

const valid = {
  fullName: "Test Customer",
  phone: "(855) 770-6237",
  serviceNeeded: "Mold Remediation",
  cityOrZip: "16652",
  description: "Test request only",
  marketingSmsConsent: false,
  serviceSmsConsent: true,
  website: "",
  sourcePath: "/altoona",
};

test("form validation rejects unusable phone numbers and accepts formatted US numbers", () => {
  assert.equal(estimateRequestSchema.safeParse(valid).success, true);
  for (const phone of ["-------", "1234567", "0000000000"]) {
    assert.equal(estimateRequestSchema.safeParse({ ...valid, phone }).success, false);
  }
  assert.equal(estimateRequestSchema.safeParse({ ...valid, description: "x" }).success, false);
  assert.equal(
    estimateRequestSchema.safeParse({ ...valid, sourcePath: "//external.example" }).success,
    false,
  );
});

test("CRM submission preserves service, consent, ZIP and originating page without sending a live lead", async (t) => {
  let event;
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(options.method, "POST");
    assert.ok(options.signal instanceof AbortSignal);
    event = JSON.parse(options.body.get("event"));
    return new Response("", { status: 202 });
  });
  assert.deepEqual(await sendEstimateToCrm(valid), { ok: true });
  assert.equal(event.path, "/altoona");
  assert.equal(event.formData.postal_code, "16652");
  assert.equal(event.formData.first_name, "Test");
  assert.match(event.formData.calendar_notes, /Service needed: Mold Remediation/);
  assert.match(event.formData.calendar_notes, /marketing\): no/);
  assert.match(event.formData.calendar_notes, /service\): yes/);
});

test("upstream errors and timeouts do not report a successful lead", async (t) => {
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async () => new Response("", { status: 500 }),
  );
  assert.equal((await sendEstimateToCrm(valid)).ok, false);
  fetchMock.mock.mockImplementation(async () => {
    throw new DOMException("Timed out", "TimeoutError");
  });
  assert.equal((await sendEstimateToCrm(valid)).ok, false);
});

test("honeypot submission never reaches the CRM", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("must not send");
  });
  assert.equal((await sendEstimateToCrm({ ...valid, website: "spam" })).ok, false);
  assert.equal(fetchMock.mock.callCount(), 0);
});

test("only a submission signal from the embedded frame is counted, once and without fields", (t) => {
  globalThis.window = new EventTarget();
  const origin = "https://link.marketingpioneers.com";
  const frame = { src: origin + "/widget/form/abc", dataset: { formId: "abc" }, contentWindow: {} };
  const stop = watchForm(frame, "mold-remediation");
  t.after(() => {
    stop();
    delete globalThis.window;
  });
  const signal = ["ghl-form-submit", { notes: "private" }];
  const send = (data, overrides = {}) =>
    window.dispatchEvent(
      Object.assign(new Event("message"), {
        origin,
        source: frame.contentWindow,
        data,
        ...overrides,
      }),
    );
  send(signal, { origin: "https://example.org" });
  send(signal, { source: {} });
  send(["resize", 888]);
  send("thank-you");
  send({ event: "form_submit_success" });
  assert.equal(window.dataLayer, undefined);
  send(signal);
  send(signal);
  assert.deepEqual(window.dataLayer, [
    { event: "form_submit_success", form: "abc", service: "mold-remediation" },
  ]);
});

test("paid, profile and untagged visits keep only supported attribution on navigation and on the native form", () => {
  const base = "https://link.marketingpioneers.com/widget/form/Qz2uo54Os6ieFxPWa930";
  for (const [input, allowed] of [
    [
      "?utm_source=google&utm_medium=cpc&gclid=a%2Bb&email=private@example.org",
      { utm_source: "google", utm_medium: "cpc", gclid: "a+b" },
    ],
    [
      "?utm_source=google&utm_medium=organic&utm_campaign=gbp",
      { utm_source: "google", utm_medium: "organic", utm_campaign: "gbp" },
    ],
    ["?name=private&notes=private&landing_service=untrusted", {}],
    ["", {}],
    ["?utm_content=" + "x".repeat(513) + "&adid=0", { adid: "0" }],
  ]) {
    assert.deepEqual(campaignSearch(Object.fromEntries(new URLSearchParams(input))), allowed);
    assert.deepEqual(Object.fromEntries(new URLSearchParams(campaignSuffix(input))), allowed);
    const form = new URL(formDestination(base, input, "mold-remediation"));
    assert.equal(form.origin + form.pathname, base);
    assert.deepEqual(Object.fromEntries(form.searchParams), {
      ...allowed,
      landing_service: "mold-remediation",
    });
  }
  assert.deepEqual(campaignSearch({ campaignid: 123, adid: 0, utm_content: { name: "private" } }), {
    campaignid: "123",
    adid: "0",
  });
  assert.equal(formDestination(base, ""), base);
});

test("clicks are engagement only; a detached form cannot report a lead", (t) => {
  globalThis.window = new EventTarget();
  t.after(() => {
    delete globalThis.window;
  });
  trackPhoneClick("water_hero");
  trackEstimateClick("mold_hero");
  const origin = "https://link.marketingpioneers.com";
  const frame = {
    src: origin + "/widget/form/test",
    dataset: { formId: "test" },
    contentWindow: {},
  };
  const stop = watchForm(frame, "general");
  stop();
  window.dispatchEvent(
    Object.assign(new Event("message"), {
      origin,
      source: frame.contentWindow,
      data: ["ghl-form-submit", { phone: "private" }],
    }),
  );
  assert.deepEqual(window.dataLayer, [
    { event: "phone_click", source: "water_hero" },
    { event: "estimate_click", source: "mold_hero" },
  ]);
});
