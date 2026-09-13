# RAHVAR TIRE — GA4 & Conversion Tracking

## What this implementation adds

The site now supports GA4 only when this public configuration variable exists:

`NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX`

This is a Measurement ID, not a secret.

No analytics script is loaded when the variable is absent.

## Events

### `page_view`
Sent on initial client load and App Router navigation.

Parameters:
- `page_title`
- `page_location`
- `page_path`

### `generate_lead`
GA4 recommended lead event.

Sent only after the inquiry API returns success.

Parameters:
- `lead_type`
- `locale`
- `product`
- `page_path`
- `lead_source`
- `lead_medium`
- `lead_campaign`

No buyer name, email, phone number, or message is sent to GA4.

### `contact_submit`
Sent after successful normal/single-product inquiry submission.

### `rfq_submit`
Sent after successful multi-product RFQ submission.

### `wholesale_lead`
Sent when a successful inquiry/RFQ occurs from a `/wholesale` page.

### `contact_click`
Sent when a visitor intentionally clicks:
- phone
- WhatsApp
- email

Parameters include method, contact label, locale, current page and campaign attribution.
No phone number or email address is sent as an event parameter.

## Attribution

Existing session-based lead attribution remains active:
- `utm_source`
- `utm_medium`
- `utm_campaign`
- `utm_term`
- `utm_content`
- `gclid`
- referrer
- landing page
- current page

The full attribution is still sent with the RFQ/inquiry email.
GA4 receives only source, medium and campaign for lead events.

## GA4 setup

1. Create a GA4 property and Web data stream for RAHVAR TIRE.
2. Copy the Measurement ID, for example:
   `G-ABC1234567`
3. In Vercel add:
   - Type: Config
   - Key: `NEXT_PUBLIC_GA_MEASUREMENT_ID`
   - Value: your `G-...` Measurement ID
   - Environments: Production and Preview if desired
4. Redeploy.
5. Open GA4 → Realtime and visit the website.
6. Submit one test inquiry and one RFQ.
7. Confirm events:
   - `page_view`
   - `generate_lead`
   - `contact_submit`
   - `rfq_submit`
   - `wholesale_lead` when applicable
   - `contact_click`

## Key events / conversions

In GA4 Admin, mark these as Key events after they appear:

Primary:
- `generate_lead`

Recommended secondary:
- `rfq_submit`

Optional:
- `contact_click`

Do not mark every event as a conversion/key event or reporting becomes noisy.

## Privacy

This implementation intentionally does NOT send:
- name
- email
- phone number
- RFQ message
- exact contact phone/email

to Google Analytics.

Review your cookie/privacy obligations before enabling analytics in jurisdictions
where prior consent is required. A consent banner / Consent Mode can be added as a
separate phase if needed.

## Future upgrade

When Google Ads is used:
- link GA4 to Google Ads,
- import `generate_lead` as a conversion,
- preserve `gclid`,
- later add enhanced conversions only if a compliant consent/privacy setup is in place.
