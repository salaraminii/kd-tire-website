"use client";

import {
  useMemo,
  useState,
} from "react";

import Link from "next/link";
import {useRouter} from "next/navigation";

import type {
  TireLocale,
} from "@/data/tires";

type Props = {
  locale: TireLocale;
};

type ContainerType =
  | "20FT"
  | "40HQ";

const commonSizes = [
  "315/80R22.5",
  "385/65R22.5",
  "295/80R22.5",
  "12R22.5",
  "13R22.5",
];

const text = {
  fa: {
    eyebrow:
      "ابزار سفارش عمده",

    title:
      "محاسبه تعداد کانتینر",

    description:
      "تعداد لاستیک مورد نیاز و ظرفیت تأییدشده هر کانتینر را وارد کنید تا تعداد کانتینرهای مورد نیاز و ظرفیت باقی‌مانده محاسبه شود.",

    container:
      "نوع کانتینر",

    size:
      "سایز لاستیک",

    customSize:
      "سایز دیگر",

    quantity:
      "تعداد مورد نیاز",

    capacity:
      "ظرفیت تأییدشده کانتینر",

    capacityHelp:
      "این عدد را براساس اطلاعات Supplier یا Packing List وارد کنید.",

    result:
      "نتیجه سفارش",

    requiredContainers:
      "کانتینر مورد نیاز",

    fullContainers:
      "کانتینر کامل",

    lastContainer:
      "تعداد در کانتینر آخر",

    freeCapacity:
      "ظرفیت خالی کانتینر آخر",

    utilization:
      "درصد استفاده از کانتینر آخر",

    totalCapacity:
      "ظرفیت کل رزرو شده",

    quote:
      "انتقال نتیجه به درخواست قیمت",

    catalogue:
      "مشاهده کاتالوگ",

    warningTitle:
      "توجه",

    warning:
      "این ابزار ظرفیت کانتینر را حدس نمی‌زند. ظرفیت واقعی باید توسط کارخانه، Supplier یا Freight Forwarder تأیید شود.",

    invalid:
      "لطفاً تعداد و ظرفیت معتبر وارد کنید.",

    pcs:
      "حلقه",

    containerUnit:
      "کانتینر",
  },

  en: {
    eyebrow:
      "Wholesale Planning Tool",

    title:
      "Container Quantity Calculator",

    description:
      "Enter the required tire quantity and supplier-confirmed container capacity to calculate the number of containers and remaining capacity.",

    container:
      "Container Type",

    size:
      "Tire Size",

    customSize:
      "Other Size",

    quantity:
      "Required Quantity",

    capacity:
      "Confirmed Container Capacity",

    capacityHelp:
      "Use the loading quantity confirmed by your supplier or packing list.",

    result:
      "Order Result",

    requiredContainers:
      "Containers Required",

    fullContainers:
      "Full Containers",

    lastContainer:
      "Tires in Last Container",

    freeCapacity:
      "Free Capacity in Last Container",

    utilization:
      "Last Container Utilization",

    totalCapacity:
      "Total Reserved Capacity",

    quote:
      "Send Result to Quote Request",

    catalogue:
      "View Catalogue",

    warningTitle:
      "Important",

    warning:
      "This tool does not guess container capacity. Actual loading quantity should be confirmed by the manufacturer, supplier or freight forwarder.",

    invalid:
      "Please enter a valid quantity and container capacity.",

    pcs:
      "tires",

    containerUnit:
      "containers",
  },

  ar: {
    eyebrow:
      "أداة تخطيط طلبات الجملة",

    title:
      "حاسبة عدد الحاويات",

    description:
      "أدخل عدد الإطارات المطلوب والسعة المؤكدة للحاوية لحساب عدد الحاويات والسعة المتبقية.",

    container:
      "نوع الحاوية",

    size:
      "مقاس الإطار",

    customSize:
      "مقاس آخر",

    quantity:
      "الكمية المطلوبة",

    capacity:
      "السعة المؤكدة للحاوية",

    capacityHelp:
      "استخدم الكمية المؤكدة من المورد أو قائمة التعبئة.",

    result:
      "نتيجة الطلب",

    requiredContainers:
      "عدد الحاويات المطلوبة",

    fullContainers:
      "حاويات كاملة",

    lastContainer:
      "الإطارات في الحاوية الأخيرة",

    freeCapacity:
      "السعة الفارغة في الحاوية الأخيرة",

    utilization:
      "نسبة استخدام الحاوية الأخيرة",

    totalCapacity:
      "إجمالي السعة المحجوزة",

    quote:
      "إرسال النتيجة إلى طلب السعر",

    catalogue:
      "عرض الكتالوج",

    warningTitle:
      "مهم",

    warning:
      "هذه الأداة لا تخمّن سعة الحاوية. يجب تأكيد كمية التحميل من المصنع أو المورد أو شركة الشحن.",

    invalid:
      "يرجى إدخال كمية وسعة صحيحة.",

    pcs:
      "إطار",

    containerUnit:
      "حاوية",
  },
};

export default function ContainerCalculator({
  locale,
}: Props) {
  const t =
    text[locale];

  const router =
    useRouter();

  const [
    containerType,
    setContainerType,
  ] =
    useState<ContainerType>(
      "40HQ"
    );

  const [
    selectedSize,
    setSelectedSize,
  ] =
    useState(
      commonSizes[0]
    );

  const [
    customSize,
    setCustomSize,
  ] =
    useState("");

  const [
    quantity,
    setQuantity,
  ] =
    useState("");

  const [
    capacity,
    setCapacity,
  ] =
    useState("");

  const finalSize =
    selectedSize ===
    "custom"
      ? customSize.trim()
      : selectedSize;

  const calculation =
    useMemo(() => {
      const qty =
        Number(quantity);

      const cap =
        Number(capacity);

      if (
        !Number.isFinite(qty) ||
        !Number.isFinite(cap) ||
        qty <= 0 ||
        cap <= 0
      ) {
        return null;
      }

      const safeQty =
        Math.floor(qty);

      const safeCapacity =
        Math.floor(cap);

      const containersRequired =
        Math.ceil(
          safeQty /
            safeCapacity
        );

      const fullContainers =
        Math.floor(
          safeQty /
            safeCapacity
        );

      const remainder =
        safeQty %
        safeCapacity;

      const tiresInLastContainer =
        remainder === 0
          ? safeCapacity
          : remainder;

      const freeCapacity =
        remainder === 0
          ? 0
          : safeCapacity -
            remainder;

      const utilization =
        remainder === 0
          ? 100
          : (remainder /
              safeCapacity) *
            100;

      const totalReservedCapacity =
        containersRequired *
        safeCapacity;

      return {
        quantity:
          safeQty,

        capacity:
          safeCapacity,

        containersRequired,

        fullContainers:
          remainder === 0
            ? containersRequired
            : fullContainers,

        tiresInLastContainer,

        freeCapacity,

        utilization,

        totalReservedCapacity,
      };
    }, [
      quantity,
      capacity,
    ]);

  function sendToQuote() {
    if (
      !calculation ||
      !finalSize
    ) {
      return;
    }

    const params =
      new URLSearchParams();

    params.set(
      "containerType",
      containerType
    );

    params.set(
      "size",
      finalSize
    );

    params.set(
      "quantity",
      String(
        calculation.quantity
      )
    );

    params.set(
      "capacity",
      String(
        calculation.capacity
      )
    );

    params.set(
      "containers",
      String(
        calculation.containersRequired
      )
    );

    params.set(
      "fullContainers",
      String(
        calculation.fullContainers
      )
    );

    params.set(
      "lastContainerQty",
      String(
        calculation.tiresInLastContainer
      )
    );

    params.set(
      "freeCapacity",
      String(
        calculation.freeCapacity
      )
    );

    params.set(
      "utilization",
      calculation.utilization.toFixed(
        1
      )
    );

    router.push(
      `/${locale}/quote?${params.toString()}`
    );
  }

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-[#0E1B2A]/10 bg-white px-3.5 py-2.5 text-sm font-bold text-[#0E1B2A] outline-none transition focus:border-[#F28C28] focus:ring-4 focus:ring-[#F28C28]/10";

  return (
    <section className="bg-[#F7F4EE] pb-9 pt-[82px] md:pb-12 md:pt-[88px]">

      <div className="mx-auto max-w-7xl px-6">

        <div className="max-w-3xl">

          <p className="text-[11px] font-black tracking-[0.12em] text-[#14757A]">
            {t.eyebrow}
          </p>

          <h1 className="mt-1.5 text-3xl font-black leading-tight md:text-[44px]">
            {t.title}
          </h1>

          <p className="mt-2.5 max-w-2xl text-sm leading-7 text-[#52606D] md:text-[15px]">
            {t.description}
          </p>

        </div>

        <div className="mt-6 grid gap-4 xl:grid-cols-[0.92fr_1.08fr]">

          <div className="rounded-[20px] border border-black/5 bg-white p-4.5 shadow-[0_12px_36px_rgba(14,27,42,0.06)] md:p-5">

            <div>

              <p className="text-sm font-black">
                {t.container}
              </p>

              <div className="mt-2.5 grid grid-cols-2 gap-2">

                {(
                  [
                    "20FT",
                    "40HQ",
                  ] as ContainerType[]
                ).map(
                  (type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() =>
                        setContainerType(
                          type
                        )
                      }
                      className={`rounded-xl border px-4 py-2.5 text-sm font-black transition ${
                        containerType ===
                        type
                          ? "border-[#F28C28] bg-[#F28C28] text-[#0E1B2A]"
                          : "border-[#0E1B2A]/10 bg-[#F7F4EE] hover:border-[#F28C28]"
                      }`}
                    >
                      {type}
                    </button>
                  )
                )}

              </div>

            </div>

            <label className="mt-4 block text-xs font-black">

              {t.size}

              <select
                value={
                  selectedSize
                }
                onChange={(
                  event
                ) =>
                  setSelectedSize(
                    event.target
                      .value
                  )
                }
                dir="ltr"
                className={
                  inputClass
                }
              >

                {commonSizes.map(
                  (size) => (
                    <option
                      key={size}
                      value={size}
                    >
                      {size}
                    </option>
                  )
                )}

                <option value="custom">
                  {t.customSize}
                </option>

              </select>

            </label>

            {selectedSize ===
              "custom" && (
              <label className="mt-3.5 block text-sm font-black">

                {t.customSize}

                <input
                  value={
                    customSize
                  }
                  onChange={(
                    event
                  ) =>
                    setCustomSize(
                      event.target
                        .value
                    )
                  }
                  dir="ltr"
                  className={
                    inputClass
                  }
                  placeholder="e.g. 11R22.5"
                />

              </label>
            )}

            <label className="mt-5 block text-sm font-black">

              {t.quantity}

              <input
                type="number"
                min="1"
                step="1"
                value={
                  quantity
                }
                onChange={(
                  event
                ) =>
                  setQuantity(
                    event.target
                      .value
                  )
                }
                dir="ltr"
                className={
                  inputClass
                }
                placeholder="240"
              />

            </label>

            <label className="mt-5 block text-sm font-black">

              {t.capacity}

              <input
                type="number"
                min="1"
                step="1"
                value={
                  capacity
                }
                onChange={(
                  event
                ) =>
                  setCapacity(
                    event.target
                      .value
                  )
                }
                dir="ltr"
                className={
                  inputClass
                }
                placeholder="e.g. supplier confirmed quantity"
              />

              <span className="mt-2 block text-xs leading-6 text-[#52606D]">
                {t.capacityHelp}
              </span>

            </label>

            <div className="mt-4 rounded-xl border border-[#F28C28]/20 bg-[#FFF7EC] p-3">

              <p className="font-black text-[#0E1B2A]">
                {t.warningTitle}
              </p>

              <p className="mt-1.5 text-xs leading-6 text-[#52606D]">
                {t.warning}
              </p>

            </div>

          </div>

          <div className="rounded-[20px] bg-[#0E1B2A] p-4.5 text-white shadow-[0_18px_48px_rgba(14,27,42,0.14)] md:p-5">

            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

              <div>

                <p className="text-sm font-black text-[#F28C28]">
                  {t.result}
                </p>

                <h2 className="mt-1.5 text-[26px] font-black md:text-[32px]">
                  {finalSize || "—"}
                </h2>

                <p
                  dir="ltr"
                  className="mt-2 text-left text-white/60"
                >
                  {containerType}
                </p>

              </div>

              {calculation && (
                <div className="rounded-xl bg-[#F28C28] px-4 py-2.5 text-center text-[#0E1B2A]">

                  <p className="text-2xl font-black">
                    {
                      calculation.containersRequired
                    }
                  </p>

                  <p className="mt-1 text-xs font-black">
                    {t.containerUnit}
                  </p>

                </div>
              )}

            </div>

            {!calculation ? (
              <div className="mt-4 flex min-h-[120px] items-center justify-center rounded-[16px] border border-dashed border-white/15 bg-white/[0.03] p-4 text-center">

                <p className="max-w-sm text-sm leading-7 text-white/65">
                  {t.invalid}
                </p>

              </div>
            ) : (
              <>

                <div className="mt-4 grid gap-2 sm:grid-cols-2">

                  <ResultCard
                    label={
                      t.requiredContainers
                    }
                    value={`${calculation.containersRequired}`}
                  />

                  <ResultCard
                    label={
                      t.fullContainers
                    }
                    value={`${calculation.fullContainers}`}
                  />

                  <ResultCard
                    label={
                      t.lastContainer
                    }
                    value={`${calculation.tiresInLastContainer} ${t.pcs}`}
                  />

                  <ResultCard
                    label={
                      t.freeCapacity
                    }
                    value={`${calculation.freeCapacity} ${t.pcs}`}
                  />

                  <ResultCard
                    label={
                      t.totalCapacity
                    }
                    value={`${calculation.totalReservedCapacity} ${t.pcs}`}
                  />

                  <ResultCard
                    label={
                      t.utilization
                    }
                    value={`${calculation.utilization.toFixed(
                      1
                    )}%`}
                  />

                </div>

                <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-3.5">

                  <div className="flex items-center justify-between">

                    <span className="text-sm text-white/60">
                      {t.utilization}
                    </span>

                    <strong
                      dir="ltr"
                      className="text-[#F28C28]"
                    >
                      {calculation.utilization.toFixed(
                        1
                      )}
                      %
                    </strong>

                  </div>

                  <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/10">

                    <div
                      className="h-full rounded-full bg-[#F28C28] transition-all duration-500"
                      style={{
                        width:
                          `${Math.min(
                            100,
                            calculation.utilization
                          )}%`,
                      }}
                    />

                  </div>

                </div>

                <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-3.5">

                  <p
                    dir="ltr"
                    className="text-left text-sm leading-7 text-white/60"
                  >
                    {finalSize} ·{" "}
                    {calculation.quantity}{" "}
                    {t.pcs} ·{" "}
                    {containerType} ·{" "}
                    {
                      calculation.containersRequired
                    }{" "}
                    {
                      t.containerUnit
                    }
                  </p>

                </div>

                <div className="mt-4 grid gap-2 sm:grid-cols-2">

                  <button
                    type="button"
                    onClick={
                      sendToQuote
                    }
                    className="flex min-h-[48px] items-center justify-center rounded-xl bg-[#F28C28] px-5 text-center text-sm font-black text-[#0E1B2A] transition hover:bg-[#FF9B35]"
                  >
                    {t.quote}
                  </button>

                  <Link
                    href={`/${locale}/products?size=${encodeURIComponent(
                      finalSize
                    )}`}
                    className="flex min-h-[48px] items-center justify-center rounded-xl border border-white/15 px-5 text-center text-sm font-black text-white transition hover:bg-white/10"
                  >
                    {t.catalogue}
                  </Link>

                </div>

              </>
            )}

          </div>

        </div>

      </div>

    </section>
  );
}

function ResultCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">

      <p className="text-[10px] leading-5 text-white/65">
        {label}
      </p>

      <p
        dir="ltr"
        className="mt-1 text-left text-[20px] font-black"
      >
        {value}
      </p>

    </div>
  );
}