import type {
  Metadata,
} from "next";
import Link from "next/link";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import {
  SITE_CONFIG,
} from "@/config/site";

const locales = [
  "fa",
  "en",
  "ar",
] as const;

type Locale =
  (typeof locales)[number];

function siteUrl() {
  return SITE_CONFIG.siteUrl;
}

const content = {
  fa: {
    title:
      "حریم خصوصی و کوکی‌ها",
    description:
      "اطلاعات مربوط به Google Analytics، رضایت کاربر، فرم‌های استعلام و نحوه استفاده راهور تایر از داده‌های وب‌سایت.",
    eyebrow:
      "حریم خصوصی",
    intro:
      "این صفحه توضیح می‌دهد وب‌سایت راهور تایر چه اطلاعاتی را برای عملکرد سایت، پاسخ به درخواست‌های تجاری و آمار بازدید استفاده می‌کند.",
    analyticsTitle:
      "Google Analytics",
    analyticsText:
      "Google Analytics فقط پس از رضایت شما برای اندازه‌گیری عملکرد سایت فعال می‌شود. نام، ایمیل، شماره تلفن و متن فرم‌های تجاری به Google Analytics ارسال نمی‌شود.",
    consentTitle:
      "انتخاب و رضایت شما",
    consentText:
      "پیش از رضایت، analytics_storage و گزینه‌های تبلیغاتی Google روی denied قرار دارند. در صورت پذیرش آمار بازدید، فقط analytics_storage روی granted قرار می‌گیرد. می‌توانید از دکمه تنظیمات حریم خصوصی انتخاب خود را تغییر دهید.",
    formsTitle:
      "فرم‌های تماس و RFQ",
    formsText:
      "اطلاعاتی که در فرم تماس یا درخواست قیمت وارد می‌کنید برای پاسخ به درخواست تجاری شما استفاده می‌شود. اطلاعات attribution مانند UTM، صفحه ورود و referrer ممکن است همراه درخواست ثبت شود تا منبع لید مشخص باشد.",
    storageTitle:
      "ذخیره محلی",
    storageText:
      "انتخاب رضایت شما در مرورگر ذخیره می‌شود تا مجبور نباشید در هر بازدید دوباره انتخاب کنید. Attribution لید نیز ممکن است در sessionStorage همان جلسه نگهداری شود.",
    contactTitle:
      "پرسش درباره حریم خصوصی",
    contactText:
      "برای پرسش درباره اطلاعات ارسال‌شده از طریق سایت می‌توانید با راهور تایر تماس بگیرید.",
    contact:
      "تماس با ما",
    updated:
      "آخرین بروزرسانی: سپتامبر ۲۰۲۶",
  },

  en: {
    title:
      "Privacy & Cookies",
    description:
      "Information about Google Analytics, visitor consent, inquiry forms and how RAHVAR TIRE uses website data.",
    eyebrow:
      "PRIVACY",
    intro:
      "This page explains what the RAHVAR TIRE website uses for site operation, commercial inquiries and website analytics.",
    analyticsTitle:
      "Google Analytics",
    analyticsText:
      "Google Analytics is enabled for measurement only after you accept analytics. Names, email addresses, phone numbers and inquiry-form messages are not sent to Google Analytics.",
    consentTitle:
      "Your consent choice",
    consentText:
      "Before consent, analytics_storage and Google advertising consent signals are denied. If you accept analytics, only analytics_storage is granted. You can reopen Privacy settings and change your choice at any time.",
    formsTitle:
      "Contact and RFQ forms",
    formsText:
      "Information you submit through contact or quote-request forms is used to respond to your commercial inquiry. Attribution details such as UTM parameters, landing page and referrer may be recorded with the inquiry to understand lead source.",
    storageTitle:
      "Local browser storage",
    storageText:
      "Your consent choice is stored in your browser so you do not need to choose again on every visit. Lead attribution may also be kept in sessionStorage for the current browsing session.",
    contactTitle:
      "Privacy questions",
    contactText:
      "If you have a question about information submitted through this website, you can contact RAHVAR TIRE.",
    contact:
      "Contact us",
    updated:
      "Last updated: September 2026",
  },

  ar: {
    title:
      "الخصوصية وملفات تعريف الارتباط",
    description:
      "معلومات حول Google Analytics وموافقة الزائر ونماذج الاستفسار وكيفية استخدام RAHVAR TIRE لبيانات الموقع.",
    eyebrow:
      "الخصوصية",
    intro:
      "توضح هذه الصفحة ما يستخدمه موقع RAHVAR TIRE لتشغيل الموقع والاستفسارات التجارية وإحصاءات الزيارة.",
    analyticsTitle:
      "Google Analytics",
    analyticsText:
      "يتم تفعيل Google Analytics للقياس فقط بعد موافقتك على التحليلات. لا يتم إرسال الأسماء أو عناوين البريد الإلكتروني أو أرقام الهاتف أو رسائل نماذج الاستفسار إلى Google Analytics.",
    consentTitle:
      "اختيار الموافقة",
    consentText:
      "قبل الموافقة تكون analytics_storage وإشارات موافقة إعلانات Google في حالة denied. عند قبول التحليلات يتم منح analytics_storage فقط. يمكنك فتح إعدادات الخصوصية وتغيير اختيارك في أي وقت.",
    formsTitle:
      "نماذج الاتصال وRFQ",
    formsText:
      "تستخدم المعلومات التي ترسلها عبر نماذج الاتصال أو طلب السعر للرد على استفسارك التجاري. وقد يتم تسجيل معلومات الإحالة مثل UTM وصفحة الدخول وreferrer لفهم مصدر العميل المحتمل.",
    storageTitle:
      "التخزين المحلي في المتصفح",
    storageText:
      "يتم حفظ اختيار الموافقة في المتصفح حتى لا تضطر إلى الاختيار في كل زيارة. وقد يتم حفظ معلومات الإحالة في sessionStorage خلال جلسة التصفح الحالية.",
    contactTitle:
      "أسئلة الخصوصية",
    contactText:
      "إذا كان لديك سؤال حول المعلومات المرسلة عبر هذا الموقع، يمكنك التواصل مع RAHVAR TIRE.",
    contact:
      "اتصل بنا",
    updated:
      "آخر تحديث: سبتمبر 2026",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    locale: string;
  }>;
}): Promise<Metadata> {
  const {
    locale,
  } = await params;

  const currentLocale =
    locales.includes(
      locale as Locale
    )
      ? locale as Locale
      : "en";

  const t =
    content[currentLocale];

  const canonical =
    `${siteUrl()}/${currentLocale}/privacy`;

  return {
    title:
      t.title,
    description:
      t.description,
    alternates: {
      canonical,
      languages: {
        fa:
          `${siteUrl()}/fa/privacy`,
        en:
          `${siteUrl()}/en/privacy`,
        ar:
          `${siteUrl()}/ar/privacy`,
        "x-default":
          `${siteUrl()}/en/privacy`,
      },
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{
    locale: string;
  }>;
}) {
  const {
    locale,
  } = await params;

  const currentLocale =
    locales.includes(
      locale as Locale
    )
      ? locale as Locale
      : "en";

  const t =
    content[currentLocale];

  const sections = [
    [
      t.analyticsTitle,
      t.analyticsText,
    ],
    [
      t.consentTitle,
      t.consentText,
    ],
    [
      t.formsTitle,
      t.formsText,
    ],
    [
      t.storageTitle,
      t.storageText,
    ],
    [
      t.contactTitle,
      t.contactText,
    ],
  ];

  return (
    <>
      <Header />

      <main className="bg-[#F7F4EE]">

        <section className="border-b border-black/5 bg-[#0E1B2A] py-10 text-white md:py-14">
          <div className="mx-auto max-w-4xl px-5 sm:px-6">
            <p className="text-[10px] font-black tracking-[0.16em] text-[#F28C28]">
              {t.eyebrow}
            </p>

            <h1 className="mt-2 text-3xl font-black md:text-4xl">
              {t.title}
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/70">
              {t.intro}
            </p>
          </div>
        </section>

        <section className="py-8 md:py-10">
          <div className="mx-auto max-w-4xl px-5 sm:px-6">

            <div className="space-y-3">
              {sections.map(
                ([
                  title,
                  text,
                ]) => (
                  <article
                    key={title}
                    className="rounded-2xl border border-black/7 bg-white p-5"
                  >
                    <h2 className="text-lg font-black text-[#0E1B2A]">
                      {title}
                    </h2>

                    <p className="mt-2 text-sm leading-7 text-[#52606D]">
                      {text}
                    </p>
                  </article>
                )
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#14757A]/15 bg-[#14757A]/6 p-4">
              <p className="text-xs font-bold text-[#52606D]">
                {t.updated}
              </p>

              <Link
                href={`/${currentLocale}/contact`}
                className="rounded-xl bg-[#0E1B2A] px-4 py-2 text-xs font-black text-white transition hover:bg-[#F28C28] hover:text-[#0E1B2A]"
              >
                {t.contact}
              </Link>
            </div>

          </div>
        </section>

      </main>

      <Footer
        locale={
          currentLocale
        }
      />
    </>
  );
}
