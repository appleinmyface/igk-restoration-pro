# IGK Restoration: website conversion research
Research date: December 9, 2026. Implementation reference: main at e85f758.

## Objective and limits
Turn relevant visitors into qualified calls and estimate requests, then booked restoration jobs. Optimize for lead quality and jobs, not page views or button clicks alone.

Reviewed official pages from SERVPRO, PuroClean, Paul Davis, and 1-800 WATER DAMAGE. Inspected desktop hero layouts for SERVPRO and PuroClean; the latter displayed a cookie overlay. Other comparisons use retrieved page content. This is a benchmark of established brands, not a verified ranking of the best-converting websites: their analytics are private. IGK observations below come from repository code, not a completed live/mobile usability test. Recommendations are hypotheses to validate, not promised conversion lifts. No frontend changes are included in these notes.

## Competitor findings
| Reference | Observed pattern | Application to IGK |
| --- | --- | --- |
| [SERVPRO water damage](https://www.servpro.com/services/water-damage) | Service-specific headline, prominent emergency phone, location context, review summary, and credential strip near the hero. Dark photography contrasts with a strong action color. | Make service, location, contact, and credible proof visible together. Use IGK's own verified proof; avoid borrowing national scale claims or response promises. |
| [PuroClean](https://www.puroclean.com/) | Explicit damage categories, equipment photography, strong contact band, and language combining urgency with care. | Show recognizable water and mold problems early, with friendly language and real working imagery. Use a simpler local navigation than a franchise network needs. |
| [Paul Davis](https://pauldavis.com/) | Residential/commercial routes and water/fire/mold categories give visitors direct paths to their situation. Location routing establishes coverage. | Organize by customer problem. Put water and mold first; show local coverage without requiring a ZIP lookup before contact. |
| [1-800 WATER DAMAGE service request](https://www.1800waterdamage.com/request-service/) | Distinct service-request path with an explanation of follow-up after submission; emergency phone remains available. | Explain that an estimate request starts a conversation, not an automatically booked appointment. Promise confirmations only after that workflow works. |
| [PuroClean Lake Mary contact](https://www.puroclean.com/lake-mary-fl-puroclean-lake-mary/contact/) | Explicitly separates non-emergency forms from emergency calls. | Tell urgent water-damage visitors to call; offer a callback/estimate route for non-urgent work. |

The transferable pattern is decision clarity: what help is available, whether the company serves this location, why to trust it, and what to do next. Competitor styling alone is not evidence of effectiveness.

## Current IGK gaps and priorities
| Priority | Work | Reason and completion criterion |
| --- | --- | --- |
| P0 | Verify phone routing and availability | Current code uses (855) 770-6237; earlier account information showed another number. Confirm the published number reaches IGK, who answers, and the missed-call process. Test desktop/mobile phone links and an actual call before paid traffic. |
| P0 | Verify form delivery through CRM and notification | The server treats a successful HTTP response from LeadConnector's tracking endpoint as success. That does not prove contact creation or owner notification. Submit an identified test lead, find its name/phone/service/location in the correct CRM, confirm notification receipt, and test failure handling. |
| P0 | Establish meaningful tracking | Existing phone_click measures an attempted call action; form_submit_success measures endpoint acceptance. Neither proves a qualified lead or completed job. Validate tags, deduplication, attribution, and CRM outcomes before using them for optimization. |
| P1 | Replace the generic hero headline | Current home H1 begins “When damage happens”; move that friendly sentiment into supporting copy. Lead with the actual service and geography so ad visitors immediately recognize a match. |
| P1 | Bring an estimate request closer to the decision | The homepage form is near the bottom. Service-page estimate links send visitors to the contact page. Put a compact request option near the top, especially for mold, with service preselected. Preserve the immediate phone option. |
| P1 | Put authentic proof beside contact actions | Current site has no review section or Isaac photo. Add attributable customer reviews, owner identity, and genuine job photography when available. The absence of a widget is not a reason to invent reviews. |
| P2 | Address objections with specifics | Explain assessment, next steps, coverage, free-estimate scope, and any verified insurance documentation help. Keep answers short and near relevant calls to action. |
| P2 | Add concise local job stories | Show the problem, work performed, and documented result with permission. Use matching before/after views. Do not manufacture outcomes or imply stock photography is IGK work. |
| P3 | Refine decoration after the lead path works | Color, animation, and visual novelty cannot compensate for unanswered calls or lost requests. Preserve readability and speed. |

## Recommended first-screen copy and hierarchy
Homepage:
- Eyebrow: Local restoration help in Central Pennsylvania.
- H1: Water Damage & Mold Restoration in Huntingdon, PA.
- Supporting copy: Local help when your property needs it most. Talk with IGK about the damage, your location, and the next step.
- Primary action: Call IGK, with the verified number visible.
- Secondary action: Request a Free Estimate.
- Compact proof: locally owned, named owner, applicable verified credentials, and genuine review evidence.
- Availability note: separate emergency availability from ordinary office hours. Do not imply immediate arrival or guaranteed dispatch.

Water landing page: name water damage and the actual service geography in the H1; prioritize emergency calling, followed by a callback alternative. Show common situations such as flooding and burst-pipe damage only where IGK provides the associated service.

Mold landing page: lead with mold remediation, local coverage, assessment, and a short estimate request. Use calm, specific language; avoid fear tactics or unsupported health/safety guarantees.

Keep each ad's landing destination and wording aligned with its service. Preserve existing water and mold URLs. Do not route every service ad to a generic homepage.

## Proposed homepage order
1. Specific service/location hero, phone, estimate action, nearby proof.
2. Water and mold choices with recognizable customer problems.
3. Genuine reviews and/or a short documented job example.
4. Meet Isaac: real portrait, concise relevant qualifications, local accountability.
5. Three steps: contact IGK, discuss/assess the situation, receive the proposed next step. Describe scheduling accurately.
6. Coverage summary and a few useful FAQs.
7. Estimate form and clear phone fallback.

A compact request option should be accessible before this full sequence. Do not require visitors to read every section to contact IGK.

## Visual direction: professional, friendly, easy to act on
Keep the current navy, warm white, blue, and restrained green accents. Use the logo's brighter service colors for small icons and subtle backgrounds, rather than making every section a competing color block.

Reserve the strongest contrast for the primary action. Use consistent secondary buttons, legible body text, clear section headings, and sufficient spacing without pushing important information far below the fold. Confirm text/button contrast and keyboard focus in the actual build.

Use authentic people, equipment, and local properties to communicate competent service. A real photo of Isaac at work can convey more accountability than another generic damaged-room image. Keep factual captions and secure permission. Avoid autoplay hero video, distracting sliders, intrusive lead popups, and unnecessary motion.

Keep navigation short: Services, About, Service Areas, Contact, phone. Retain the mobile bottom call/estimate bar; test that it does not cover form controls, cookie choices, or content. Desktop observations do not substitute for testing the built site on a phone.

## Estimate form specification
Collect only what is needed to start a useful conversation: name, phone, service, city/ZIP. Make the description optional unless the team demonstrates it is operationally necessary. Preselect the service on service pages and keep that selection visible and editable.

Use a single column on mobile, persistent labels, phone-appropriate keyboard/autocomplete, helpful inline errors, and preserved values after failure. Keep SMS preferences optional and unchecked; an estimate request must not depend on marketing consent. Changes to required fields must update both client and server validation.

Use a specific submit label such as “Request My Free Estimate.” Explain who follows up and by which channel using verified operating practices. Do not promise an unconfirmed response time. Success should acknowledge receipt without claiming an appointment is booked. Keep a phone fallback for errors and urgent needs.

[Nielsen Norman Group's form guidance](https://www.nngroup.com/articles/web-form-design/) supports removing unnecessary fields, grouping labels clearly, and single-column flows. This supports a usability direction, not a numerical revenue forecast.

## Proof and copy rules
- Attribute IICRC qualifications to the correct person and discipline. Do not turn Isaac's existing credentials into an unsupported company-wide or mold-specific certification.
- Publish review quotes, source links, names/initials, dates, and rating totals only when verified and permitted. Do not extrapolate old counts.
- Say “free estimate” only for the service actually offered; clarify whether testing, specialist reports, or other work costs extra.
- Describe insurance assistance precisely if verified. Do not promise coverage, approval, waived deductibles, or insurer affiliation.
- A request is not a guaranteed booking. A phone click is not a completed call.
- Preserve useful local pages and redirects; avoid many near-identical doorway pages written only for search traffic.

## Measurement and acceptance
Track the funnel separately: relevant landing-page sessions → phone actions / accepted form requests → connected calls / CRM-verified leads → qualified leads → booked estimates → won jobs.

Retain landing page, service, campaign parameters and available click identifiers through the lead flow using the appropriate consent handling. Avoid putting names, phone numbers, or damage descriptions into analytics events or URLs. Deduplicate repeat submissions and calls where possible.

Report cost per qualified lead, lead-to-booking rate, and won-job value when available. Separate spam, duplicate inquiries, out-of-area requests, and wrong-service calls. Do not sum page-level unique counts into a site-wide visitor total.

Before rollout: verify mobile contact actions, field validation and failures, real CRM receipt, owner notifications, accessible controls, fast loading on a phone, and the main ad landing routes. Compare service/source cohorts over a useful time window; low traffic does not justify declaring a winner from a handful of inquiries. Make the clear-message/short-contact-path changes first, then evaluate evidence before further redesign.
