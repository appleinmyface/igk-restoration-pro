import { test } from "node:test";
import assert from "node:assert/strict";
import { estimateRequestSchema } from "../src/lib/estimate-schema.ts";
import { sendEstimateToCrm } from "../src/lib/estimate.server.ts";

import { watchForm } from "../src/lib/tracking.ts";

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
  assert.equal(window.dataLayer, undefined);
  send(signal);
  send(signal);
  assert.deepEqual(window.dataLayer, [
    { event: "form_submit_success", form: "abc", service: "mold-remediation" },
  ]);
});
