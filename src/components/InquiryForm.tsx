"use client";

import {
  FormEvent,
  useEffect,
  useState,
} from "react";

import {
  useSearchParams,
} from "next/navigation";

import type {TireLocale} from "@/data/tires";
import {
  captureLeadAttribution,
  getLeadAttribution,
  trackLeadConversion,
} from "@/lib/leadAttribution";

type Props = {
  locale: TireLocale;
};

type FormStatus =
  | "idle"
  | "sending"
  | "success"
  | "error";

const text = {
  fa: {
    eyebrow:
      "درخواست همکاری و استعلام قیمت",

    title:
      "برای دریافت قیمت عمده درخواست ارسال کنید",

    description:
      "اطلاعات محصول و تعداد مورد نیاز را ارسال کنید تا قیمت، MOQ، شرایط سفارش و اطلاعات حمل بررسی شود.",

    company:
      "نام شرکت",

    companyPlaceholder:
      "نام شرکت شما",

    name:
      "نام و نام خانوادگی",

    namePlaceholder:
      "نام شما",

    email:
      "ایمیل",

    emailPlaceholder:
      "example@company.com",

    phone:
      "تلفن / واتساپ",

    phonePlaceholder:
      "+98 ...",

    product:
      "محصول انتخاب‌شده",

    brand:
      "برند",

    model:
      "مدل",

    size:
      "سایز",

    pr:
      "PR",

    loadIndex:
      "Load Index",

    speedRating:
      "Speed Rating",

    rim:
      "Rim",

    treadDepth:
      "عمق آج",

    productRef:
      "کد Variant",

    quantity:
      "تعداد مورد نیاز",

    quantityPlaceholder:
      "مثلاً 240 حلقه",

    message:
      "توضیحات",

    messagePlaceholder:
      "مقصد حمل، نوع مصرف، شرایط مورد نظر یا توضیحات تکمیلی.",

    submit:
      "ارسال درخواست قیمت",

    sending:
      "در حال ارسال...",

    success:
      "درخواست شما با موفقیت ارسال شد.",

    error:
      "ارسال درخواست انجام نشد. لطفاً دوباره تلاش کنید.",
  },

  en: {
    eyebrow:
      "Wholesale Inquiry",

    title:
      "Request Wholesale Pricing",

    description:
      "Send your required product and quantity to receive pricing, MOQ, order terms and shipping information.",

    company:
      "Company Name",

    companyPlaceholder:
      "Your company",

    name:
      "Full Name",

    namePlaceholder:
      "Your name",

    email:
      "Email",

    emailPlaceholder:
      "example@company.com",

    phone:
      "Phone / WhatsApp",

    phonePlaceholder:
      "+46 ...",

    product:
      "Selected Product",

    brand:
      "Brand",

    model:
      "Model",

    size:
      "Size",

    pr:
      "PR",

    loadIndex:
      "Load Index",

    speedRating:
      "Speed Rating",

    rim:
      "Rim",

    treadDepth:
      "Tread Depth",

    productRef:
      "Variant Reference",

    quantity:
      "Required Quantity",

    quantityPlaceholder:
      "e.g. 240 tires",

    message:
      "Message",

    messagePlaceholder:
      "Destination, application, requirements or additional information.",

    submit:
      "Send Price Inquiry",

    sending:
      "Sending...",

    success:
      "Your inquiry has been sent successfully.",

    error:
      "We could not send your inquiry. Please try again.",
  },

  ar: {
    eyebrow:
      "طلب عرض سعر بالجملة",

    title:
      "طلب سعر الجملة",

    description:
      "أرسل المنتج والكمية المطلوبة للحصول على السعر والحد الأدنى للطلب وشروط الطلب ومعلومات الشحن.",

    company:
      "اسم الشركة",

    companyPlaceholder:
      "اسم شركتك",

    name:
      "الاسم الكامل",

    namePlaceholder:
      "اسمك",

    email:
      "البريد الإلكتروني",

    emailPlaceholder:
      "example@company.com",

    phone:
      "الهاتف / واتساب",

    phonePlaceholder:
      "+971 ...",

    product:
      "المنتج المحدد",

    brand:
      "العلامة التجارية",

    model:
      "الموديل",

    size:
      "المقاس",

    pr:
      "PR",

    loadIndex:
      "Load Index",

    speedRating:
      "Speed Rating",

    rim:
      "الجنط",

    treadDepth:
      "عمق المداس",

    productRef:
      "مرجع الخيار",

    quantity:
      "الكمية المطلوبة",

    quantityPlaceholder:
      "مثال 240 إطار",

    message:
      "التفاصيل",

    messagePlaceholder:
      "وجهة الشحن والاستخدام والمتطلبات أو أي معلومات إضافية.",

    submit:
      "إرسال طلب السعر",

    sending:
      "جارٍ الإرسال...",

    success:
      "تم إرسال طلبك بنجاح.",

    error:
      "تعذر إرسال الطلب. يرجى المحاولة مرة أخرى.",
  },
};

export default function InquiryForm({
  locale,
}: Props) {
  const t =
    text[locale];

  const searchParams =
    useSearchParams();

  const [
    status,
    setStatus,
  ] =
    useState<FormStatus>(
      "idle"
    );

  const [
    brand,
    setBrand,
  ] =
    useState("");

  const [
    model,
    setModel,
  ] =
    useState("");

  const [
    size,
    setSize,
  ] =
    useState("");

  const [
    pr,
    setPr,
  ] =
    useState("");

  const [
    loadIndex,
    setLoadIndex,
  ] =
    useState("");

  const [
    speedRating,
    setSpeedRating,
  ] =
    useState("");

  const [
    rim,
    setRim,
  ] =
    useState("");

  const [
    treadDepth,
    setTreadDepth,
  ] =
    useState("");

  const [
    productRef,
    setProductRef,
  ] =
    useState("");

  useEffect(() => {
    captureLeadAttribution();
  }, []);

  useEffect(() => {
    setBrand(
      searchParams.get(
        "brand"
      ) || ""
    );

    setModel(
      searchParams.get(
        "model"
      ) || ""
    );

    setSize(
      searchParams.get(
        "size"
      ) || ""
    );

    setPr(
      searchParams.get(
        "pr"
      ) || ""
    );

    setLoadIndex(
      searchParams.get(
        "loadIndex"
      ) || ""
    );

    setSpeedRating(
      searchParams.get(
        "speedRating"
      ) || ""
    );

    setRim(
      searchParams.get(
        "rim"
      ) || ""
    );

    setTreadDepth(
      searchParams.get(
        "treadDepth"
      ) || ""
    );

    setProductRef(
      searchParams.get(
        "productRef"
      ) || ""
    );
  }, [searchParams]);

  useEffect(() => {
    function handleQuote(
      event: Event
    ) {
      const custom =
        event as CustomEvent<{
          brand?: string;
          model?: string;
          size?: string;
        }>;

      if (
        custom.detail
          ?.brand
      ) {
        setBrand(
          custom.detail.brand
        );
      }

      if (
        custom.detail
          ?.model
      ) {
        setModel(
          custom.detail.model
        );
      }

      if (
        custom.detail
          ?.size
      ) {
        setSize(
          custom.detail.size
        );
      }
    }

    window.addEventListener(
      "kd:quote",
      handleQuote
    );

    return () =>
      window.removeEventListener(
        "kd:quote",
        handleQuote
      );
  }, []);

  const hasProduct =
    Boolean(
      brand ||
        model ||
        size ||
        pr ||
        loadIndex ||
        speedRating ||
        rim ||
        treadDepth ||
        productRef
    );

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-[#0E1B2A]/10 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0E1B2A] outline-none transition placeholder:font-normal placeholder:text-[#0E1B2A]/30 focus:border-[#F28C28] focus:ring-4 focus:ring-[#F28C28]/10";

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setStatus("sending");

    const form =
      event.currentTarget;

    const formData =
      new FormData(form);

    const payload = {
      website:
        formData
          .get("website")
          ?.toString() || "",

      company:
        formData
          .get("company")
          ?.toString() || "",

      name:
        formData
          .get("name")
          ?.toString() || "",

      email:
        formData
          .get("email")
          ?.toString() || "",

      phone:
        formData
          .get("phone")
          ?.toString() || "",

      brand,
      model,
      size,
      pr,
      loadIndex,
      speedRating,
      rim,
      treadDepth,
      productRef,

      quantity:
        formData
          .get("quantity")
          ?.toString() || "",

      message:
        formData
          .get("message")
          ?.toString() || "",

      attribution:
        getLeadAttribution(),

      locale,
    };

    try {
      const response =
        await fetch(
          "/api/inquiry",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body:
              JSON.stringify(
                payload
              ),
          }
        );

      const result =
        await response.json();

      if (
        !response.ok ||
        !result.success
      ) {
        throw new Error(
          result.message ||
            "Request failed"
        );
      }

      setStatus(
        "success"
      );

      trackLeadConversion({
        type: "single_product_inquiry",
        locale,
        product: [brand, model, size]
          .filter(Boolean)
          .join(" "),
      });

      form.reset();

    } catch (error) {
      console.error(error);

      setStatus(
        "error"
      );
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#F7F4EE] py-10 md:py-12"
    >
      <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">

        <div>
          <p className="text-[11px] font-black tracking-[0.08em] text-[#14757A]">
            {t.eyebrow}
          </p>

          <h2 className="mt-2 text-2xl font-black leading-tight md:text-3xl">
            {t.title}
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#52606D] md:text-[15px]">
            {t.description}
          </p>

          {hasProduct && (
            <div className="mt-4 rounded-[18px] bg-[#0E1B2A] p-4 text-white md:p-5">

              <p className="text-xs font-black text-[#F28C28]">
                {t.product}
              </p>

              <p className="mt-2.5 text-xl font-black md:text-2xl">
                {[brand, model]
                  .filter(Boolean)
                  .join(" ")}
              </p>

              <div className="mt-4 space-y-2.5 border-t border-white/10 pt-4 text-sm">

                {size && (
                  <ProductRow
                    label={
                      t.size
                    }
                    value={size}
                  />
                )}

                {pr && (
                  <ProductRow
                    label={
                      t.pr
                    }
                    value={pr}
                  />
                )}

                {loadIndex && (
                  <ProductRow
                    label={
                      t.loadIndex
                    }
                    value={
                      loadIndex
                    }
                  />
                )}

                {speedRating && (
                  <ProductRow
                    label={
                      t.speedRating
                    }
                    value={
                      speedRating
                    }
                  />
                )}

                {rim && (
                  <ProductRow
                    label={
                      t.rim
                    }
                    value={rim}
                  />
                )}

                {treadDepth && (
                  <ProductRow
                    label={
                      t.treadDepth
                    }
                    value={`${treadDepth} mm`}
                  />
                )}

                {productRef && (
                  <ProductRow
                    label={
                      t.productRef
                    }
                    value={
                      productRef
                    }
                  />
                )}

              </div>
            </div>
          )}

        </div>

        <div className="rounded-[22px] border border-black/5 bg-white p-5 shadow-[0_16px_48px_rgba(14,27,42,0.07)] sm:p-6">

          <form
            onSubmit={
              handleSubmit
            }
            className="grid gap-4 md:grid-cols-2"
          >
            <div
              aria-hidden="true"
              className="absolute -left-[10000px] h-px w-px overflow-hidden"
            >
              <label>
                Website
                <input
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
            </div>

            <label className="text-sm font-bold">
              {t.company}

              <input
                name="company"
                autoComplete="organization"
                className={
                  inputClass
                }
                placeholder={
                  t.companyPlaceholder
                }
              />
            </label>

            <label className="text-sm font-bold">
              {t.name}

              <input
                required
                name="name"
                autoComplete="name"
                className={
                  inputClass
                }
                placeholder={
                  t.namePlaceholder
                }
              />
            </label>

            <label className="text-sm font-bold">
              {t.email}

              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                dir="ltr"
                className={
                  inputClass
                }
                placeholder={
                  t.emailPlaceholder
                }
              />
            </label>

            <label className="text-sm font-bold">
              {t.phone}

              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                dir="ltr"
                className={
                  inputClass
                }
                placeholder={
                  t.phonePlaceholder
                }
              />
            </label>

            <label className="text-sm font-bold md:col-span-2">
              {t.quantity}

              <input
                name="quantity"
                className={
                  inputClass
                }
                placeholder={
                  t.quantityPlaceholder
                }
              />
            </label>

            <label className="text-sm font-bold md:col-span-2">
              {t.message}

              <textarea
                name="message"
                rows={3}
                className={`${inputClass} resize-none`}
                placeholder={
                  t.messagePlaceholder
                }
              />
            </label>

            <div className="md:col-span-2">

              <button
                type="submit"
                disabled={
                  status ===
                  "sending"
                }
                className="w-full rounded-xl bg-[#F28C28] px-6 py-3 text-sm font-black text-[#0E1B2A] shadow-[0_10px_24px_rgba(242,140,40,0.16)] transition hover:bg-[#FF9B35] disabled:opacity-60"
              >
                {status ===
                "sending"
                  ? t.sending
                  : t.submit}
              </button>

              {status ===
                "success" && (
                <div className="mt-4 rounded-xl bg-[#14757A]/10 p-4 text-center text-sm font-bold text-[#14757A]">
                  {
                    t.success
                  }
                </div>
              )}

              {status ===
                "error" && (
                <div className="mt-4 rounded-xl bg-red-50 p-4 text-center text-sm font-bold text-red-700">
                  {
                    t.error
                  }
                </div>
              )}

            </div>

          </form>

        </div>

      </div>
    </section>
  );
}

function ProductRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-5">

      <span className="text-white/60">
        {label}
      </span>

      <strong
        dir="ltr"
        className="text-right"
      >
        {value}
      </strong>

    </div>
  );
}