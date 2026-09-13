import {getStoredConsent} from "@/lib/consent";

export type LeadAttribution = {
  source: string;
  medium: string;
  campaign: string;
  term: string;
  content: string;
  gclid: string;
  referrer: string;
  landingPage: string;
  currentPage: string;
};

const STORAGE_KEY = "rahvar_lead_attribution";

function emptyAttribution(): LeadAttribution {
  return {
    source: "",
    medium: "",
    campaign: "",
    term: "",
    content: "",
    gclid: "",
    referrer: "",
    landingPage: "",
    currentPage: "",
  };
}

export function captureLeadAttribution(): LeadAttribution {
  if (typeof window === "undefined") {
    return emptyAttribution();
  }

  const params = new URLSearchParams(window.location.search);

  const current: LeadAttribution = {
    source: params.get("utm_source") || "",
    medium: params.get("utm_medium") || "",
    campaign: params.get("utm_campaign") || "",
    term: params.get("utm_term") || "",
    content: params.get("utm_content") || "",
    gclid: params.get("gclid") || "",
    referrer: document.referrer || "",
    landingPage:
      `${window.location.pathname}${window.location.search}`,
    currentPage:
      `${window.location.pathname}${window.location.search}`,
  };

  try {
    const storedRaw = window.sessionStorage.getItem(STORAGE_KEY);

    if (storedRaw) {
      const stored = JSON.parse(storedRaw) as Partial<LeadAttribution>;

      return {
        ...current,
        ...stored,
        currentPage: current.currentPage,
      };
    }

    window.sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(current)
    );
  } catch {
    // Lead capture must never block the inquiry flow.
  }

  return current;
}

export function getLeadAttribution(): LeadAttribution {
  if (typeof window === "undefined") {
    return emptyAttribution();
  }

  const currentPage =
    `${window.location.pathname}${window.location.search}`;

  try {
    const storedRaw = window.sessionStorage.getItem(STORAGE_KEY);

    if (storedRaw) {
      const stored = JSON.parse(storedRaw) as Partial<LeadAttribution>;

      return {
        ...emptyAttribution(),
        ...stored,
        currentPage,
      };
    }
  } catch {
    // Fall back to a fresh capture.
  }

  return {
    ...captureLeadAttribution(),
    currentPage,
  };
}

type AnalyticsWindow =
  typeof window & {
    dataLayer?: unknown[];
    gtag?: (
      ...args: unknown[]
    ) => void;
  };

function sendAnalyticsEvent(
  name: string,
  params: Record<
    string,
    string | number | boolean
  >
) {
  if (
    typeof window ===
      "undefined" ||
    getStoredConsent() !==
      "accepted"
  ) {
    return;
  }

  const analyticsWindow =
    window as AnalyticsWindow;

  if (
    analyticsWindow.gtag
  ) {
    analyticsWindow.gtag(
      "event",
      name,
      params
    );

    return;
  }

  analyticsWindow.dataLayer =
    analyticsWindow.dataLayer ||
    [];

  analyticsWindow.dataLayer.push({
    event: name,
    ...params,
  });
}

function currentAnalyticsContext() {
  const attribution =
    getLeadAttribution();

  return {
    page_path:
      typeof window !==
      "undefined"
        ? `${window.location.pathname}${window.location.search}`
        : "",
    lead_source:
      attribution.source,
    lead_medium:
      attribution.medium,
    lead_campaign:
      attribution.campaign,
  };
}

export function trackLeadConversion(details?: {
  type?: string;
  locale?: string;
  product?: string;
}) {
  if (
    typeof window ===
    "undefined"
  ) {
    return;
  }

  const leadType =
    details?.type ||
    "inquiry";

  const context =
    currentAnalyticsContext();

  const params = {
    lead_type:
      leadType,
    locale:
      details?.locale || "",
    product:
      details?.product || "",
    ...context,
  };

  // GA4 recommended lead event.
  sendAnalyticsEvent(
    "generate_lead",
    params
  );

  // More specific operational events for reporting.
  sendAnalyticsEvent(
    leadType ===
      "multi_product_rfq"
      ? "rfq_submit"
      : "contact_submit",
    params
  );

  if (
    window.location.pathname.includes(
      "/wholesale"
    )
  ) {
    sendAnalyticsEvent(
      "wholesale_lead",
      params
    );
  }
}

export function trackContactIntent(details: {
  method:
    | "phone"
    | "whatsapp"
    | "email";
  contact?: string;
  locale?: string;
}) {
  if (
    typeof window ===
    "undefined"
  ) {
    return;
  }

  sendAnalyticsEvent(
    "contact_click",
    {
      method:
        details.method,
      contact:
        details.contact || "",
      locale:
        details.locale || "",
      ...currentAnalyticsContext(),
    }
  );
}
