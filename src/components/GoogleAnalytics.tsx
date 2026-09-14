"use client";

import Script from "next/script";
import {
  useEffect,
  useRef,
  useState,
} from "react";
import {
  usePathname,
} from "next/navigation";

import {
  getStoredConsent,
  updateGoogleConsent,
} from "@/lib/consent";

type AnalyticsWindow =
  typeof window & {
    dataLayer?: unknown[];
    gtag?: (
      ...args: unknown[]
    ) => void;
  };

type ConsentChangedEvent =
  CustomEvent<{
    choice:
      | "accepted"
      | "rejected";
  }>;

function pageLocation() {
  if (
    typeof window ===
    "undefined"
  ) {
    return "";
  }

  return (
    window.location.origin +
    window.location.pathname +
    window.location.search
  );
}

function sendPageView() {
  if (
    typeof window ===
    "undefined"
  ) {
    return;
  }

  const analyticsWindow =
    window as AnalyticsWindow;

  analyticsWindow.gtag?.(
    "event",
    "page_view",
    {
      page_title:
        document.title,
      page_location:
        pageLocation(),
      page_path:
        `${window.location.pathname}${window.location.search}`,
    }
  );
}

export default function GoogleAnalytics() {
  const measurementId =
    process.env
      .NEXT_PUBLIC_GA_MEASUREMENT_ID;

  const pathname =
    usePathname();

  const initialized =
    useRef(false);

  const [
    analyticsAllowed,
    setAnalyticsAllowed,
  ] = useState(false);

  useEffect(() => {
    if (
      !measurementId ||
      typeof window ===
        "undefined"
    ) {
      return;
    }

    const analyticsWindow =
      window as AnalyticsWindow;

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

    const stored =
      getStoredConsent();

    if (stored) {
      updateGoogleConsent(
        stored
      );
    }

    setAnalyticsAllowed(
      stored === "accepted"
    );

    if (
      !initialized.current
    ) {
      analyticsWindow.gtag(
        "js",
        new Date()
      );

      analyticsWindow.gtag(
        "config",
        measurementId,
        {
          send_page_view:
            false,
          anonymize_ip:
            true,
        }
      );

      initialized.current =
        true;
    }

    function onConsentChanged(
      event: Event
    ) {
      const customEvent =
        event as ConsentChangedEvent;

      const choice =
        customEvent.detail
          ?.choice;

      if (
        choice !== "accepted" &&
        choice !== "rejected"
      ) {
        return;
      }

      updateGoogleConsent(
        choice
      );

      const granted =
        choice === "accepted";

      setAnalyticsAllowed(
        granted
      );

      // Do not send a page view here.
      // analyticsAllowed changes below and the page-view effect
      // sends exactly one page_view for the current route.
    }

    window.addEventListener(
      "rahvar-consent-changed",
      onConsentChanged
    );

    return () => {
      window.removeEventListener(
        "rahvar-consent-changed",
        onConsentChanged
      );
    };
  }, [
    measurementId,
  ]);

  useEffect(() => {
    if (
      !measurementId ||
      !analyticsAllowed ||
      !initialized.current
    ) {
      return;
    }

    sendPageView();
  }, [
    measurementId,
    pathname,
    analyticsAllowed,
  ]);

  if (!measurementId) {
    return null;
  }

  return (
    <Script
      id="rahvar-ga4-library"
      src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      strategy="afterInteractive"
    />
  );
}
