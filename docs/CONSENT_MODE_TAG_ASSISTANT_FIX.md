# RAHVAR TIRE — Consent Mode / Tag Assistant Fix

This patch changes the Google tag integration so Tag Assistant can detect the site
while consent is still respected.

## Before consent

The Google tag is available for Consent Mode diagnostics, but consent defaults are:

- analytics_storage = denied
- ad_storage = denied
- ad_user_data = denied
- ad_personalization = denied

RAHVAR does not send its custom GA4 lead events before analytics consent.

## After Accept analytics

- analytics_storage = granted
- ad_storage = denied
- ad_user_data = denied
- ad_personalization = denied

Page views and RAHVAR conversion events may then be measured.

## After Reject

All four consent signals remain denied.

If a visitor previously accepted and later changes the choice to Reject,
the client now immediately updates analytics consent and stops RAHVAR page-view
tracking on later client-side navigations.

## Why this fixes Tag Assistant

The older implementation did not load the Google tag at all until the visitor
accepted analytics. Tag Assistant therefore reported "0 Google tags found".

The corrected implementation loads the Google tag while setting Google Consent Mode
defaults before tag configuration, allowing Tag Assistant to inspect the consent state.

## Test

1. Deploy this patch.
2. Open Tag Assistant.
3. Connect to:
   https://kd-tire-website.vercel.app/en
4. Before accepting analytics, verify denied consent.
5. Click Accept analytics.
6. Verify analytics_storage becomes granted.
7. Verify ad_storage, ad_user_data and ad_personalization remain denied.
