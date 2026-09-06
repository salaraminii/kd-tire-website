import type {
  Metadata,
} from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RfqBasket from "@/components/RfqBasket";

import type {
  TireLocale,
} from "@/data/tires";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

function getLocale(
  locale: string
): TireLocale {
  return locale === "en" ||
    locale === "ar"
    ? locale
    : "fa";
}

export const metadata:
  Metadata = {
  title: {
    absolute:
      "Wholesale Quote Request | RAHVAR TIRE",
  },

  robots: {
    index: false,
    follow: true,
  },
};

export default async function QuotePage({
  params,
}: Props) {
  const {locale} =
    await params;

  const currentLocale =
    getLocale(locale);

  return (
    <main className="min-h-screen bg-[#F7F4EE] text-[#0E1B2A]">

      <Header />

      <RfqBasket
        locale={
          currentLocale
        }
      />

      <Footer
        locale={
          currentLocale
        }
      />

    </main>
  );
}