"use client";

import {useRouter} from "next/navigation";

type Props = {
  locale: string;

  brand: string;
  model: string;
  size: string;

  pr?: string | null;
  loadIndex?: string | null;
  speedRating?: string | null;
  rim?: string | null;
  treadDepthMm?: number | null;

  productRef?: string | null;

  label: string;
};

export default function ProductQuoteButton({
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
  label,
}: Props) {
  const router = useRouter();

  function handleClick() {
    const params = new URLSearchParams();

    params.set("brand", brand);
    params.set("model", model);
    params.set("size", size);

    if (pr) {
      params.set("pr", pr);
    }

    if (loadIndex) {
      params.set(
        "loadIndex",
        loadIndex
      );
    }

    if (speedRating) {
      params.set(
        "speedRating",
        speedRating
      );
    }

    if (rim) {
      params.set("rim", rim);
    }

    if (
      treadDepthMm !== null &&
      treadDepthMm !== undefined
    ) {
      params.set(
        "treadDepth",
        String(treadDepthMm)
      );
    }

    if (productRef) {
      params.set(
        "productRef",
        productRef
      );
    }

    router.push(
      `/${locale}/contact?${params.toString()}#contact`
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="w-full rounded-xl bg-[#F28C28] px-6 py-4 font-black text-[#0E1B2A] transition hover:-translate-y-0.5 hover:bg-[#FF9B35]"
    >
      {label}
    </button>
  );
}