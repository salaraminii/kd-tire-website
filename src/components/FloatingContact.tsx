"use client";

import {
  useEffect,
  useState,
} from "react";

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
    phoneDisplay:
      "+98 939 562 7566",
    phoneHref:
      "+989395627566",
    whatsappDisplay:
      "+98 914 382 4092",
    whatsappHref:
      "989143824092",
  },

  salar: {
    phoneDisplay:
      "+98 914 824 0491",
    phoneHref:
      "+989148240491",
    whatsappDisplay:
      "+46 70 747 8562",
    whatsappHref:
      "46707478562",
  },

  email:
    "salaramini1993@gmail.com",
};

export default function FloatingContact({
  locale,
}: Props) {
  const [
    open,
    setOpen,
  ] =
    useState(false);

  const [
    showTop,
    setShowTop,
  ] =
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
      {
        passive: true,
      }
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
        className="fixed bottom-5 left-5 z-[70] sm:bottom-7 sm:left-7"
        dir={
          locale === "en"
            ? "ltr"
            : "rtl"
        }
      >

        {open && (
          <div className="mb-3 w-[min(340px,calc(100vw-32px))] overflow-hidden rounded-[22px] border border-white/10 bg-[#0B1622] text-white shadow-[0_24px_80px_rgba(0,0,0,0.32)]">

            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3.5">

              <div>

                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#F28C28]">
                  KD TIRE
                </p>

                <h3 className="mt-1 text-[17px] font-black">
                  {t.contactPeople}
                </h3>

              </div>

              <button
                type="button"
                aria-label={t.close}
                onClick={() =>
                  setOpen(false)
                }
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-lg text-white transition hover:bg-white/10"
              >
                ×
              </button>

            </div>

            <div className="space-y-3 p-4">

              <ContactPerson
                name={t.saman}
                phoneLabel={
                  t.phone
                }
                whatsappLabel={
                  t.whatsapp
                }
                phoneDisplay={
                  contacts.saman
                    .phoneDisplay
                }
                phoneHref={
                  contacts.saman
                    .phoneHref
                }
                whatsappDisplay={
                  contacts.saman
                    .whatsappDisplay
                }
                whatsappHref={
                  contacts.saman
                    .whatsappHref
                }
              />

              <ContactPerson
                name={t.salar}
                phoneLabel={
                  t.phone
                }
                whatsappLabel={
                  t.whatsapp
                }
                phoneDisplay={
                  contacts.salar
                    .phoneDisplay
                }
                phoneHref={
                  contacts.salar
                    .phoneHref
                }
                whatsappDisplay={
                  contacts.salar
                    .whatsappDisplay
                }
                whatsappHref={
                  contacts.salar
                    .whatsappHref
                }
              />

              <a
                href={`mailto:${contacts.email}`}
                className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 transition hover:border-[#F28C28]/50 hover:bg-white/[0.07]"
              >
                <div>

                  <p className="text-xs text-white/45">
                    {t.email}
                  </p>

                  <p
                    dir="ltr"
                    className="mt-1 text-left text-[13px] font-black text-white"
                  >
                    {
                      contacts.email
                    }
                  </p>

                </div>

                <span className="text-xl text-[#F28C28]">
                  ✉
                </span>
              </a>

            </div>

          </div>
        )}

        <button
          type="button"
          aria-expanded={open}
          onClick={() =>
            setOpen(
              (current) =>
                !current
            )
          }
          className="flex min-h-[48px] items-center gap-2.5 rounded-xl border border-white/10 bg-[#0B1622] px-3.5 py-2.5 font-black text-white shadow-[0_16px_50px_rgba(0,0,0,0.28)] transition hover:-translate-y-0.5 hover:bg-[#132536]"
        >

          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F28C28] text-base text-[#0E1B2A]">
            ☎
          </span>

          <span className="hidden sm:inline">
            {t.contact}
          </span>

        </button>

      </div>

      <button
        type="button"
        aria-label={t.top}
        title={t.top}
        onClick={goTop}
        className={`fixed bottom-5 right-5 z-[65] flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#0B1622] text-2xl font-black text-white shadow-[0_16px_50px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:bg-[#132536] sm:bottom-7 sm:right-7 ${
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
  name,
  phoneLabel,
  whatsappLabel,
  phoneDisplay,
  phoneHref,
  whatsappDisplay,
  whatsappHref,
}: {
  name: string;
  phoneLabel: string;
  whatsappLabel: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDisplay: string;
  whatsappHref: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">

      <p className="font-black text-white">
        {name}
      </p>

      <div className="mt-2.5 grid gap-2">

        <a
          href={`tel:${phoneHref}`}
          className="flex items-center justify-between gap-4 rounded-lg bg-white/[0.04] px-3 py-2 transition hover:bg-white/[0.08]"
        >
          <span className="text-xs text-white/45">
            {phoneLabel}
          </span>

          <span
            dir="ltr"
            className="text-[13px] font-black text-white"
          >
            {phoneDisplay}
          </span>
        </a>

        <a
          href={`https://wa.me/${whatsappHref}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between gap-4 rounded-lg bg-[#14757A]/20 px-3 py-2 transition hover:bg-[#14757A]/30"
        >
          <span className="text-xs text-[#7FD4CE]">
            {whatsappLabel}
          </span>

          <span
            dir="ltr"
            className="text-[13px] font-black text-white"
          >
            {whatsappDisplay}
          </span>
        </a>

      </div>

    </div>
  );
}
