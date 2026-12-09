# Finish the existing GHL form's appearance

The website cannot style the inside of a cross-origin iframe. These changes must be applied to the existing GHL Website Form, ID `Qz2uo54Os6ieFxPWa930`. Keep this ID and all connected workflows.

1. Open that form in GHL's form builder. Use Inter for headings, fields, labels, placeholders, and consent copy. Use normal body weight, with semibold labels. Set consent copy to 12px with comfortable line spacing; preserve its wording and optional checkbox behavior.
2. Replace the heavy all-caps title with “Request a free estimate” in sentence case, or remove the internal title since the website already provides one.
3. Replace the message placeholder with “Tell us what happened and where you need help.” Remove the literal `**` characters. Do not add response-time promises.
4. Change the submit label from “SEND” to “Request my free estimate.”
5. Apply `docs/ghl-form-theme.css` in the form's Custom CSS settings. Check the submit button's own style settings if the builder uses a different button selector.
6. Preserve field mappings, required settings, consent text, form ID, tracking, notification workflows, and confirmation behavior.
7. Preview on mobile and desktop. Confirm labels, fields, consent, submit button, and validation errors are visible without horizontal scrolling. Then publish the form's styling changes.

Status: prepared, not applied. No signed-in GHL editor is available in the current connected browser. Website wrapper improvements are implemented separately. A test submission is still needed to verify CRM/workflow delivery; no live lead has been submitted by this update.
