# From a visit to a restoration job

The business question is which sources produce booked work. Use the [job scorecard](weekly-job-scorecard.csv) for outcomes and [channel signals](weekly-channel-signals.csv) for activity, including missed calls. Both are intentionally blank. Copy the headers into a restricted client workbook. Keep records, caller information and deal values out of this repository.

## Fill the job scorecard

One row per unique combination of lead week, first known acquisition channel, primary service, job town and clean landing path. Use Monday–Sunday in America/New_York. Collect IDs privately, reconcile the underlying records, then enter only aggregate counts. Never add an “all” row to detail rows.

| Field | Definition and evidence |
| --- | --- |
| lead_week_start / as_of_date | Monday of first inquiry for that job / date this snapshot was reconciled. Keep the latest snapshot per group; do not sum successive snapshots. |
| channel | Paid search (documented ad source/click ID); Google Business Profile (tagged GBP website visit or attributable listing call); organic search (known unpaid search); referral; direct (known direct session); other. Leave unknown blank; absence of a tag does not establish direct. For conflicts, use the earliest reliably linked acquisition touch; do not infer channel from a later page. |
| service / town | One primary service and actual property town from intake. Use water, mold, fire, smoke, odor or trauma. Do not substitute the service advertised, IP location or mailing town for an unconfirmed job detail. |
| landing_path | First reliably linked on-site entry path, without query, fragment, phone or contact data. Blank for an offline inquiry or unknown visit. An internal click to Contact does not make Contact the landing page. |
| qualified_leads | Distinct GHL opportunities for an actual restoration need in the service area, confirmed by intake. Exclude spam, duplicates, vendor calls and unqualified inquiries. A call followed by a form about the same incident is one opportunity. A separate incident can be a different opportunity. |
| estimates_booked | Distinct qualified opportunities with a confirmed estimate appointment. A request is insufficient. Count once even if rescheduled; exclude canceled appointments with no replacement at snapshot time. |
| jobs_won / won_value_usd | Distinct qualified opportunities with an accepted job, and the summed approved contract value in USD, counted once per job. Not quotes, collections or profit. If any won value in a group is unknown, leave the total blank and flag the gap privately. |
| missed_calls (channel signals sheet) | Distinct unanswered inbound call IDs by call week from GHL/phone-provider disposition. Exclude outbound, internal/test calls and duplicate ring legs. Deduplicate shared provider/GHL records. A later callback does not erase a missed call. Report this operational measure by call date, not lead cohort. |

Every week: export the phone log and GHL opportunities; match repeat contacts against property and incident in the private CRM; assign the primary dimensions once. Reconcile unique qualified/booked/won counts and value against that cohort's GHL records. Backfill older cohorts when appointments or jobs close. Blank means unknown/unavailable; zero means the source covers the period and the count was checked. Qualified-to-booked rate = total booked / total qualified; win rate = total won / total qualified. Leave rates blank when the denominator is zero or missing.

## Read acquisition signals separately

| System | Enter in the channel signals sheet | Limit |
| --- | --- | --- |
| Search Console | Organic search clicks and impressions by page; inspect queries separately in GSC. | A search click is not a lead. Do not add query rows to page totals. |
| Google Business Profile | Profile website clicks and call-button interactions by profile/week. | Do not infer an answered call, an individual lead or the landing path from a profile total. |
| Ads / site analytics, when available | Google Ads clicks in Ads; sessions, phone_click, estimate_click and form_submit_success in site analytics. | Label system and metric separately. A person can generate several signals. A phone tap does not prove a call; an estimate click is not a submission. |
| GHL / phone provider | Missed inbound calls and, if needed, answered inbound calls from the call log. | Business outcomes come from reconciled opportunities. Do not sum missed calls and form events to estimate leads. |

For each signals row enter one native metric at one grain. Leave dimensions blank when the source cannot break down by them. Never mix overall totals and detail rows for the same metric/week. Keep raw exports private and compare platforms side by side. The website queues events locally; this batch installs no tag, imports no conversions and assumes no historical analytics data.

## What the site emits

- Phone and estimate actions record the event name and a placement label. Campaign IDs are for attribution, not event payloads. Never put personal information in campaign parameters.
- Internal acquisition links and the exact native GHL embed forward supported UTM/Google Ads identifiers. The embed adds the service slug on service pages. Forwarding a parameter is not proof the CRM stores it, and no first-touch identity is persisted by this change.
- A matching submit signal from the current GHL iframe window and origin queues one form_submit_success per listener. Resize, unrelated messages, receipt visits and repeats are not successes. Fields and returned payloads are not copied to analytics.
- Before importing any primary conversion into Ads: reconcile an authorized test with the vendor’s current event, CRM record and webhook/automation delivery. Decide whether form receipt or qualified lead is the primary bidding goal; never import multiple funnel stages as if each were a new customer.
