// Run after npm run build. These checks exercise the built SSR handler without a live server.
import { test } from "node:test";
import assert from "node:assert/strict";
import server from "../dist/server/server.js";

const towns = [
  "/huntingdon",
  "/hollidaysburg",
  "/tyrone",
  "/state-college",
  "/bellefonte",
  "/philipsburg",
  "/johnstown",
  "/ebensburg",
  "/portage",
  "/lewistown",
  "/burnham",
  "/altoona",
  "/mount-union",
  "/orbisonia",
];

const pages = [
  "/",
  "/water-damage-restoration",
  "/mold-remediation",
  "/fire-damage-restoration",
  "/smoke-restoration",
  "/odor-control",
  "/crime-scene-restoration",
  "/about",
  "/service-areas",
  "/contact",
  "/thank-you",
  "/privacy-policy",
  "/terms",
  ...towns,
];

test("all site pages render one heading and a working phone link", async () => {
  for (const path of pages) {
    const response = await server.fetch(new Request(`https://igkrestoration.com${path}`));
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.equal([...html.matchAll(/<h1[ >]/g)].length, 1, path);
    assert.match(html, /href="tel:\+18557706237"/);
    assert.doesNotMatch(html, /304 Mifflin/);
  }
});

test("legacy links redirect permanently and unknown towns stay 404", async () => {
  for (const [from, to] of Object.entries({
    "/home": "/",
    "/contact-us": "/contact",
    "/holidaysburg": "/hollidaysburg",
    "/smoke-remediation": "/mold-remediation",
    "/terms-and-conditions": "/terms",
  })) {
    const response = await server.fetch(new Request(`https://igkrestoration.com${from}`));
    assert.equal(response.status, 301, from);
    assert.equal(response.headers.get("location"), to);
  }
  const response = await server.fetch(new Request("https://igkrestoration.com/not-a-real-town"));
  assert.equal(response.status, 404);
});

test("estimate pages use the supplied native GHL form", async () => {
  for (const path of [
    "/",
    "/contact",
    "/water-damage-restoration",
    "/mold-remediation",
    ...towns,
  ]) {
    const response = await server.fetch(new Request(`https://igkrestoration.com${path}`));
    const html = await response.text();
    assert.equal((html.match(/ id="estimate"/g) ?? []).length, 1, path);
    if (path !== "/contact") assert.ok(html.includes(`href="${path}#estimate"`), path);
    assert.equal((html.match(/ id="inline-Qz2uo54Os6ieFxPWa930"/g) ?? []).length, 1, path);
    assert.match(
      html,
      /src="https:\/\/link.marketingpioneers.com\/widget\/form\/Qz2uo54Os6ieFxPWa930"/,
      path,
    );
    assert.match(html, /data-cookie-consent="true"/, path);
    assert.doesNotMatch(html, /<form[ >]/, path);
  }
});

test("paid landing pages prioritize the appropriate action in the main content", async () => {
  for (const [path, callFirst] of [
    ["/water-damage-restoration", true],
    ["/mold-remediation", false],
  ]) {
    const response = await server.fetch(new Request(`https://igkrestoration.com${path}`));
    const html = await response.text();
    const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
    const phone = main.indexOf('href="tel:+18557706237"');
    const estimate = main.indexOf(`href="${path}#estimate"`);
    assert.ok(phone >= 0 && estimate >= 0, path);
    assert.equal(phone < estimate, callFirst, path);
  }
});
