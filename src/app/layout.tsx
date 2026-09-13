import "./globals.css";
import Script from "next/script";
import {Manrope, Vazirmatn} from "next/font/google";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import CookieConsent from "@/components/CookieConsent";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${manrope.variable} ${vazirmatn.variable}`}>
      <head>
        <Script
          id="rahvar-consent-bootstrap"
          strategy="beforeInteractive"
        >
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function(){dataLayer.push(arguments);};

            gtag('consent', 'default', {
              analytics_storage: 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              wait_for_update: 500
            });

            try {
              var savedConsent = localStorage.getItem('rahvar_cookie_consent_v1');

              if (savedConsent === 'accepted') {
                gtag('consent', 'update', {
                  analytics_storage: 'granted',
                  ad_storage: 'denied',
                  ad_user_data: 'denied',
                  ad_personalization: 'denied'
                });
              }

              if (savedConsent === 'rejected') {
                gtag('consent', 'update', {
                  analytics_storage: 'denied',
                  ad_storage: 'denied',
                  ad_user_data: 'denied',
                  ad_personalization: 'denied'
                });
              }
            } catch (_) {}
          `}
        </Script>
      </head>
      <body>
        {children}
        <GoogleAnalytics />
        <CookieConsent />
      </body>
    </html>
  );
}