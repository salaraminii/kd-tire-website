"use client";

import Link from "next/link";
import {
  useEffect,
  useState,
} from "react";
import {
  usePathname,
} from "next/navigation";

import {
  applyStoredConsent,
  setStoredConsent,
  updateGoogleConsent,
  type ConsentChoice,
} from "@/lib/consent";

type Locale =
  | "fa"
  | "en"
  | "ar";

const copy = {
  fa: {
    title:
      "حریم خصوصی و آمار بازدید",
    text:
      "برای درک بهتر عملکرد سایت، در صورت رضایت شما از Google Analytics استفاده می‌کنیم. اطلاعات فرم، نام، ایمیل یا شماره تلفن شما به Analytics ارسال نمی‌شود.",
    accept:
      "پذیرش آمار بازدید",
    reject:
      "رد کردن",
    settings:
      "تنظیمات حریم خصوصی",
    privacy:
      "اطلاعات حریم خصوصی",
    note:
      "می‌توانید انتخاب خود را هر زمان تغییر دهید.",
  },
  en: {
    title:
      "Privacy & website analytics",
    text:
      "With your permission, we use Google Analytics to understand website performance. Form content, names, email addresses and phone numbers are not sent to Analytics.",
    accept:
      "Accept analytics",
    reject:
      "Reject",
    settings:
      "Privacy settings",
    privacy:
      "Privacy information",
    note:
      "You can change your choice at any time.",
  },
  ar: {
    title:
      "الخصوصية وإحصاءات الموقع",
    text:
      "بموافقتك نستخدم Google Analytics لفهم أداء الموقع. لا يتم إرسال محتوى النماذج أو الأسماء أو عناوين البريد الإلكتروني أو أرقام الهاتف إلى Analytics.",
    accept:
      "قبول التحليلات",
    reject:
      "رفض",
    settings:
      "إعدادات الخصوصية",
    privacy:
      "معلومات الخصوصية",
    note:
      "يمكنك تغيير اختيارك في أي وقت.",
  },
} as const;

function detectLocale(
  pathname: string
): Locale {
  const segment =
    pathname.split(
      "/"
    )[1];

  return segment === "fa" ||
    segment === "ar"
    ? segment
    : "en";
}

export default function CookieConsent() {
  const pathname =
    usePathname();

  const locale =
    detectLocale(
      pathname
    );

  const t =
    copy[locale];

  const [
    visible,
    setVisible,
  ] = useState(false);

  const [
    storedChoice,
    setStoredChoice,
  ] = useState<
    ConsentChoice | null
  >(null);

  const [
    hydrated,
    setHydrated,
  ] = useState(false);

  useEffect(() => {
    const stored =
      applyStoredConsent();

    setStoredChoice(
      stored
    );

    setVisible(
      !stored
    );

    setHydrated(true);
  }, []);

  function choose(
    choice:
      | "accepted"
      | "rejected"
  ) {
    setStoredConsent(
      choice
    );

    updateGoogleConsent(
      choice
    );

    setStoredChoice(
      choice
    );

    setVisible(false);

    if (
      typeof window !==
      "undefined"
    ) {
      window.dispatchEvent(
        new CustomEvent(
          "rahvar-consent-changed",
          {
            detail: {
              choice,
            },
          }
        )
      );
    }
  }

  function reopen() {
    setVisible(true);
  }

  const rtl =
    locale === "fa" ||
    locale === "ar";

  if (!hydrated) {
    return null;
  }

  return (
    <>
      {visible && (
        <div
          className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#0E1B2A] p-4 text-white shadow-2xl md:bottom-5 md:p-5"
          dir={
            rtl
              ? "rtl"
              : "ltr"
          }
          role="dialog"
          aria-live="polite"
          aria-label={
            t.title
          }
        >
          <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-sm font-black">
                {t.title}
              </p>

              <p className="mt-2 text-xs leading-6 text-white/75">
                {t.text}
              </p>

              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] leading-5">
                <span className="text-white/45">
                  {t.note}
                </span>

                <Link
                  href={`/${locale}/privacy`}
                  className="font-black text-[#F28C28] underline decoration-[#F28C28]/40 underline-offset-4 transition hover:decoration-[#F28C28]"
                >
                  {t.privacy}
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  choose(
                    "rejected"
                  )
                }
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-black text-white transition hover:bg-white/10"
              >
                {t.reject}
              </button>

              <button
                type="button"
                onClick={() =>
                  choose(
                    "accepted"
                  )
                }
                className="rounded-xl bg-[#F28C28] px-4 py-2 text-xs font-black text-[#0E1B2A] transition hover:brightness-105"
              >
                {t.accept}
              </button>
            </div>
          </div>
        </div>
      )}

      {!visible &&
        storedChoice && (
        <button
          type="button"
          onClick={reopen}
          className="fixed bottom-[76px] left-5 z-[90] rounded-full border border-black/10 bg-white/95 px-3 py-2 text-[10px] font-black text-[#0E1B2A] shadow-lg backdrop-blur sm:bottom-[92px] sm:left-7"
        >
          {t.settings}
        </button>
      )}
    </>
  );
}
