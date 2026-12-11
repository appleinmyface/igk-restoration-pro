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
    "/fire-damage-restoration",
    "/smoke-restoration",
    "/odor-control",
    "/crime-scene-restoration",
    ...towns,
  ]) {
    const response = await server.fetch(new Request(`https://igkrestoration.com${path}`));
    const html = await response.text();
    assert.equal((html.match(/ id="estimate"/g) ?? []).length, 1, path);
    if (path !== "/contact") assert.ok(html.includes(`href="${path}#estimate"`), path);
    assert.equal((html.match(/ id="inline-Qz2uo54Os6ieFxPWa930"/g) ?? []).length, 1, path);
    assert.match(
      html,
      /src="https:\/\/link.marketingpioneers.com\/widget\/form\/Qz2uo54Os6ieFxPWa930(?:\?[^"]*)?"/,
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
    ["/fire-damage-restoration", true],
    ["/smoke-restoration", false],
    ["/odor-control", false],
    ["/crime-scene-restoration", true],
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

test("ad attribution follows the estimate path without leaking unrelated query fields", async () => {
  for (const path of ["/water-damage-restoration", "/mold-remediation"]) {
    const response = await server.fetch(
      new Request(
        `https://igkrestoration.com${path}?utm_source=google&utm_campaign=central%20pa&gclid=a%2Bb&notes=omit-me`,
      ),
    );
    const html = (await response.text()).replaceAll("&amp;", "&");
    const targets = [
      ...html.matchAll(
        /(?:src|href)="(https:\/\/link\.marketingpioneers\.com\/widget\/form\/[^"]+)"/g,
      ),
    ];
    assert.equal(targets.length, 1, "Only the embedded form contacts the CRM");
    for (const [, destination] of targets) {
      const { searchParams } = new URL(destination);
      assert.equal(searchParams.get("utm_source"), "google");
      assert.equal(searchParams.get("utm_campaign"), "central pa");
      assert.equal(searchParams.get("landing_service"), path.slice(1));
      assert.equal(searchParams.get("gclid"), "a+b");
      assert.equal(searchParams.has("notes"), false);
    }
    assert.match(html, /href="[^"]*gclid=[^"]+#estimate"/);
    assert.ok(html.includes(`rel="canonical" href="https://igkrestoration.com${path}"`));
  }
});

test("reviews lead to an estimate without taking visitors away from the landing page", async () => {
  for (const path of [
    "/",
    "/water-damage-restoration",
    "/mold-remediation",
    "/fire-damage-restoration",
    "/smoke-restoration",
    "/odor-control",
    "/crime-scene-restoration",
  ]) {
    const response = await server.fetch(
      new Request(`https://igkrestoration.com${path}?gclid=review-test`),
    );
    const html = await response.text();
    const block =
      path === "/"
        ? html.match(/<section id="reviews"[\s\S]*?<\/section>/)?.[0]
        : html.match(/<section class="landing-intro[\s\S]*?<\/section>/)?.[0];
    assert.doesNotMatch(html.replace(/<[^>]*>/g, ""), /22\s+Google reviews/i);
    assert.doesNotMatch(html, /from 22 Google reviews/i);
    assert.ok(block?.includes('id="reviews"') && block.includes("5.0"), path);
    if (path !== "/") {
      const reviewer = path.includes("water-damage")
        ? "Kathryn Blake"
        : path.includes("mold-remediation")
          ? "Sandy Newfield"
          : null;
      if (reviewer) assert.ok(block.includes(reviewer), path);
      else assert.doesNotMatch(html, /Kathryn Blake|Sandy Newfield|Sharon Benson/);
    }
    assert.ok(block, path);
    if (path === "/") assert.match(html, /href="#reviews"/);
    assert.ok(block.includes(`href="${path}?gclid=review-test#estimate"`), path);
    assert.match(block, /href="tel:/);
    assert.doesNotMatch(block, /href="https?:|target="_blank"/);
    assert.doesNotMatch(
      html,
      /Read reviews on Google|href="https:\/\/link\.marketingpioneers\.com\/widget\/form/,
    );
  }
});
