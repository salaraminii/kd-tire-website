"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import {
  getRfqBasket,
} from "@/lib/rfqBasket";

type Props = {
  locale: string;
  compact?: boolean;
  onClick?: () => void;
};

const text = {
  fa: {
    label:
      "درخواست قیمت",
  },

  en: {
    label:
      "Quote",
  },

  ar: {
    label:
      "طلب سعر",
  },
};

export default function RfqHeaderButton({
  locale,
  compact = false,
  onClick,
}: Props) {
  const language =
    locale === "en" ||
    locale === "ar"
      ? locale
      : "fa";

  const t =
    text[language];

  const [
    count,
    setCount,
  ] =
    useState(0);

  useEffect(() => {
    function updateCount() {
      const items =
        getRfqBasket();

      setCount(
        items.length
      );
    }

    updateCount();

    window.addEventListener(
      "kd:rfq-basket-change",
      updateCount
    );

    window.addEventListener(
      "storage",
      updateCount
    );

    return () => {
      window.removeEventListener(
        "kd:rfq-basket-change",
        updateCount
      );

      window.removeEventListener(
        "storage",
        updateCount
      );
    };
  }, []);

  if (compact) {
    return (
      <Link
        href={`/${language}/quote`}
        onClick={onClick}
        className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white/10"
        aria-label={t.label}
      >
        <span className="text-lg">
          ↗
        </span>

        {count > 0 && (
          <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#F28C28] px-1.5 text-[11px] font-black text-[#0E1B2A] shadow-lg">
            {count > 99
              ? "99+"
              : count}
          </span>
        )}
      </Link>
    );
  }

  return (
    <Link
      href={`/${language}/quote`}
      onClick={onClick}
      className="relative inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-black text-white transition hover:border-[#F28C28] hover:bg-white/10"
    >
      <span>
        {t.label}
      </span>

      <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#F28C28] px-1.5 text-[11px] font-black text-[#0E1B2A]">
        {count}
      </span>
    </Link>
  );
}