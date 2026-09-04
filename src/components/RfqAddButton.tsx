"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import {
  addRfqItem,
} from "@/lib/rfqBasket";

type Props = {
  locale: string;

  brand: string;
  model: string;

  size: string;
  pr: string;

  loadIndex?: string | null;
  speedRating?: string | null;
  rim?: string | null;

  treadDepthMm?: number | null;

  productRef: string;

  quantity?: number;

  compact?: boolean;
};

const text = {
  fa: {
    add:
      "افزودن به سبد استعلام",

    added:
      "به درخواست قیمت اضافه شد",

    basket:
      "مشاهده درخواست قیمت",
  },

  en: {
    add:
      "Add to Quote Basket",

    added:
      "Added to Quote Request",

    basket:
      "View Quote Request",
  },

  ar: {
    add:
      "إضافة إلى سلة طلب السعر",

    added:
      "تمت الإضافة إلى طلب السعر",

    basket:
      "عرض طلب السعر",
  },
};

export default function RfqAddButton({
  locale,
  brand,
  model,
  size,
  pr,
  loadIndex,
  speedRating,
  rim,
  treadDepthMm,
  productRef,
  quantity = 1,
  compact = false,
}: Props) {
  const language =
    locale === "en" ||
    locale === "ar"
      ? locale
      : "fa";

  const t =
    text[language];

  const [
    added,
    setAdded,
  ] =
    useState(false);

  const safeQuantity =
    Number.isFinite(quantity)
      ? Math.max(
          1,
          Math.floor(quantity)
        )
      : 1;

  useEffect(() => {
    setAdded(false);
  }, [
    productRef,
    safeQuantity,
  ]);

  function handleAdd() {
    addRfqItem({
      id:
        productRef,

      brand,
      model,
      size,
      pr,

      loadIndex:
        loadIndex || null,

      speedRating:
        speedRating ||
        null,

      rim:
        rim || null,

      treadDepthMm:
        treadDepthMm ??
        null,

      productRef,

      quantity:
        safeQuantity,
    });

    setAdded(true);
  }

  return (
    <div>
      <button
        type="button"
        onClick={
          handleAdd
        }
        className={`w-full rounded-xl font-black transition ${
          compact
            ? "min-h-[40px] px-3 py-2 text-[11px]"
            : "px-6 py-4"
        } ${
          added
            ? "bg-[#14757A] text-white"
            : "bg-[#F28C28] text-[#0E1B2A] hover:-translate-y-0.5 hover:bg-[#FF9B35]"
        }`}
      >
        {added
          ? `✓ ${t.added} (${safeQuantity})`
          : `+ ${t.add} (${safeQuantity})`}
      </button>

      {added && (
        <Link
          href={`/${language}/quote`}
          className={`flex w-full items-center justify-center rounded-xl font-black transition ${
            compact
              ? "mt-2 min-h-[38px] border border-[#0E1B2A]/10 bg-white px-3 py-2 text-[10px] text-[#0E1B2A] hover:bg-[#F7F4EE]"
              : "mt-3 border border-white/15 px-6 py-4 text-sm text-white hover:bg-white/10"
          }`}
        >
          {t.basket}
        </Link>
      )}
    </div>
  );
}
