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
  setDefaultGoogleConsent,
  updateGoogleConsent,
} from "@/lib/consent";

type AnalyticsWindow =
  typeof window & {
    dataLayer?: unknown[];
    gtag?: (
      ...args: unknown[]
    ) => void;
  };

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

export default function GoogleAnalytics() {
  const measurementId =
    process.env
      .NEXT_PUBLIC_GA_MEASUREMENT_ID;

  const pathname =
    usePathname();

  const initialized =
    useRef(false);

  const [
    consentGranted,
    setConsentGranted,
  ] = useState(false);

  useEffect(() => {
    setDefaultGoogleConsent();

    const choice =
      getStoredConsent();

    if (
      choice ===
      "accepted"
    ) {
      updateGoogleConsent(
        "accepted"
      );
      setConsentGranted(
        true
      );
    }

    function onGranted() {
      updateGoogleConsent(
        "accepted"
      );
      setConsentGranted(
        true
      );
    }

    window.addEventListener(
      "rahvar-consent-granted",
      onGranted
    );

    return () => {
      window.removeEventListener(
        "rahvar-consent-granted",
        onGranted
      );
    };
  }, []);

  useEffect(() => {
    if (
      !measurementId ||
      !consentGranted ||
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

    analyticsWindow.gtag(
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
  }, [
    measurementId,
    pathname,
    consentGranted,
  ]);

  if (
    !measurementId ||
    !consentGranted
  ) {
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
