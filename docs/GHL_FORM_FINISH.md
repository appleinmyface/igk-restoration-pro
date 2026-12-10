# Native GHL form — completed December 10, 2026

Updated the existing Website Form `Qz2uo54Os6ieFxPWa930` in GHL and verified the public widget after saving.

- Title: “Request a free estimate”.
- Message label: “How can we help?”; placeholder: “Tell us what happened and where you need help.”
- Button: “Request my free estimate”, orange background with navy text at 16px.
- Inter/Arial typography, 16px fields, 14px labels, normal-weight 12px consent text, 10px field corners.
- Preserved form ID, field mappings, required fields, both optional consent checkboxes and their wording, and existing submission settings.

## Remaining delivery verification

- On-submit setting is Redirect to URL: `{{ custom_values.company_website_link }}/thank-you`. Verify the custom value resolves to the intended published domain before launch. It was not changed because it is shared with the existing site.
- The form's built-in Email notification and Auto responder switches are off. This does not prove separate workflows are off. Verify the existing form-triggered workflow, recipient and CRM contact creation with a controlled test.
- Create Conversation on Submission is off. No automation settings were changed.
- No live test lead or outbound notification was sent. CRM/workflow delivery is not yet confirmed.
- Public desktop appearance was verified. Check mobile in the embedded site and resizing after route changes before launch.
