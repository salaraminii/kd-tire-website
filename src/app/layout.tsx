import "./globals.css";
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
      <body>
        {children}
        <GoogleAnalytics />
        <CookieConsent />
      </body>
    </html>
  );
}