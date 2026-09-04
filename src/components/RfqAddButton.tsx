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
};

const text = {
  fa: {
    add:
      "افزودن به درخواست قیمت",

    added:
      "به درخواست قیمت اضافه شد",

    basket:
      "مشاهده درخواست قیمت",
  },

  en: {
    add:
      "Add to Quote Request",

    added:
      "Added to Quote Request",

    basket:
      "View Quote Request",
  },

  ar: {
    add:
      "إضافة إلى طلب السعر",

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
        className={`w-full rounded-xl px-6 py-4 font-black transition ${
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
          className="mt-3 flex w-full items-center justify-center rounded-xl border border-white/15 px-6 py-4 text-sm font-black text-white transition hover:bg-white/10"
        >
          {t.basket}
        </Link>
      )}
    </div>
  );
}
