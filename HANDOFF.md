# IGK Restoration Services: Development Handoff

Preview build only. The live domain has not been replaced.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, priority services, secondary services, Isaac, process, service areas, FAQ, estimate form |
| `/water-damage-restoration` | Service page (existing URL preserved) |
| `/mold-remediation` | Service page. Verified: `https://igkrestoration.com/mold-remediation` returns 200 on the current site |
| `/fire-damage-restoration`, `/smoke-restoration`, `/odor-control`, `/crime-scene-restoration` | Service pages (existing URLs preserved) |
| `/about` | About Isaac and IGK |
| `/service-areas` | Communities served |
| `/contact` | Phone, hours, estimate form (`#estimate` anchor) |
| `/thank-you` | Shown only after the form receiver confirms a submission. `noindex` |
| `/privacy-policy`, `/terms` | Footer legal pages. **Draft text, needs final review** |
| `/contact-us` | 301 redirect to `/contact` (the current site uses `/contact-us`) |

## Redirect plan (current site to new site)

- All 14 named communities now have individual pages at their existing town slugs; the service-area directory links to them, and they appear in the sitemap.
- The legacy spelling `/holidaysburg` redirects permanently to `/hollidaysburg`.
- `/home` redirects to `/`; `/contact-us` redirects to `/contact`; `/terms-and-conditions` redirects to `/terms`.
- `/smoke-remediation` redirects to the mold page, matching the old site's mold navigation. `/smoke-restoration` remains the distinct smoke service.
- Unknown town URLs return 404 instead of displaying a generic location page.

## Integrations

- **Estimate form.** The native Website Form is the public lead path. Legacy server helpers and their mock tests do not verify GHL delivery.
- **Google reviews.** On December 11, 2026 the public Google Maps profile (https://maps.app.goo.gl/GVpSfRbJjYvJpFeL9) showed 5.0 across 22 reviews. Three short excerpts match IGK’s Google review feed. Check the dated snapshot and quotes in `src/components/site/review.tsx` before launch and monthly. No automatic refresh or rating schema.
- **Tracking.** The site queues `phone_click` and `estimate_click` with a placement source. Neither event is a lead. No Google Ads tag or GTM container was added.

## Service landing pages — 11 December 2026

Use the existing paths above as final URLs on the verified production domain only after release. Water and fire prioritize calling. Mold, smoke and odor prioritize an estimate. Trauma offers a private call or minimal callback request. Keep the service data in `src/lib/services.ts`.

1. Export 30 complete days from the actual Ads account, including existing final URLs, spend, click and conversion breakdowns, devices and search terms. GHL displayed sample Ads data. Verify call assets, schedules and after-hours handling. Preserve old destinations for rollback.
2. GHL shows (855) 770-6237 forwarding to (814) 635-5500 with a 20-second timeout. Test connection and missed calls separately. The published Website Form workflow has an internal SMS labeled Website Chat Widget and signed Ezclick; verify wording and recipients before coordinated tests.
3. Test water and mold separately with distinct campaign markers. The iframe receives allowlisted attribution parameters and `landing_service`; check what is saved on the actual GHL record. The redirect uses the website custom value (currently www.igkrestoration.com without a scheme) plus /thank-you. Verify the resulting absolute URL, consent, notification and workflow delivery.
4. Validate the actual iframe success message before mapping any conversion. Verify one event per accepted lead and none for failed validation, reloads or direct thank-you visits. Keep contact fields out of analytics. Check real phones and production page speed before switching paid traffic.
5. Check routing and delivery for the first 48 hours. Weekly, reconcile calls and forms by unique job and service. Compare spend per qualified inquiry and per confirmed booked job after 30 days. Keep unknown attribution separate and report no outcomes instead of zero cost when there are no jobs.

## Missing photos and assets

- **Logo.** Currently uses `69b2f85cbfc81f8274be30b3.png` from the existing site's media library. Confirm it is the correct full-color logo and that its proportions are unchanged (the header uses `h-11 w-auto`).
- **Isaac's photo.** Supplied by owner. High-resolution photo of Isaac Khallouf on site in Tyvek gear with moisture meter and IGK emblem is featured prominently in the Hero and About page.
- **Service photos.** Six existing site photos are used. Their alt text is generic, so confirm each one shows a relevant scene. Replace with IGK project photos when available.

## Unverified or needs confirmation

- **Business address.** `304 Mifflin St #1, Huntingdon, PA 16652` comes from the existing site's Google listing. Confirm it is the public address before launch. It is retained for reference in business.ts but is NOT displayed as a public office or street address in schema until confirmed. Public contact details show Huntingdon, Pennsylvania.
- **Phone number.** The brief lists `(855) 770-6237`. The Google listing on the current site shows `+1 814-635-5500`. Confirm which number should appear on Google and in schema.
- **Consent language.** The original form entity name, "IGK Property Restoration LLC," is preserved in a centralized `consentEntity` setting. Confirm that it is still current before launch.
- **Canonical domain.** Canonical tags, sitemap, and `robots.txt` point to `https://igkrestoration.com`. Change `SITE_URL` in `src/lib/business.ts` if the preview domain should be used during review.
- **Credentials.** Listed as stated on the current site: IICRC Water Damage, Fire and Smoke, Odor Control, and Trauma and Crime Scene technician certifications, plus a Pennsylvania Bloodborne Pathogen license. The site does not claim mold-specific certification, and neither does this site.
- **Response times, guarantees, insurance partnerships, and customer counts.** Not included. The current site's "Trusted by Hundreds" and "Satisfaction always guaranteed" claims were left out because they could not be verified.
- **Legal pages.** Privacy and terms text is a starting draft and must be reviewed before publishing.

## Content and SEO checklist

- Each route has a unique title, meta description, Open Graph and Twitter tags, and a canonical URL.
- Each route has one H1.
- Service pages include LocalBusiness-linked `Service` JSON-LD. The home page includes `LocalBusiness` JSON-LD with verified details only.
- `public/sitemap.xml` and `public/robots.txt` are static files. Update the sitemap when pages are added.
- Images below the fold use `loading="lazy"`. Hero images are marked `fetchPriority="high"`.

## Verification after priority fixes

- `npm run build`: production client/server compilation.
- `npx tsc --noEmit`: TypeScript checks.
- `npm run lint`: lint (existing UI fast-refresh warnings may remain).
- `npm test`: mocked form validation, payload, consent, upstream error/timeout and honeypot checks. No live leads are sent.
- `npm run test:routes` after build: all 27 pages, five legacy redirects, phone links, removed street-address display and 404 behavior.
- No production domain changes or tracking tags were installed. Real CRM receipt/notifications, phone routing, final business information and legal text remain launch checks. Mobile visual review remains pending.

## Frontend refresh

- Updated the shared identity, typography, navigation, buttons, footer, FAQs, form appearance, mobile action bar, and supporting page styling.
- Rebuilt the homepage and all six service page layouts with navy/white foundations and restrained brand accents.
- Homepage hero now uses the existing water-damage photograph. The original `HOME_HERO_IMAGE` was a logo graphic, not a restoration photo. Water and mold image descriptions were corrected to match their content.
- Mobile navigation supports Escape and closes on route changes. The bottom call/estimate bar accounts for device safe areas, and the header avoids crowding phone controls on narrow screens.
- Form integration and legacy routes are preserved. No live domain or CRM settings were changed.
- Build, TypeScript, lint, form tests and SSR route tests are checked. Browser visual verification could not be completed because the browser URL policy blocked the local preview; review desktop and mobile in GHL before publication.

## Friendlier brand color refinement

- Added pale blue, soft green and warm cream section backgrounds with a restrained orange detail palette drawn from IGK's logo.
- Updated the hero and service pages, colored trust icons, secondary service tiles, blue call buttons, and the shared call-to-action band.
- Changed the homepage headline and call labels to a more welcoming local-service tone. Content, CRM behavior, URLs and tracking remain unchanged.
- Code checks are performed; rendered desktop/mobile appearance still requires review in GHL because the local browser preview was blocked.

## Homepage wireframe adaptation — December 9, 2026

- Structure: hero with three reasons and actions → water/mold photo features → attributed customer review excerpts → problems and solutions → Isaac and credentials → additional service photo cards → local reassurance → process and coverage → FAQ → estimate form and final call action.
- Source for review excerpts: https://backend.leadconnectorhq.com/appengine/reviews/get_widget/BMHjQ7CGtQe3MT4DLHuT (linked from the live site's testimonials section; checked December 9, 2026). Selected comments explicitly describe work performed; personal endorsements from people who did not hire IGK were not used.
- Portfolio blocks are adapted as service imagery, not presented as verified IGK case studies or before/after results. Replace them with documented project stories when supplied.
- No invented ratings, response guarantees, or owner portraits. No backend changes. The homepage form remains accessible through hero/mobile anchors and now follows the proof and FAQ sections.
- Build, TypeScript, lint (six existing warnings), and SSR routes pass. Desktop/mobile visual review in GHL remains pending.

## Native GHL form — current submission integration

This replaces the earlier custom estimate form and supersedes its submission/validation/tracking notes above. Every estimate location (home, all six service landing pages, Contact, and all town pages) now embeds the exact owner-supplied Website Form, ID Qz2uo54Os6ieFxPWa930, from https://link.marketingpioneers.com/widget/form/Qz2uo54Os6ieFxPWa930.

- Native GHL controls fields, consent, validation, confirmation/redirects, and connected workflows. Change these in GHL's form settings. No custom field/service prefilling is assumed.
- The vendor form_embed.js script loads once on the client; all supplied data attributes are retained. Initial iframe height is 889px; the vendor script may resize it. A direct form link is available if the embed cannot load.
- The public form no longer calls the custom LeadConnector tracking endpoint. The site listens for a `ghl-form-submit` array from the exact embedded window and origin, queuing `form_submit_success` once per mount. The simulated event test cannot prove that GHL emits this signal.
- Check native form submission, confirmation behavior, CRM contact creation, workflow notifications, consent settings, and iframe resizing across client-side navigation in the GHL preview before launch. No live test lead was sent.

## Color and contrast refresh — December 9, 2026

- Homepage hero now uses deep blue/teal with white and cyan text; a warm orange primary action is shared across call/estimate buttons.
- Review section uses a saturated blue/teal background with white cards. Service and problem cards use blue, green, and restrained orange accents; owner credentials and process steps have stronger visual markers.
- Header utility bar is navy; shared service hero, FAQ, and CTA backgrounds have richer brand color. Form and reading surfaces remain white.
- Native GHL iframe, script, consent attributes, form ID, and submission behavior remain unchanged. Cross-origin form internals are styled in GHL rather than by this site's CSS.
- TypeScript, build, lint (six existing warnings), and route/native-form checks pass. Final rendered desktop/mobile review remains pending.

## Editorial homepage upgrade — December 9, 2026

- Preserved GHL commit 127493a, including the newly supplied Isaac portrait. Homepage now centers the real owner photo with a separate, non-overlapping caption, explicit service heading, and local contact actions.
- Replaced repeating cards with alternating water/mold editorial features, a customer-reported basement-cleanup story, owner/training columns, compact secondary-service rows, a three-step process, and coverage links. Removed redundant problem/reassurance sections and shortened repeated copy.
- The customer story paraphrases Sharon Benson's account from the existing review widget, with one short attributed excerpt. It is not presented as an independently documented case study, and no unrelated photograph is labeled as that customer's job. Original review source remains a secondary citation, rather than the main review destination.
- Native GHL form ID, script, attributes, and workflows remain unchanged. Wrapper spacing is improved. Internal theme and wording changes were completed in GHL on December 10; see docs/GHL_FORM_FINISH.md for verified state and remaining delivery checks.
- Dedicated project photography and before/after evidence still need to be supplied before adding a documented project feature.

## Process, coverage, and FAQ simplification

- Shortened process labels and descriptions; reduced the oversized number/header treatments.
- Replaced fourteen homepage town chips with one quiet coverage line and a service-area link. Full coverage links remain on the dedicated page and footer.
- Homepage FAQ now uses a centered, narrower layout with the three immediate questions: availability, estimates, coverage.

## Form finish and lead-path audit — December 10, 2026

- Saved and publicly verified the existing native GHL form theme, estimate wording, message placeholder and readable consent text. Field IDs, consent wording and submission behavior are preserved.
- Removed the repeated estimate heading immediately above the embedded form.
- Failed vendor embed-script loads now remove the failed script node, allowing a fresh load on a later route instead of permanently skipping retries.
- GHL on-submit uses `{{ custom_values.company_website_link }}/thank-you`; confirm its resolved domain before launch. Built-in email notification and autoresponder are off; separate workflow delivery and CRM creation still require a controlled test. No test submission or outbound notification was sent.


## Review and estimate experience — December 11
The homepage rating jumps to the local review section. Service heroes display the dated IGK-wide 5.0/5 Google rating without a public review count. Water and mold show their matching customer excerpt beside the first inquiry action; other services use credentials and no unrelated customer testimonial. Named quotes are labeled by the work reviewed; the Google rating is a dated business-wide snapshot. Do not imply that a general review or stock photo documents a specific project. Review actions lead directly to the same page’s GHL estimate form or call number. The form help disclosure now offers a phone estimate if the embed fails. A request does not confirm an appointment. Keep the December 11 snapshot source above for future checks.

## SEO batch 4 — measurement and local search

- [Lead and job scorecard, source definitions and reconciliation](docs/seo/measurement.md)
- [Business listing discrepancies, GBP drafts and review/referral templates](docs/seo/local-search.md)
- Native GHL form retained. Use local fixtures for testing; verify actual submission delivery and phone routing separately. Batch 5 is the release candidate and launch-monitoring handoff.

## Final SEO release candidate

[Release results, mobile measurements and rollback](docs/seo/release-candidate.md) · [Launch/day-7/day-28 checks](docs/seo/launch-monitoring.csv). The five repository batches are complete; production cutover and live CRM/phone verification remain separate.
