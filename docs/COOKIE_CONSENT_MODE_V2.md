# RAHVAR TIRE — Cookie Consent + Google Consent Mode v2

## Behavior

Before a visitor chooses:
- `analytics_storage = denied`
- `ad_storage = denied`
- `ad_user_data = denied`
- `ad_personalization = denied`
- GA4 library is not loaded

If visitor accepts analytics:
- `analytics_storage = granted`
- ad-related consent remains denied
- GA4 library loads
- page views and configured conversion events can be sent

If visitor rejects:
- analytics remains disabled
- Google Analytics library is not loaded
- no RAHVAR GA4 conversion events are sent

## Why ad consent remains denied

RAHVAR currently uses Google Analytics, not personalized Google advertising.
There is no reason to request unnecessary ad-personalization permission.

This is more privacy-preserving and easier to explain to visitors.

If Google Ads is added later, review the consent design before changing these states.

## Languages

The consent banner supports:
- Persian
- English
- Arabic

Locale is inferred from `/fa`, `/en`, `/ar`.

## Visitor choice

Choice is stored in localStorage:

`rahvar_cookie_consent_v1`

A small "Privacy settings" control remains available so the visitor can reopen
the banner and change their choice.

## Vercel

Required public config:

`NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX`

This Measurement ID is not a secret.

## Google test

After deployment:

1. Open the site in a private/incognito window.
2. Before clicking Accept, GA4 should not load/send site analytics.
3. Click Accept analytics.
4. Open GA4 Realtime.
5. Confirm `page_view`.
6. Submit a test inquiry.
7. Confirm `generate_lead` and `contact_submit`.
8. In Google's Consent Mode setup, use "Test your consent signals" on the deployed site.

## Privacy note

This implementation is a technical consent mechanism, not legal advice.
Keep your privacy/cookie notice aligned with the actual technologies used.
