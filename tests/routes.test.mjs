// Run after npm run build. These checks exercise the built SSR handler without a live server.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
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

test("legacy ad visits reach one clean canonical destination with campaign attribution", async () => {
  const origin = "https://igkrestoration.com";
  for (const [from, to] of Object.entries({
    "/home": "/",
    "/contact-us": "/contact",
    "/holidaysburg": "/hollidaysburg",
    "/smoke-remediation": "/mold-remediation",
    "/terms-and-conditions": "/terms",
  })) {
    const response = await server.fetch(
      new Request(origin + from + "?utm_campaign=Central%20PA&gclid=a%2Bb&notes=omit"),
    );
    assert.equal(response.status, 301);
    const dest = new URL(response.headers.get("location"), origin);
    assert.equal(dest.origin + dest.pathname, origin + to);
    assert.equal(dest.searchParams.get("gclid"), "a+b");
    assert.equal(dest.searchParams.get("utm_campaign"), "Central PA");
    assert.equal(dest.searchParams.has("notes"), false);
    const final = await server.fetch(new Request(dest));
    assert.equal(final.status, 200);
    assert.ok((await final.text()).includes(`rel="canonical" href="${origin}${to}"`));
  }
});

test("the built sitemap lists exactly the indexable pages and thank-you remains crawlable", async () => {
  const { readFile } = await import("node:fs/promises");
  const xml = await readFile(new URL("../dist/client/sitemap.xml", import.meta.url), "utf8");
  const robots = await readFile(new URL("../dist/client/robots.txt", import.meta.url), "utf8");
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(
    urls.sort(),
    pages
      .filter((p) => p !== "/thank-you")
      .map((p) => "https://igkrestoration.com" + p)
      .sort(),
  );
  assert.match(robots, /^Sitemap: https:\/\/igkrestoration\.com\/sitemap\.xml$/m);
  assert.doesNotMatch(robots, /^Disallow:\s*\/(?:thank-you)?\s*$/m);
  const titles = new Set();
  for (const p of pages) {
    const url = "https://igkrestoration.com" + p;
    const response = await server.fetch(new Request(url));
    assert.equal(response.status, 200);
    assert.equal(response.headers.has("x-robots-tag"), false);
    const head = (await response.text()).split("</head>")[0];
    const canonical = [...head.matchAll(/rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(canonical, [url]);
    assert.equal(/name="robots" content="[^"]*noindex/.test(head), p === "/thank-you");
    const title = head.match(/<title>(.*?)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), p);
    titles.add(title);
  }
});

test("known preview hosts return noindex without changing the production canonical", async () => {
  for (const host of [
    "igk-restoration-pro.vibepreview.app",
    "preview-1796748716171425753.vibepreview.app",
  ]) {
    const r = await server.fetch(new Request(`https://${host}/mold-remediation`));
    assert.equal(r.status, 200);
    assert.equal(r.headers.get("x-robots-tag"), "noindex");
    assert.ok(
      (await r.text()).includes(
        'rel="canonical" href="https://igkrestoration.com/mold-remediation"',
      ),
    );
  }
});

test("campaign visitors can move between Huntingdon coverage and the matching service without losing attribution", async () => {
  const origin = "https://igkrestoration.com";
  const query = "?utm_source=google&gclid=coverage-test";
  const renderMain = async (path) => {
    const res = await server.fetch(new Request(origin + path + query));
    assert.equal(res.status, 200);
    return (await res.text()).split("<main")[1].split("</main>")[0].replaceAll("&amp;", "&");
  };
  const town = await renderMain("/huntingdon");
  const anchor = (html, path) => {
    const links = [...html.matchAll(/href="([^"]+)"/g)].map((m) => new URL(m[1], origin));
    assert.ok(
      links.some(
        (url) =>
          url.origin === origin &&
          url.pathname === path &&
          url.searchParams.get("gclid") === "coverage-test" &&
          url.searchParams.get("utm_source") === "google",
      ),
      path,
    );
  };
  for (const path of ["/water-damage-restoration", "/mold-remediation"]) {
    anchor(town, path);
    anchor(await renderMain(path), "/huntingdon");
  }
});

test("every listed town is reachable with campaign tags, the right town heading and an inline estimate", async () => {
  const origin = "https://igkrestoration.com";
  const main = async (path) => {
    const response = await server.fetch(new Request(origin + path + "?gclid=directory"));
    assert.equal(response.status, 200);
    return (await response.text()).split("<main")[1].split("</main>")[0];
  };
  const directory = await main("/service-areas");
  for (const town of towns) {
    assert.ok(directory.includes(`href="${town}?gclid=directory"`), town);
    const page = await main(town);
    const name = town.slice(1).replaceAll("-", " ");
    assert.ok(
      page
        .match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1]
        .toLowerCase()
        .includes(name),
      town,
    );
    assert.ok(page.includes('href="/service-areas?gclid=directory"'), town);
    assert.ok(page.includes(`href="${town}?gclid=directory#estimate"`), town);
  }
});

test("related-service answers link to the right page without dropping campaign attribution", async () => {
  for (const [from, to] of [
    ["fire-damage-restoration", "smoke-restoration"],
    ["smoke-restoration", "fire-damage-restoration"],
    ["odor-control", "mold-remediation"],
  ]) {
    const r = await server.fetch(new Request(`https://igkrestoration.com/${from}?gclid=faq`));
    const html = await r.text();
    assert.ok(
      [...html.matchAll(/<details\b[^>]*>[\s\S]*?<\/details>/g)].some(([block]) =>
        block.includes(`href="/${to}?gclid=faq"`),
      ),
      from,
    );
  }
});

test("homepage handoffs retain paid attribution but drop unrelated query fields", async () => {
  const response = await server.fetch(
    new Request(
      "https://igkrestoration.com/?utm_source=google&gclid=fixture&notes=private-fixture",
    ),
  );
  const html = await response.text();
  const hrefs = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)]
    .map((m) => m[1].replaceAll("&amp;", "&"))
    .filter((href) => href.startsWith("/"))
    .map((href) => new URL(href, "https://igkrestoration.com"));
  for (const path of [
    "/mold-remediation",
    "/water-damage-restoration",
    "/service-areas",
    "/contact",
    "/about",
  ]) {
    const links = hrefs.filter((url) => url.pathname === path);
    assert.ok(links.length, path);
    for (const url of links) {
      assert.deepEqual(
        Object.fromEntries(url.searchParams),
        { utm_source: "google", gclid: "fixture" },
        url.href,
      );
    }
  }
});

test("the estimate widget is eager at the conversion destination and deferred on long entry pages", async () => {
  for (const [path, loading] of Object.entries({
    "/": "lazy",
    "/huntingdon": "lazy",
    "/water-damage-restoration": "lazy",
    "/mold-remediation": "eager",
    "/contact": "eager",
  })) {
    const page = await server.fetch(new Request("https://igkrestoration.com" + path));
    const iframe = (await page.text()).match(/<iframe\b[^>]*>/)?.[0];
    assert.ok(iframe?.includes('data-form-id="Qz2uo54Os6ieFxPWa930"'), path);
    assert.ok(iframe.includes('loading="' + loading + '"'), path);
  }
});

test("owner video is opt-in and the release build ships its captions and brand fonts", async () => {
  for (const path of ["/", "/about"]) {
    const page = await server.fetch(new Request("https://igkrestoration.com" + path));
    const html = await page.text();
    const video = html.match(/<video\b[^>]*>[\s\S]*?<\/video>/)?.[0];
    assert.ok(video, path);
    assert.doesNotMatch(video.split(">")[0], /\b(?:src|autoplay)=/i);
    assert.doesNotMatch(video, /<source\b/);
    assert.match(video, /<track\b[^>]*src="\/media\/isaac-en.vtt"/);
    assert.doesNotMatch(html, /fonts\.googleapis\.com/);
  }
  const asset = (name) => readFile(new URL("../dist/client/" + name, import.meta.url));
  for (const family of ["inter", "manrope"]) {
    assert.equal(
      (await asset("fonts/" + family + "-latin-wght-normal.woff2")).toString("ascii", 0, 4),
      "wOF2",
    );
  }
  const captions = (await asset("media/isaac-en.vtt")).toString();
  assert.match(captions, /^WEBVTT/);
  assert.match(captions, /-->/);
});

test("project photos stay on their service pages and comparisons lead to the native estimate", async () => {
  for (const [path, expected] of Object.entries({
    "/": ["basement-wide", "wood-ceiling-before", "wood-ceiling-after"],
    "/mold-remediation": ["wood-ceiling-before", "wood-ceiling-after", "shower-seam-before", "shower-seam-after"],
    "/water-damage-restoration": ["basement-drying", "crawlspace-drying"],
    "/about": ["crew-kitchen", "crew-wall"],
    "/fire-damage-restoration": [],
  })) {
    const response = await server.fetch(new Request("https://igkrestoration.com" + path + "?gclid=project"));
    const html = await response.text();
    const photos = [...new Set([...html.matchAll(/\/projects\/([a-z-]+)-\d+\.webp/g)].map((m) => m[1]))];
    assert.deepEqual(photos.sort(), [...expected].sort(), path);
    for (const asset of new Set(html.match(/\/projects\/[a-z-]+-\d+\.webp/g))) {
      const bytes = await readFile(new URL("../dist/client" + asset, import.meta.url));
      assert.equal(bytes.toString("ascii", 8, 12), "WEBP", asset);
    }
    if (expected.includes("wood-ceiling-before")) {
      assert.match(html, /aria-label="Enlarge before photo:/);
      assert.match(html, /aria-label="Enlarge after photo:/);
      assert.ok(html.includes('href="' + path + '?gclid=project#estimate"'));
    }
  }
});
