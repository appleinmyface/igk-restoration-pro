# IGK Restoration release candidate | December 22, 2026

All five repository batches are complete. The connected branch is a candidate for publication; the production domain was not switched. Previous known branch state: [batch 4](https://github.com/appleinmyface/igk-restoration-pro/commit/54f745fb19fc6b28e2edc97f7f9f139e51741a4d).

## What changed in the final batch

The parent website now serves the Latin variable versions of its existing Manrope and Inter fonts from its own origin. No external font stylesheet precedes the site's CSS. The binaries and upstream SIL licenses are together in public/fonts (Fontsource variable packages 5.3.2). Native form styling remains controlled by GHL. The form on the homepage and town pages can wait until the browser approaches it; Contact and estimate-first service pages still load it eagerly. The keyboard skip link now has a focusable main-content destination.

## Release checks

| Surface | Result |
| --- | --- |
| Production build locally | Build, TypeScript, lint on changed TS/JS, formatting and tests passed. 7 event/validation tests plus 15 route/asset tests. Coverage includes all 26 sitemap URLs, the noindex receipt, redirects, 404s, paid parameters and the required native form. |
| Browser behavior locally | Headless Chromium at 320, 390 and 1440 px: Home, all six services, Contact, About, the service-area directory and Huntingdon. Checked horizontal overflow and uncaught page errors. Used keyboard to skip to content, navigate and dismiss Services, open the FAQ, and activate the video on Home and About. Captions loaded with actual cues. No MP4 request before activation, including when its poster scrolled into view. |
| Mobile conversions locally | Water's sticky controls appeared after the hero; the estimate button reached the form. Water and mold exposed tappable phone links and reached the correct form anchor. The sticky controls disappeared over the form. Browser interaction tests used a controlled widget fixture, not a live lead. |
| Hosted GHL preview | The preview homepage rendered its reviews, service links, owner video button, telephone links and the real native form. Its Full Name, Phone, description, consent choices and submit button were visible. This was a pre-push check of the connected preview, not evidence of final-commit sync or CRM delivery. |
| Public domain | The public homepage still presented the legacy “Emergency Property Restoration In Huntingdon, PA” page during inspection. No domain, tag, ad destination, listing, phone routing or automation was changed. |

## Mobile lab comparison

| Page | First contentful paint: before → after | Largest contentful paint: before → after | Layout shift: before → after |
| --- | ---: | ---: | ---: |
| Home | 680 → 544 ms | 692 → 548 ms | 0 → 0 |
| Water | 456 → 472 ms | 456 → 472 ms | 0 → 0 |
| Mold | 492 → 504 ms | 492 → 504 ms | 0 → 0 |
| Contact | 404 → 388 ms | 404 → 388 ms | 0.00015 → 0.00015 |

An initial candidate preloaded the display font and competed with the first paint. Removing that preload improved the candidate’s results. In the final run Home and Contact painted earlier; Water and Mold measured 16 ms and 12 ms slower, respectively. The small sample does not establish a meaningful speed change on the service pages.

These are medians of three cold-browser observations per build and path, alternating order. Same local production server, gzip for JS/CSS, Chromium 158, 390 × 844 CSS pixels at 2×, 3× CPU slowdown, 70 ms latency and 3 Mbps download. The baseline font stylesheet and the same font binaries were served by the local lab to isolate the extra stylesheet request; this excludes public DNS/TLS delays. Remote images and the native vendor widget/script used identical test fixtures where requested. Measured the top document after load and fonts settled, without input. Metrics do not include the contents of the real third-party frame. Timing varies; do not use these numbers as real-user Web Vitals, hosted speed scores or conversion forecasts.

## Publish gates and rollback

1. Confirm the GHL preview has synced the candidate. Check Home, Water, Mold and Contact in a real phone browser, including widget resize/consent and both native consent links. Verify preview noindex, production canonical and no missing assets at the hosting edge.
2. Before pointing Ads or the domain at the new site, reconcile one authorized GHL test with exactly one CRM record and the expected notification. Verify the emergency number and actual after-hours destination with the provider. A visible form, phone tap or thank-you page does not prove delivery.
3. Preserve the existing post-job feedback route (/review) and real SMS/QR destinations at cutover. Recheck the [migration register](migration-register.csv), [public listing conflicts](local-search.md), business identity, hours and consent/legal text. Keep the current deployment available until the launch-day checks pass.
4. If this batch causes a regression, revert its commit with a **new commit** on main, rebuild, and verify the preview again. Do not reset or force-push the GHL-connected branch. If the public domain has subsequently been switched and calls or estimates fail, restore the last working deployment/routing first, then diagnose.

Use [launch-monitoring.csv](launch-monitoring.csv) at release, after 7 days, and after 28 days. Dates are relative to actual cutover. Fill in the time and evidence in a private copy; nothing has been scheduled or reported as a live result. Use the [measurement definitions](measurement.md) when reconciling qualified leads, bookings and jobs won.
