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

export function trackLeadConversion(details?: {
  type?: string;
  locale?: string;
  product?: string;
}) {
  if (typeof window === "undefined") {
    return;
  }

  const analyticsWindow = window as typeof window & {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  };

  const eventData = {
    event: "generate_lead",
    lead_type: details?.type || "inquiry",
    locale: details?.locale || "",
    product: details?.product || "",
  };

  analyticsWindow.dataLayer?.push(eventData);

  analyticsWindow.gtag?.(
    "event",
    "generate_lead",
    {
      lead_type: eventData.lead_type,
      locale: eventData.locale,
      product: eventData.product,
    }
  );
}
