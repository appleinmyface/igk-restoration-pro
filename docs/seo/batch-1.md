# Protect existing visits before the domain switch

Audit date: 2026-12-21. Baseline: `a80a4f73b2ee53b9e1bf2cbeb6745cd47881c2fe` on main. Scope: routing and indexing in the rebuild. No production domain cutover, changes to Google Ads, or live lead submissions.

[34-path migration register](migration-register.csv). The public XML and the candidate XML each contain 26 URLs, but not the same URLs. The register distinguishes public evidence, baseline build requests and candidate build requests. Titles, headings, robots and form presence in the final columns are from rendered candidate HTML, after following any redirect. The tagged probe uses `?utm_source=google&gclid=x`; the automated tests also cover encoding and exclusion of unrelated fields.

| Check | Before | Candidate |
| --- | --- | --- |
| Five aliases with a campaign query | One permanent redirect, all campaign keys lost | One 301 to the same destination with allowed attribution; final canonical has no query |
| Thank-you | Page had noindex, but robots.txt blocked retrieval | Crawl allowed, noindex retained, absent from XML |
| Sitemap dates | Repeated fixed December 8 values on some entries | Unverified modification dates omitted |
| Two known GHL preview hosts | No app-level noindex header | Built handler sends noindex; canonical points to igkrestoration.com. Verify at the preview edge after sync. |
| Water and mold | 200 at existing paths | 200, one H1, correct canonical, tap-to-call, estimate anchor and exact native GHL form |

**Rendered build:** 27 paths returned 200 directly, five redirected once to 200 and two returned 404. A separate nonexistent town also returned 404. All 26 sitemap entries have unique titles, one H1 and one HTTPS self-canonical. Checked 929 internal link occurrences (including fragment targets) on the 27 pages. The visible copy check found no legacy custom-value tokens or tree-service copy. Image alternatives on these pages were decorative, a moisture-meter description or Isaac's name. Seven JSON-LD blocks parsed: a LocalBusiness and six Services; service names and URLs agree with the visible pages. No review rating markup added.

**Public evidence and limits:** The audit client could fetch [the public XML](https://igkrestoration.com/sitemap.xml) and robots.txt; the HTML probes received 403 from this inspection path. Do not interpret that as a Googlebot block, a missing page or a verified origin response. The separate public reader confirmed content for the URLs marked with a public title; it cannot confirm a complete current redirect chain. No private Search Console data used.

- **Review routing — cutover dependency:** The public homepage footer's “Review Us” link actually opens [/review](https://igkrestoration.com/review), a customer rating/feedback page. This is an extra path beyond the original 34. Neither /review nor /review-us has a dedicated rebuild route. Keep the existing GHL /review path served during migration or map it to the same verified feedback flow before switching domains. Verify any SMS or QR destinations separately. Do not send these visitors to an estimate form.
- **Gallery:** The [old gallery](https://igkrestoration.com/gallery) has unrelated template content; no equivalent page or verified portfolio to migrate. The candidate retains 404 without a misleading redirect. Review inbound links and verified image ownership before changing this decision.
- **Smoke:** The old sitemap includes /smoke-remediation. The historic repo handoff maps it to mold; the current public navigation links to /mold-remediation and /smoke-restoration separately. The old page and its archive were not readable in this pass. Preserve the existing smoke-remediation → mold-remediation 301; don't infer a new destination from the slug.
- **Preview:** The known public preview could not be independently read. The header tests call the built handler with both actual preview hostnames. Host-level caching, header forwarding, and any GHL-only routing still require a hosted check before cutover.

**Repeat locally:** Run `npm run build`, `npm test`, `npm run test:routes`, and `npx tsc --noEmit`. With the built server, request /contact-us?utm_source=google&gclid=test; expect one 301 to /contact with both keys. Check /thank-you, /robots.txt and /sitemap.xml together. Do not count a thank-you page visit or a click on the telephone link as a booked lead. To roll back, revert this batch's single commit on the connected branch.
