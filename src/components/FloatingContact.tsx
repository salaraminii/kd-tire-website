"use client";

import {
  useEffect,
  useState,
} from "react";
import {trackContactIntent} from "@/lib/leadAttribution";

type Props = {
  locale: "fa" | "en" | "ar";
};

const content = {
  fa: {
    contact: "تماس با ما",
    contactPeople: "راه‌های ارتباطی",
    saman: "سامان امینی",
    salar: "سالار امینی",
    phone: "تماس",
    whatsapp: "واتساپ",
    email: "ایمیل",
    close: "بستن",
    top: "بازگشت به بالا",
  },

  en: {
    contact: "Contact Us",
    contactPeople: "Contact Options",
    saman: "Saman Amini",
    salar: "Salar Amini",
    phone: "Phone",
    whatsapp: "WhatsApp",
    email: "Email",
    close: "Close",
    top: "Back to top",
  },

  ar: {
    contact: "اتصل بنا",
    contactPeople: "وسائل التواصل",
    saman: "سامان أميني",
    salar: "سالار أميني",
    phone: "اتصال",
    whatsapp: "واتساب",
    email: "البريد الإلكتروني",
    close: "إغلاق",
    top: "العودة للأعلى",
  },
};

const contacts = {
  saman: {
    phoneHref: "+989395627566",
    whatsappHref: "989143824092",
  },

  salar: {
    phoneHref: "+989148240491",
    whatsappHref: "46707478562",
  },

  email: "salaramini1993@gmail.com",
};

export default function FloatingContact({
  locale,
}: Props) {
  const [open, setOpen] =
    useState(false);

  const [showTop, setShowTop] =
    useState(false);

  const t =
    content[locale];

  useEffect(() => {
    function handleScroll() {
      setShowTop(
        window.scrollY > 420
      );
    }

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  function goTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <>
      <div
        className="fixed bottom-5 left-5 z-[70] sm:bottom-8 sm:left-7"
        dir={
          locale === "en"
            ? "ltr"
            : "rtl"
        }
      >
        {open && (
          <div className="w-[min(280px,calc(100vw-28px))] overflow-hidden rounded-[20px] border border-white/10 bg-[#0B1622] text-white shadow-[0_22px_70px_rgba(0,0,0,0.34)]">

            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">

              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#F28C28]">
                  RAHVAR TIRE
                </p>

                <h3 className="mt-0.5 text-base font-black">
                  {t.contactPeople}
                </h3>
              </div>

              <button
                type="button"
                aria-label={t.close}
                onClick={() =>
                  setOpen(false)
                }
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-base text-white transition hover:bg-white/10"
              >
                ×
              </button>

            </div>

            <div className="space-y-2.5 p-3">

              <ContactPerson
                locale={locale}
                name={t.saman}
                phoneLabel={t.phone}
                whatsappLabel={t.whatsapp}
                phoneHref={
                  contacts.saman
                    .phoneHref
                }
                whatsappHref={
                  contacts.saman
                    .whatsappHref
                }
              />

              <ContactPerson
                locale={locale}
                name={t.salar}
                phoneLabel={t.phone}
                whatsappLabel={t.whatsapp}
                phoneHref={
                  contacts.salar
                    .phoneHref
                }
                whatsappHref={
                  contacts.salar
                    .whatsappHref
                }
              />

              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3">
                <span className="text-sm font-black">
                  {t.email}
                </span>

                <a
                  href={`mailto:${contacts.email}`}
                  onClick={() =>
                    trackContactIntent({
                      method: "email",
                      contact: "general",
                      locale,
                    })
                  }
                  aria-label={`${t.email}: ${contacts.email}`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F28C28]/12 text-[#F28C28] transition hover:bg-[#F28C28] hover:text-[#0E1B2A]"
                >
                  <MailIcon />
                </a>
              </div>

            </div>

          </div>
        )}

        {!open && (
          <button
            type="button"
            aria-expanded={open}
            onClick={() =>
              setOpen(true)
            }
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#0B1622] p-0 font-black text-white shadow-[0_14px_40px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:bg-[#132536] sm:min-h-[48px] sm:w-auto sm:gap-2.5 sm:px-3.5 sm:py-2.5"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F28C28] text-[#0E1B2A] sm:h-8 sm:w-8">
              <PhoneIcon />
            </span>

            <span className="hidden sm:inline">
              {t.contact}
            </span>
          </button>
        )}

      </div>

      <button
        type="button"
        aria-label={t.top}
        title={t.top}
        onClick={goTop}
        className={`fixed bottom-6 right-5 z-[65] flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#0B1622] text-2xl font-black text-white shadow-[0_16px_50px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:bg-[#132536] sm:bottom-8 sm:right-7 ${
          showTop
            ? "visible translate-y-0 opacity-100"
            : "invisible translate-y-3 opacity-0"
        }`}
      >
        ↑
      </button>
    </>
  );
}

function ContactPerson({
  locale,
  name,
  phoneLabel,
  whatsappLabel,
  phoneHref,
  whatsappHref,
}: {
  locale: "fa" | "en" | "ar";
  name: string;
  phoneLabel: string;
  whatsappLabel: string;
  phoneHref: string;
  whatsappHref: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-3 py-3">

      <p className="text-sm font-black text-white">
        {name}
      </p>

      <div className="flex items-center gap-2">

        <a
          href={`tel:${phoneHref}`}
          onClick={() =>
            trackContactIntent({
              method: "phone",
              contact: name,
              locale,
            })
          }
          aria-label={phoneLabel}
          title={phoneLabel}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-white transition hover:bg-white/[0.12]"
        >
          <PhoneIcon />
        </a>

        <a
          href={`https://wa.me/${whatsappHref}`}
          onClick={() =>
            trackContactIntent({
              method: "whatsapp",
              contact: name,
              locale,
            })
          }
          target="_blank"
          rel="noreferrer"
          aria-label={whatsappLabel}
          title={whatsappLabel}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-[0_6px_18px_rgba(37,211,102,0.22)] transition hover:scale-[1.03]"
        >
          <WhatsAppIcon />
        </a>

      </div>

    </div>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      width="17"
      height="17"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.11 17.41c-.28-.14-1.67-.82-1.93-.91-.26-.1-.45-.14-.64.14-.19.28-.74.91-.91 1.1-.17.19-.34.21-.62.07-.28-.14-1.2-.44-2.28-1.41-.84-.75-1.41-1.68-1.58-1.96-.17-.28-.02-.43.13-.57.13-.13.28-.34.42-.51.14-.17.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.64-1.55-.88-2.12-.23-.56-.47-.48-.64-.49h-.55c-.19 0-.49.07-.75.35-.26.28-.99.97-.99 2.36s1.01 2.73 1.15 2.92c.14.19 1.99 3.04 4.82 4.26.67.29 1.2.46 1.61.59.68.22 1.29.19 1.78.12.54-.08 1.67-.68 1.91-1.34.24-.66.24-1.22.17-1.34-.07-.12-.26-.19-.54-.33z" />
      <path d="M16.04 3.2c-7.03 0-12.75 5.72-12.75 12.75 0 2.25.59 4.45 1.7 6.39L3.18 28.8l6.61-1.73a12.69 12.69 0 0 0 6.24 1.59h.01c7.03 0 12.75-5.72 12.75-12.75 0-3.41-1.33-6.61-3.74-9.02A12.67 12.67 0 0 0 16.04 3.2zm0 23.3h-.01a10.55 10.55 0 0 1-5.38-1.47l-.39-.23-3.92 1.03 1.05-3.82-.25-.39a10.56 10.56 0 1 1 8.9 4.88z" />
    </svg>
  );
}
