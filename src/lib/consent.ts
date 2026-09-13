export type ConsentChoice =
  | "accepted"
  | "rejected";

const STORAGE_KEY =
  "rahvar_cookie_consent_v1";

type ConsentWindow =
  typeof window & {
    dataLayer?: unknown[];
    gtag?: (
      ...args: unknown[]
    ) => void;
  };

function ensureGtag() {
  if (
    typeof window ===
    "undefined"
  ) {
    return null;
  }

  const analyticsWindow =
    window as ConsentWindow;

  analyticsWindow.dataLayer =
    analyticsWindow.dataLayer ||
    [];

  analyticsWindow.gtag =
    analyticsWindow.gtag ||
    function gtag(
      ...args: unknown[]
    ) {
      analyticsWindow.dataLayer?.push(
        args
      );
    };

  return analyticsWindow.gtag;
}

export function getStoredConsent():
  ConsentChoice | null {
  if (
    typeof window ===
    "undefined"
  ) {
    return null;
  }

  const value =
    window.localStorage.getItem(
      STORAGE_KEY
    );

  return value ===
      "accepted" ||
    value ===
      "rejected"
    ? value
    : null;
}

export function setStoredConsent(
  value: ConsentChoice
) {
  if (
    typeof window ===
    "undefined"
  ) {
    return;
  }

  window.localStorage.setItem(
    STORAGE_KEY,
    value
  );
}

export function setDefaultGoogleConsent() {
  const gtag =
    ensureGtag();

  if (!gtag) {
    return;
  }

  gtag(
    "consent",
    "default",
    {
      ad_storage:
        "denied",
      analytics_storage:
        "denied",
      ad_user_data:
        "denied",
      ad_personalization:
        "denied",
      wait_for_update:
        500,
    }
  );
}

export function updateGoogleConsent(
  choice: ConsentChoice
) {
  const gtag =
    ensureGtag();

  if (!gtag) {
    return;
  }

  const granted =
    choice ===
    "accepted";

  gtag(
    "consent",
    "update",
    {
      analytics_storage:
        granted
          ? "granted"
          : "denied",

      // RAHVAR does not currently run personalized advertising.
      // Keep ad-related consent denied even when analytics is accepted.
      ad_storage:
        "denied",
      ad_user_data:
        "denied",
      ad_personalization:
        "denied",
    }
  );
}

export function applyStoredConsent() {
  const choice =
    getStoredConsent();

  if (choice) {
    updateGoogleConsent(
      choice
    );
  }

  return choice;
}
