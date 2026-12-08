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

- The current site's location pages (`/huntingdon`, `/holidaysburg`, `/tyrone`, `/state-college`, `/bellefonte`, `/philipsburg`, `/johnstown`, `/ebensburg`, `/portage`, `/lewistown`, `/burnham`, `/altoona`, `/mount-union`, `/orbisonia`) were **not** recreated. Keep them live until the new site is approved. After launch, redirect each one to `/service-areas`, or build individual pages if they need their own SEO.
- The current site uses `/holidaysburg`. Keep that slug in any redirect map; the community name is spelled "Hollidaysburg" in the brief.
- `/contact-us` redirects to `/contact` in the app.
- `/home` on the current site should redirect to `/`.

## Integrations

- **Estimate form (connected).** Submissions go through `src/lib/estimate.functions.ts`, a server function that posts to the lead-capture endpoint from the server. Success is shown only when that endpoint returns a success status; otherwise the form shows an error with the phone number. Name splits into first/last, ZIP or city fill the location field, and service plus description plus SMS consent go into the notes field. Custom CRM fields for service and description were not registered, so they live in the notes. Confirm the endpoint receives submissions in the CRM before launch.
- **Google reviews widget.** Omitted from the public page on purpose. Add a Reviews section and a header anchor once an accessible widget or authentic review feed is supplied.
- **Tracking.** Phone clicks push a `phone_click` event to `window.dataLayer` (source-tagged). Successful form submissions push `form_submit_success`. No tags are installed. A phone click is not a completed call. Add one Tag Manager container if you want these collected.

## Missing photos and assets

- **Logo.** Currently uses `69b2f85cbfc81f8274be30b3.png` from the existing site's media library. Confirm it is the correct full-color logo and that its proportions are unchanged (the header uses `h-11 w-auto`).
- **Isaac's photo.** Not available in the source. The About section and home page use credentials instead of a portrait. Add his real photo when supplied. Do not use a generated photo.
- **Service photos.** Six existing site photos are used. Their alt text is generic, so confirm each one shows a relevant scene. Replace with IGK project photos when available.

## Unverified or needs confirmation

- **Business address.** `304 Mifflin St #1, Huntingdon, PA 16652` comes from the existing site's Google listing. Confirm it is the public address before launch. It appears in the footer, contact page, and LocalBusiness data.
- **Phone number.** The brief lists `(855) 770-6237`. The Google listing on the current site shows `+1 814-635-5500`. Confirm which number should appear on Google and in schema.
- **Consent language.** Copied from the existing form with the company name changed to "IGK Restoration Services." The existing text reads "IGK Property Restoration LLC." Have counsel confirm the correct legal entity name before launch.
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
