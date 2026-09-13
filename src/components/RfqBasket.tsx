"use client";

import {
  FormEvent,
  useEffect,
  useMemo,
  useState,
} from "react";

import Link from "next/link";
import {useSearchParams} from "next/navigation";

import {
  clearRfqBasket,
  getRfqBasket,
  removeRfqItem,
  updateRfqQuantity,
  type RfqBasketItem,
} from "@/lib/rfqBasket";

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

type ContainerPlan = {
  containerType: string;
  size: string;
  quantity: number;
  capacity: number;
  containers: number;
  fullContainers: number;
  lastContainerQty: number;
  freeCapacity: number;
  utilization: number;
};

type Tone =
  | "neutral"
  | "good"
  | "warning"
  | "danger";

const CONTAINER_PLAN_STORAGE_KEY =
  "kd-tire-container-plan";

const text = {
  fa: {
    eyebrow: "درخواست قیمت عمده",
    title: "لیست درخواست قیمت شما",
    description:
      "محصولات و مشخصات مورد نیاز را بررسی کنید، تعداد هر مورد را مشخص کنید و همه را در یک درخواست قیمت برای RAHVAR TIRE ارسال کنید.",

    emptyTitle: "لیست درخواست قیمت خالی است",
    emptyText:
      "برای شروع، وارد کاتالوگ شوید و لاستیک‌های مورد نیاز را به درخواست قیمت اضافه کنید.",
    openCatalogue: "رفتن به کاتالوگ",

    quantity: "تعداد",
    remove: "حذف",
    size: "سایز",
    pr: "PR",
    loadIndex: "Load Index",
    speed: "Speed Rating",
    rim: "Rim",
    tread: "عمق آج",
    reference: "کد Variant",

    summary: "خلاصه درخواست",
    differentItems: "Variant مختلف",
    totalTires: "تعداد کل حلقه",
    clear: "حذف همه محصولات",

    formTitle: "اطلاعات خریدار",
    company: "نام شرکت",
    companyPlaceholder: "نام شرکت",
    name: "نام و نام خانوادگی",
    namePlaceholder: "نام شما",
    email: "ایمیل",
    emailPlaceholder: "example@company.com",
    phone: "تلفن / واتساپ",
    phonePlaceholder: "+98 ...",
    destination: "مقصد حمل",
    destinationPlaceholder: "مثلاً بندرعباس، ایران",
    message: "توضیحات تکمیلی",
    messagePlaceholder:
      "شرایط سفارش، روش حمل، زمان مورد نظر یا هر توضیح دیگری.",

    submit: "ارسال درخواست قیمت عمده",
    sending: "در حال ارسال درخواست...",
    success: "درخواست قیمت شما با موفقیت ارسال شد.",
    error:
      "ارسال درخواست انجام نشد. لطفاً دوباره تلاش کنید.",

    continueShopping: "افزودن محصولات بیشتر",
    items: "محصولات درخواست",

    containerPlanning: "برنامه‌ریزی کانتینر",
    calculatorResult: "نتیجه Container Calculator",
    containerType: "نوع کانتینر",
    plannedSize: "سایز محاسبه‌شده",
    plannedQuantity: "تعداد برنامه‌ریزی‌شده",
    adjustPlannedQuantity: "تنظیم تعداد در همین صفحه",
    adjustPlannedQuantityHelp: "با تغییر این عدد، تعداد کانتینر، ظرفیت خالی و درصد استفاده فوراً دوباره محاسبه می‌شود.",
    quickFill: "تنظیم سریع ظرفیت کانتینر آخر",
    quickFillHelp: "درصد مورد نظر را انتخاب کنید تا تعداد سفارش بر اساس ظرفیت کانتینر آخر به‌صورت خودکار تنظیم شود.",
    fullCapacity: "پر کامل",
    optimizationTitle: "پیشنهاد بهینه‌سازی کانتینر",
    optimizationHelp: "RAHVAR TIRE نزدیک‌ترین حالت به ظرفیت کامل کانتینر را بر اساس Quantity فعلی پیشنهاد می‌دهد.",
    alreadyOptimized: "این برنامه از نظر ظرفیت کانتینر بهینه است.",
    alreadyOptimizedHelp: "کانتینر آخر 100٪ پر است و فضای خالی ثبت نشده است.",
    recommended: "پیشنهاد بهتر",
    addForFull: "افزودن برای تکمیل کانتینر",
    reduceForFull: "کاهش برای کانتینر کامل",
    addTires: "افزودن",
    reduceTires: "کاهش",
    newPlannedQuantity: "Quantity جدید",
    applySuggestion: "اعمال پیشنهاد",
    confirmedCapacity: "ظرفیت تأییدشده هر کانتینر",
    requiredContainers: "کانتینر مورد نیاز",
    fullContainers: "کانتینر کامل",
    lastContainer: "تعداد در کانتینر آخر",
    freeCapacity: "ظرفیت خالی کانتینر آخر",
    utilization: "استفاده از کانتینر آخر",

    editCalculation: "ویرایش محاسبه",
    removeCalculation: "حذف نتیجه محاسبه",
    addMatchingProducts: "لاستیک‌های این سایز",

    validationTitle: "بررسی تعداد سفارش",
    quantityAligned: "تعدادها هماهنگ هستند",
    quantityMismatch: "اختلاف در تعداد سفارش",
    containerOnly: "فقط برنامه کانتینر ثبت شده",
    containerOnlyText:
      "برای مقایسه Quantity، ابتدا لاستیک‌های مورد نظر را به RFQ اضافه کنید.",
    rfqQuantity: "مجموع محصولات RFQ",
    planQuantity: "تعداد Container Plan",
    difference: "اختلاف",
    validationMatch:
      "مجموع تعداد لاستیک‌های RFQ دقیقاً با تعداد برنامه‌ریزی‌شده کانتینر مطابقت دارد.",
    validationLower:
      "مجموع محصولات RFQ کمتر از تعداد برنامه‌ریزی‌شده کانتینر است.",
    validationHigher:
      "مجموع محصولات RFQ بیشتر از تعداد برنامه‌ریزی‌شده کانتینر است.",
    reviewWarning:
      "قبل از ارسال درخواست، اختلاف تعداد را بررسی کنید.",
    submitAnyway: "ارسال با وجود اختلاف",
    approvedMismatch: "ارسال با اختلاف تأیید شد",
    matchRfqToPlan: "هماهنگ‌کردن RFQ با Container Plan",
    matchPlanToRfq: "هماهنگ‌کردن Container Plan با RFQ",
    autoMatchHelp: "می‌توانید اختلاف تعداد را با یک کلیک از سمت RFQ یا Container Plan اصلاح کنید.",

    pcs: "حلقه",

    reviewStep: "بررسی محصولات",
    planStep: "بررسی کانتینر",
    detailsStep: "اطلاعات خریدار",
    readyStep: "آماده ارسال",
    jumpToBuyer: "ادامه و تکمیل اطلاعات خریدار",
    rfqStatus: "وضعیت درخواست",
    matchedStatus: "هماهنگ با Container Plan",
    mismatchStatus: "نیاز به بررسی تعداد",
    noPlanStatus: "بدون Container Plan",
    itemSummary: "خلاصه سفارش",
    selectedVariants: "Variant انتخاب‌شده",
  },

  en: {
    eyebrow: "Wholesale RFQ",
    title: "Your Quote Request",
    description:
      "Review the required tire variants, set quantities and send the complete request to RAHVAR TIRE in one wholesale inquiry.",

    emptyTitle: "Your quote request is empty",
    emptyText:
      "Open the catalogue and add the required tire variants to your quote request.",
    openCatalogue: "Open Catalogue",

    quantity: "Quantity",
    remove: "Remove",
    size: "Size",
    pr: "PR",
    loadIndex: "Load Index",
    speed: "Speed Rating",
    rim: "Rim",
    tread: "Tread Depth",
    reference: "Variant Reference",

    summary: "Request Summary",
    differentItems: "Different Variants",
    totalTires: "Total Tires",
    clear: "Clear All Products",

    formTitle: "Buyer Information",
    company: "Company Name",
    companyPlaceholder: "Company name",
    name: "Full Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "example@company.com",
    phone: "Phone / WhatsApp",
    phonePlaceholder: "+46 ...",
    destination: "Shipping Destination",
    destinationPlaceholder: "e.g. Bandar Abbas, Iran",
    message: "Additional Information",
    messagePlaceholder:
      "Order terms, shipping method, required delivery time or any additional information.",

    submit: "Send Wholesale RFQ",
    sending: "Sending Request...",
    success:
      "Your wholesale quote request has been sent successfully.",
    error:
      "We could not send your request. Please try again.",

    continueShopping: "Add More Products",
    items: "Requested Products",

    containerPlanning: "Container Planning",
    calculatorResult: "Container Calculator Result",
    containerType: "Container Type",
    plannedSize: "Calculated Tire Size",
    plannedQuantity: "Planned Quantity",
    adjustPlannedQuantity: "Adjust Quantity Here",
    adjustPlannedQuantityHelp: "Changing this value instantly recalculates containers, free capacity and utilization.",
    quickFill: "Quick Fill Last Container",
    quickFillHelp: "Choose a target utilization and the planned quantity will be adjusted automatically for the last container.",
    fullCapacity: "Full",
    optimizationTitle: "Container Optimization Suggestion",
    optimizationHelp: "RAHVAR TIRE suggests the nearest full-container quantity based on the current planned quantity.",
    alreadyOptimized: "This container plan is already optimized.",
    alreadyOptimizedHelp: "The last container is 100% utilized with no free capacity.",
    recommended: "Best Suggestion",
    addForFull: "Add to Fill Container",
    reduceForFull: "Reduce to Full Container",
    addTires: "Add",
    reduceTires: "Reduce",
    newPlannedQuantity: "New Quantity",
    applySuggestion: "Apply Suggestion",
    confirmedCapacity: "Confirmed Capacity per Container",
    requiredContainers: "Containers Required",
    fullContainers: "Full Containers",
    lastContainer: "Tires in Last Container",
    freeCapacity: "Free Capacity in Last Container",
    utilization: "Last Container Utilization",

    editCalculation: "Edit Calculation",
    removeCalculation: "Remove Calculation",
    addMatchingProducts: "Tires in This Size",

    validationTitle: "Order Quantity Check",
    quantityAligned: "Quantities Are Aligned",
    quantityMismatch: "Quantity Mismatch",
    containerOnly: "Container Plan Only",
    containerOnlyText:
      "Add tire variants to the RFQ before comparing product quantity with the container plan.",
    rfqQuantity: "RFQ Product Total",
    planQuantity: "Container Plan Quantity",
    difference: "Difference",
    validationMatch:
      "The RFQ tire quantity exactly matches the container plan quantity.",
    validationLower:
      "The RFQ product quantity is lower than the container plan quantity.",
    validationHigher:
      "The RFQ product quantity is higher than the container plan quantity.",
    reviewWarning:
      "Review the quantity difference before submitting the request.",
    submitAnyway: "Submit Despite Difference",
    approvedMismatch: "Mismatch Submission Approved",
    matchRfqToPlan: "Match RFQ to Container Plan",
    matchPlanToRfq: "Match Container Plan to RFQ",
    autoMatchHelp: "Fix the quantity difference in one click by adjusting either the RFQ or the container plan.",

    pcs: "tires",

    reviewStep: "Review Products",
    planStep: "Review Container",
    detailsStep: "Buyer Details",
    readyStep: "Ready to Send",
    jumpToBuyer: "Continue to Buyer Information",
    rfqStatus: "RFQ Status",
    matchedStatus: "Aligned with Container Plan",
    mismatchStatus: "Quantity Review Required",
    noPlanStatus: "No Container Plan",
    itemSummary: "Order Summary",
    selectedVariants: "Selected Variants",
  },

  ar: {
    eyebrow: "طلب سعر بالجملة",
    title: "قائمة طلب السعر",
    description:
      "راجع الإطارات المطلوبة وحدد كمية كل خيار ثم أرسل جميع المنتجات في طلب واحد إلى RAHVAR TIRE.",

    emptyTitle: "قائمة طلب السعر فارغة",
    emptyText:
      "افتح الكتالوج وأضف الإطارات المطلوبة إلى طلب السعر.",
    openCatalogue: "فتح الكتالوج",

    quantity: "الكمية",
    remove: "حذف",
    size: "المقاس",
    pr: "PR",
    loadIndex: "Load Index",
    speed: "Speed Rating",
    rim: "Rim",
    tread: "عمق المداس",
    reference: "مرجع الخيار",

    summary: "ملخص الطلب",
    differentItems: "خيارات مختلفة",
    totalTires: "إجمالي الإطارات",
    clear: "حذف جميع المنتجات",

    formTitle: "معلومات المشتري",
    company: "اسم الشركة",
    companyPlaceholder: "اسم الشركة",
    name: "الاسم الكامل",
    namePlaceholder: "اسمك",
    email: "البريد الإلكتروني",
    emailPlaceholder: "example@company.com",
    phone: "الهاتف / واتساب",
    phonePlaceholder: "+971 ...",
    destination: "وجهة الشحن",
    destinationPlaceholder: "مثال بندر عباس، إيران",
    message: "معلومات إضافية",
    messagePlaceholder:
      "شروط الطلب وطريقة الشحن والموعد المطلوب أو أي تفاصيل إضافية.",

    submit: "إرسال طلب سعر بالجملة",
    sending: "جارٍ إرسال الطلب...",
    success: "تم إرسال طلب السعر بنجاح.",
    error:
      "تعذر إرسال الطلب. يرجى المحاولة مرة أخرى.",

    continueShopping: "إضافة منتجات أخرى",
    items: "المنتجات المطلوبة",

    containerPlanning: "تخطيط الحاويات",
    calculatorResult: "نتيجة حاسبة الحاويات",
    containerType: "نوع الحاوية",
    plannedSize: "مقاس الإطار",
    plannedQuantity: "الكمية المخططة",
    adjustPlannedQuantity: "تعديل الكمية هنا",
    adjustPlannedQuantityHelp: "عند تغيير الكمية يتم تحديث عدد الحاويات والسعة الفارغة ونسبة الاستخدام فورًا.",
    quickFill: "تعبئة سريعة للحاوية الأخيرة",
    quickFillHelp: "اختر نسبة الاستخدام ليتم تعديل الكمية المخططة تلقائيًا حسب سعة الحاوية الأخيرة.",
    fullCapacity: "ممتلئة",
    optimizationTitle: "اقتراح تحسين الحاوية",
    optimizationHelp: "تقترح RAHVAR TIRE أقرب كمية للوصول إلى حاوية ممتلئة بناءً على الكمية الحالية.",
    alreadyOptimized: "خطة الحاوية محسّنة بالفعل.",
    alreadyOptimizedHelp: "الحاوية الأخيرة مستخدمة بنسبة 100٪ ولا توجد سعة فارغة.",
    recommended: "الاقتراح الأفضل",
    addForFull: "إضافة لإكمال الحاوية",
    reduceForFull: "تقليل للوصول إلى حاوية كاملة",
    addTires: "إضافة",
    reduceTires: "تقليل",
    newPlannedQuantity: "الكمية الجديدة",
    applySuggestion: "تطبيق الاقتراح",
    confirmedCapacity: "السعة المؤكدة لكل حاوية",
    requiredContainers: "الحاويات المطلوبة",
    fullContainers: "الحاويات الكاملة",
    lastContainer: "الإطارات في الحاوية الأخيرة",
    freeCapacity: "السعة الفارغة في الحاوية الأخيرة",
    utilization: "استخدام الحاوية الأخيرة",

    editCalculation: "تعديل الحساب",
    removeCalculation: "حذف الحساب",
    addMatchingProducts: "إطارات بهذا المقاس",

    validationTitle: "مراجعة كمية الطلب",
    quantityAligned: "الكميات متطابقة",
    quantityMismatch: "اختلاف في الكمية",
    containerOnly: "تم تسجيل خطة الحاوية فقط",
    containerOnlyText:
      "أضف الإطارات إلى RFQ أولاً لمقارنة الكمية مع خطة الحاوية.",
    rfqQuantity: "إجمالي منتجات RFQ",
    planQuantity: "كمية خطة الحاوية",
    difference: "الفرق",
    validationMatch:
      "كمية الإطارات في RFQ مطابقة تمامًا لخطة الحاوية.",
    validationLower:
      "كمية RFQ أقل من الكمية المخططة للحاوية.",
    validationHigher:
      "كمية RFQ أكبر من الكمية المخططة للحاوية.",
    reviewWarning:
      "راجع فرق الكمية قبل إرسال الطلب.",
    submitAnyway: "الإرسال رغم وجود فرق",
    approvedMismatch:
      "تم تأكيد الإرسال مع وجود فرق",
    matchRfqToPlan: "مطابقة RFQ مع خطة الحاوية",
    matchPlanToRfq: "مطابقة خطة الحاوية مع RFQ",
    autoMatchHelp: "يمكنك تصحيح فرق الكمية بنقرة واحدة عبر تعديل RFQ أو خطة الحاوية.",

    pcs: "إطار",

    reviewStep: "مراجعة المنتجات",
    planStep: "مراجعة الحاوية",
    detailsStep: "معلومات المشتري",
    readyStep: "جاهز للإرسال",
    jumpToBuyer: "متابعة وإكمال معلومات المشتري",
    rfqStatus: "حالة الطلب",
    matchedStatus: "متطابق مع خطة الحاوية",
    mismatchStatus: "يحتاج إلى مراجعة الكمية",
    noPlanStatus: "بدون خطة حاوية",
    itemSummary: "ملخص الطلب",
    selectedVariants: "الخيارات المحددة",
  },
};

function safeNumber(
  value: string | null
) {
  if (
    value === null ||
    value === ""
  ) {
    return null;
  }

  const parsed =
    Number(value);

  if (
    !Number.isFinite(parsed) ||
    parsed < 0
  ) {
    return null;
  }

  return parsed;
}

function getUtilizationTone(
  utilization: number
): Tone {
  if (utilization >= 100) {
    return "good";
  }

  if (utilization >= 70) {
    return "warning";
  }

  return "danger";
}

function getFreeCapacityTone(
  freeCapacity: number,
  capacity: number
): Tone {
  if (freeCapacity === 0) {
    return "good";
  }

  if (capacity <= 0) {
    return "neutral";
  }

  const freeRatio =
    freeCapacity /
    capacity;

  if (freeRatio <= 0.1) {
    return "good";
  }

  if (freeRatio <= 0.3) {
    return "warning";
  }

  return "danger";
}

export default function RfqBasket({
  locale,
}: Props) {
  const t =
    text[locale];

  const searchParams =
    useSearchParams();

  const [
    items,
    setItems,
  ] =
    useState<RfqBasketItem[]>(
      []
    );

  const [
    loaded,
    setLoaded,
  ] =
    useState(false);

  const [
    status,
    setStatus,
  ] =
    useState<FormStatus>(
      "idle"
    );

  const [
    hideContainerPlan,
    setHideContainerPlan,
  ] =
    useState(false);

  const [
    allowMismatchSubmit,
    setAllowMismatchSubmit,
  ] =
    useState(false);

  const urlContainerPlan =
    useMemo<ContainerPlan | null>(
      () => {
        const containerType =
          searchParams.get(
            "containerType"
          );

        const size =
          searchParams.get(
            "size"
          );

        const quantity =
          safeNumber(
            searchParams.get(
              "quantity"
            )
          );

        const capacity =
          safeNumber(
            searchParams.get(
              "capacity"
            )
          );

        const containers =
          safeNumber(
            searchParams.get(
              "containers"
            )
          );

        const fullContainers =
          safeNumber(
            searchParams.get(
              "fullContainers"
            )
          );

        const lastContainerQty =
          safeNumber(
            searchParams.get(
              "lastContainerQty"
            )
          );

        const freeCapacity =
          safeNumber(
            searchParams.get(
              "freeCapacity"
            )
          );

        const utilization =
          safeNumber(
            searchParams.get(
              "utilization"
            )
          );

        if (
          !containerType ||
          !size ||
          quantity === null ||
          capacity === null ||
          containers === null ||
          fullContainers === null ||
          lastContainerQty === null ||
          freeCapacity === null ||
          utilization === null
        ) {
          return null;
        }

        return {
          containerType,
          size,
          quantity,
          capacity,
          containers,
          fullContainers,
          lastContainerQty,
          freeCapacity,
          utilization,
        };
      },
      [searchParams]
    );

  const [
    persistedContainerPlan,
    setPersistedContainerPlan,
  ] =
    useState<ContainerPlan | null>(
      null
    );

  const baseContainerPlan =
    hideContainerPlan
      ? null
      : urlContainerPlan ??
        persistedContainerPlan;

  const [
    plannedQuantity,
    setPlannedQuantity,
  ] =
    useState<number | null>(
      null
    );

  const containerPlan =
    useMemo<ContainerPlan | null>(
      () => {
        if (
          !baseContainerPlan
        ) {
          return null;
        }

        const quantity =
          Math.max(
            1,
            Math.floor(
              plannedQuantity ??
                baseContainerPlan.quantity
            )
          );

        const capacity =
          baseContainerPlan.capacity;

        if (
          capacity <= 0
        ) {
          return {
            ...baseContainerPlan,
            quantity,
          };
        }

        const containers =
          Math.ceil(
            quantity /
              capacity
          );

        const fullContainers =
          Math.floor(
            quantity /
              capacity
          );

        const remainder =
          quantity %
          capacity;

        const lastContainerQty =
          remainder === 0
            ? capacity
            : remainder;

        const freeCapacity =
          remainder === 0
            ? 0
            : capacity -
              remainder;

        const utilization =
          remainder === 0
            ? 100
            : (remainder /
                capacity) *
              100;

        return {
          ...baseContainerPlan,
          quantity,
          containers,
          fullContainers,
          lastContainerQty,
          freeCapacity,
          utilization,
        };
      },
      [
        baseContainerPlan,
        plannedQuantity,
      ]
    );

  useEffect(() => {
    captureLeadAttribution();

    const refreshBasket =
      () => {
        setItems(
          getRfqBasket()
        );
      };

    const refreshContainerPlan =
      () => {
        try {
          const saved =
            window.localStorage.getItem(
              CONTAINER_PLAN_STORAGE_KEY
            );

          if (!saved) {
            setPersistedContainerPlan(
              null
            );
            return;
          }

          const parsed =
            JSON.parse(saved) as ContainerPlan;

          if (
            parsed &&
            typeof parsed.containerType ===
              "string" &&
            typeof parsed.size ===
              "string" &&
            Number.isFinite(
              parsed.quantity
            ) &&
            Number.isFinite(
              parsed.capacity
            )
          ) {
            setPersistedContainerPlan(
              parsed
            );
          } else {
            window.localStorage.removeItem(
              CONTAINER_PLAN_STORAGE_KEY
            );
            setPersistedContainerPlan(
              null
            );
          }
        } catch {
          window.localStorage.removeItem(
            CONTAINER_PLAN_STORAGE_KEY
          );
          setPersistedContainerPlan(
            null
          );
        }
      };

    const handleStorage =
      (event: StorageEvent) => {
        refreshBasket();

        if (
          event.key ===
          CONTAINER_PLAN_STORAGE_KEY
        ) {
          refreshContainerPlan();
        }
      };

    refreshBasket();
    refreshContainerPlan();
    setLoaded(true);

    window.addEventListener(
      "kd:rfq-basket-change",
      refreshBasket
    );

    window.addEventListener(
      "storage",
      handleStorage
    );

    return () => {
      window.removeEventListener(
        "kd:rfq-basket-change",
        refreshBasket
      );

      window.removeEventListener(
        "storage",
        handleStorage
      );
    };
  }, []);

  useEffect(() => {
    if (
      !containerPlan ||
      hideContainerPlan
    ) {
      return;
    }

    try {
      window.localStorage.setItem(
        CONTAINER_PLAN_STORAGE_KEY,
        JSON.stringify(
          containerPlan
        )
      );

    } catch {
      // Keep the RFQ usable even if browser storage is unavailable.
    }
  }, [
    containerPlan,
    hideContainerPlan,
  ]);

  const totalQuantity =
    useMemo(() => {
      return items.reduce(
        (
          total,
          item
        ) =>
          total +
          Number(
            item.quantity || 0
          ),
        0
      );
    }, [items]);

  const quantityValidation =
    useMemo(() => {
      if (
        !containerPlan
      ) {
        return null;
      }

      if (
        items.length === 0
      ) {
        return {
          type:
            "empty" as const,

          difference:
            null,
        };
      }

      const difference =
        totalQuantity -
        containerPlan.quantity;

      if (
        difference === 0
      ) {
        return {
          type:
            "match" as const,

          difference: 0,
        };
      }

      if (
        difference < 0
      ) {
        return {
          type:
            "lower" as const,

          difference:
            Math.abs(
              difference
            ),
        };
      }

      return {
        type:
          "higher" as const,

        difference:
          Math.abs(
            difference
          ),
      };
    }, [
      containerPlan,
      items.length,
      totalQuantity,
    ]);

  const hasMismatch =
    quantityValidation?.type ===
      "lower" ||
    quantityValidation?.type ===
      "higher";

  const containerOptimization =
    useMemo(() => {
      if (
        !containerPlan ||
        containerPlan.capacity <= 0
      ) {
        return null;
      }

      const {
        quantity,
        capacity,
      } = containerPlan;

      const remainder =
        quantity % capacity;

      if (remainder === 0) {
        return {
          optimized: true as const,
          add: null,
          reduce: null,
          recommended: null,
        };
      }

      const addAmount =
        capacity - remainder;

      const addTarget =
        quantity + addAmount;

      const reduceTarget =
        quantity - remainder;

      const reduceAmount =
        remainder;

      const canReduce =
        reduceTarget >= capacity;

      const recommended =
        canReduce &&
        reduceAmount < addAmount
          ? "reduce" as const
          : "add" as const;

      return {
        optimized: false as const,
        add: {
          amount: addAmount,
          target: addTarget,
          containers:
            addTarget / capacity,
        },
        reduce: canReduce
          ? {
              amount: reduceAmount,
              target: reduceTarget,
              containers:
                reduceTarget / capacity,
            }
          : null,
        recommended,
      };
    }, [containerPlan]);

  useEffect(() => {
    setAllowMismatchSubmit(
      false
    );
  }, [
    totalQuantity,
    containerPlan?.quantity,
  ]);

  function handlePlannedQuantity(
    value: number
  ) {
    if (
      !Number.isFinite(
        value
      )
    ) {
      return;
    }

    setPlannedQuantity(
      Math.max(
        1,
        Math.floor(
          value
        )
      )
    );

    setAllowMismatchSubmit(
      false
    );

    setStatus(
      "idle"
    );
  }

  function handleQuickFill(
    percent: number
  ) {
    if (
      !containerPlan ||
      containerPlan.capacity <= 0
    ) {
      return;
    }

    const currentContainerCount =
      Math.max(
        1,
        Math.ceil(
          containerPlan.quantity /
            containerPlan.capacity
        )
      );

    const fullContainersBeforeLast =
      Math.max(
        0,
        currentContainerCount -
          1
      );

    const lastContainerTarget =
      percent >= 100
        ? containerPlan.capacity
        : Math.max(
            1,
            Math.round(
              containerPlan.capacity *
                (percent / 100)
            )
          );

    const targetQuantity =
      fullContainersBeforeLast *
        containerPlan.capacity +
      lastContainerTarget;

    handlePlannedQuantity(
      targetQuantity
    );
  }

  function handleMatchPlanToRfq() {
    if (
      !containerPlan ||
      totalQuantity <= 0
    ) {
      return;
    }

    handlePlannedQuantity(
      totalQuantity
    );
  }

  function handleMatchRfqToPlan() {
    if (
      !containerPlan ||
      items.length === 0 ||
      totalQuantity <= 0
    ) {
      return;
    }

    const targetTotal =
      Math.max(
        items.length,
        Math.floor(
          containerPlan.quantity
        )
      );

    const proportional =
      items.map((item) => {
        const exact =
          (item.quantity /
            totalQuantity) *
          targetTotal;

        const quantity =
          Math.max(
            1,
            Math.floor(exact)
          );

        return {
          id: item.id,
          exact,
          quantity,
        };
      });

    let assigned =
      proportional.reduce(
        (sum, item) =>
          sum +
          item.quantity,
        0
      );

    if (assigned < targetTotal) {
      const order =
        [...proportional].sort(
          (a, b) =>
            (b.exact -
              Math.floor(
                b.exact
              )) -
            (a.exact -
              Math.floor(
                a.exact
              ))
        );

      let index = 0;

      while (
        assigned < targetTotal
      ) {
        order[index % order.length].quantity += 1;
        assigned += 1;
        index += 1;
      }
    }

    if (assigned > targetTotal) {
      const order =
        [...proportional].sort(
          (a, b) =>
            b.quantity -
            a.quantity
        );

      let index = 0;

      while (
        assigned > targetTotal &&
        order.some(
          (item) =>
            item.quantity > 1
        )
      ) {
        const current =
          order[index % order.length];

        if (
          current.quantity > 1
        ) {
          current.quantity -= 1;
          assigned -= 1;
        }

        index += 1;
      }
    }

    proportional.forEach(
      (item) => {
        const target =
          proportional.find(
            (entry) =>
              entry.id ===
              item.id
          );

        if (!target) {
          return;
        }

        updateRfqQuantity(
          item.id,
          target.quantity
        );
      }
    );

    setItems(
      getRfqBasket()
    );

    setAllowMismatchSubmit(
      false
    );

    setStatus(
      "idle"
    );
  }

  function handleRemoveContainerPlan() {
    setHideContainerPlan(
      true
    );

    setPlannedQuantity(
      null
    );

    setPersistedContainerPlan(
      null
    );

    try {
      window.localStorage.removeItem(
        CONTAINER_PLAN_STORAGE_KEY
      );
    } catch {
      // Ignore storage errors and keep the page usable.
    }

    setAllowMismatchSubmit(
      false
    );

    setStatus(
      "idle"
    );
  }

  function handleRemove(
    id: string
  ) {
    const updated =
      removeRfqItem(id);

    setItems(updated);

    setStatus("idle");
  }

  function handleQuantity(
    id: string,
    quantity: number
  ) {
    if (
      !Number.isFinite(
        quantity
      )
    ) {
      return;
    }

    const updated =
      updateRfqQuantity(
        id,
        Math.max(
          1,
          Math.floor(
            quantity
          )
        )
      );

    setItems(updated);

    setStatus("idle");
  }

  function handleClear() {
    clearRfqBasket();

    setItems([]);

    setStatus("idle");
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (
      items.length === 0 &&
      !containerPlan
    ) {
      return;
    }

    if (
      hasMismatch &&
      !allowMismatchSubmit
    ) {
      return;
    }

    setStatus(
      "sending"
    );

    const form =
      event.currentTarget;

    const formData =
      new FormData(form);

    const payload = {
      type:
        "multi_product_rfq",

      website:
        formData
          .get("website")
          ?.toString() ||
        "",

      company:
        formData
          .get("company")
          ?.toString() ||
        "",

      name:
        formData
          .get("name")
          ?.toString() ||
        "",

      email:
        formData
          .get("email")
          ?.toString() ||
        "",

      phone:
        formData
          .get("phone")
          ?.toString() ||
        "",

      destination:
        formData
          .get("destination")
          ?.toString() ||
        "",

      message:
        formData
          .get("message")
          ?.toString() ||
        "",

      locale,

      attribution:
        getLeadAttribution(),

      items,

      containerPlan,

      quantityValidation:
        containerPlan
          ? {
              rfqQuantity:
                totalQuantity,

              plannedQuantity:
                containerPlan.quantity,

              difference:
                items.length >
                0
                  ? totalQuantity -
                    containerPlan.quantity
                  : null,

              mismatch:
                hasMismatch,
            }
          : null,
    };

    try {
      const response =
        await fetch(
          "/api/inquiry",
          {
            method:
              "POST",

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
        type: "multi_product_rfq",
        locale,
        product: `${items.length} RFQ items`,
      });

      clearRfqBasket();

      setItems([]);

      setHideContainerPlan(
        true
      );

      setPersistedContainerPlan(
        null
      );

      setPlannedQuantity(
        null
      );

      try {
        window.localStorage.removeItem(
          CONTAINER_PLAN_STORAGE_KEY
        );
      } catch {
        // Ignore storage errors after a successful submission.
      }

      form.reset();
    } catch (error) {
      console.error(
        error
      );

      setStatus(
        "error"
      );
    }
  }

  if (!loaded) {
    return (
      <section className="min-h-[520px] bg-[#F7F4EE] pb-16 pt-28">

        <div className="mx-auto max-w-7xl px-6">

          <div className="h-[360px] animate-pulse rounded-[24px] bg-white" />

        </div>

      </section>
    );
  }

  if (
    items.length === 0 &&
    !containerPlan &&
    status !==
      "success"
  ) {
    return (
      <section className="min-h-[560px] bg-[#F7F4EE] pb-16 pt-28">

        <div className="mx-auto max-w-4xl px-6 text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-3xl shadow-sm">
            +
          </div>

          <p className="mt-8 text-sm font-black text-[#14757A]">
            RAHVAR TIRE
          </p>

          <h1 className="mt-3 text-4xl font-black md:text-6xl">
            {t.emptyTitle}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#6F7782]">
            {t.emptyText}
          </p>

          <Link
            href={`/${locale}/products`}
            className="mt-8 inline-flex rounded-xl bg-[#F28C28] px-7 py-4 font-black text-[#0E1B2A]"
          >
            {t.openCatalogue}
          </Link>

        </div>

      </section>
    );
  }

  if (
    items.length === 0 &&
    !containerPlan &&
    status ===
      "success"
  ) {
    return (
      <section className="min-h-[560px] bg-[#F7F4EE] pb-16 pt-28">

        <div className="mx-auto max-w-4xl px-6 text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#14757A] text-3xl text-white">
            ✓
          </div>

          <h1 className="mt-7 text-4xl font-black md:text-5xl">
            {t.success}
          </h1>

          <Link
            href={`/${locale}/products`}
            className="mt-8 inline-flex rounded-xl bg-[#F28C28] px-7 py-4 font-black text-[#0E1B2A]"
          >
            {t.continueShopping}
          </Link>

        </div>

      </section>
    );
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#0E1B2A]/10 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0E1B2A] outline-none transition placeholder:font-normal placeholder:text-[#0E1B2A]/30 focus:border-[#F28C28] focus:bg-white focus:ring-4 focus:ring-[#F28C28]/10";

  const utilizationTone =
    containerPlan
      ? getUtilizationTone(
          containerPlan.utilization
        )
      : "neutral";

  const freeCapacityTone =
    containerPlan
      ? getFreeCapacityTone(
          containerPlan.freeCapacity,
          containerPlan.capacity
        )
      : "neutral";

  return (
    <>
      <section className="relative overflow-hidden bg-[#0E1B2A] pb-10 pt-28 text-white">

        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#14757A]/20 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6">

          <p className="text-[11px] font-black tracking-[0.14em] text-[#F28C28]">
            {t.eyebrow}
          </p>

          <h1 className="mt-2 max-w-4xl text-3xl font-black leading-tight md:text-5xl">
            {t.title}
          </h1>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-white/60 md:text-[15px]">
            {t.description}
          </p>

        </div>

      </section>

      <section className="border-b border-[#0E1B2A]/5 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-3.5">

          <div className="grid gap-2 sm:grid-cols-3">

            <FlowStep
              number="01"
              title={t.reviewStep}
              active={items.length > 0}
            />

            <FlowStep
              number="02"
              title={
                containerPlan
                  ? t.planStep
                  : t.detailsStep
              }
              active={
                containerPlan
                  ? Boolean(containerPlan)
                  : true
              }
            />

            <FlowStep
              number="03"
              title={t.readyStep}
              active={
                items.length > 0 &&
                (!hasMismatch ||
                  allowMismatchSubmit)
              }
            />

          </div>

        </div>
      </section>

      <section className="bg-[#F7F4EE] py-10 md:py-12">

        <div className="mx-auto max-w-7xl px-6">

          {containerPlan && (
            <section className="mb-8 overflow-hidden rounded-[30px] border border-[#14757A]/15 bg-white shadow-[0_20px_70px_rgba(14,27,42,0.07)]">

              <div className="bg-[#12304A] px-7 py-6 text-white md:px-9">

                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                  <div>

                    <p className="text-sm font-black text-[#F28C28]">
                      {t.calculatorResult}
                    </p>

                    <h2 className="mt-2 text-3xl font-black">
                      {t.containerPlanning}
                    </h2>

                  </div>

                  <div
                    dir="ltr"
                    className="rounded-2xl bg-[#F28C28] px-6 py-4 text-center text-[#0E1B2A]"
                  >

                    <p className="text-[26px] font-black md:text-3xl">
                      {containerPlan.containers}
                    </p>

                    <p className="text-xs font-black">
                      {containerPlan.containerType}
                    </p>

                  </div>

                </div>

              </div>

              <div className="p-7 md:p-9">

                <div className="mb-6 rounded-2xl border border-[#14757A]/15 bg-[#F7FBFA] p-5">

                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                      <p className="text-sm font-black text-[#14757A]">
                        {t.adjustPlannedQuantity}
                      </p>

                      <p className="mt-1 max-w-2xl text-sm leading-6 text-[#6F7782]">
                        {t.adjustPlannedQuantityHelp}
                      </p>

                    </div>

                    <div
                      dir="ltr"
                      className="flex w-full max-w-[340px] overflow-hidden rounded-xl border border-[#0E1B2A]/10 bg-white shadow-sm"
                    >

                      <button
                        type="button"
                        aria-label="Decrease planned quantity"
                        onClick={() =>
                          handlePlannedQuantity(
                            containerPlan.quantity -
                              1
                          )
                        }
                        className="w-14 shrink-0 text-xl font-black text-[#0E1B2A] transition hover:bg-[#F7F4EE]"
                      >
                        −
                      </button>

                      <input
                        type="number"
                        min="1"
                        step="1"
                        value={
                          containerPlan.quantity
                        }
                        onChange={(
                          event
                        ) =>
                          handlePlannedQuantity(
                            Number(
                              event.target.value
                            )
                          )
                        }
                        className="min-w-0 flex-1 border-x border-[#0E1B2A]/10 bg-white px-3 py-3.5 text-center text-xl font-black text-[#0E1B2A] outline-none"
                      />

                      <button
                        type="button"
                        aria-label="Increase planned quantity"
                        onClick={() =>
                          handlePlannedQuantity(
                            containerPlan.quantity +
                              1
                          )
                        }
                        className="w-14 shrink-0 text-xl font-black text-[#0E1B2A] transition hover:bg-[#F7F4EE]"
                      >
                        +
                      </button>

                    </div>

                  </div>

                  <div className="mt-5 border-t border-[#14757A]/10 pt-5">

                    <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">

                      <div>
                        <p className="text-sm font-black text-[#0E1B2A]">
                          {t.quickFill}
                        </p>

                        <p className="mt-1 text-xs leading-6 text-[#6F7782]">
                          {t.quickFillHelp}
                        </p>
                      </div>

                      <p
                        dir="ltr"
                        className="text-[10px] font-bold text-[#6F7782]"
                      >
                        {containerPlan.capacity} {t.pcs} / {containerPlan.containerType}
                      </p>

                    </div>

                    <div
                      dir="ltr"
                      className="mt-4 grid grid-cols-3 gap-3"
                    >

                      <button
                        type="button"
                        onClick={() =>
                          handleQuickFill(
                            80
                          )
                        }
                        className="rounded-xl border border-[#0E1B2A]/10 bg-white px-4 py-3 text-sm font-black text-[#0E1B2A] transition hover:border-[#F28C28] hover:bg-[#FFF7EC]"
                      >
                        80%
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleQuickFill(
                            90
                          )
                        }
                        className="rounded-xl border border-[#F28C28]/35 bg-[#FFF7EC] px-4 py-3 text-sm font-black text-[#C96D0B] transition hover:border-[#F28C28] hover:bg-[#FFF0D8]"
                      >
                        90%
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleQuickFill(
                            100
                          )
                        }
                        className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-black text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-100"
                      >
                        100% {t.fullCapacity}
                      </button>

                    </div>

                  </div>

                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                  <PlanCard
                    label={t.containerType}
                    value={containerPlan.containerType}
                  />

                  <PlanCard
                    label={t.plannedSize}
                    value={containerPlan.size}
                  />

                  <PlanCard
                    label={t.plannedQuantity}
                    value={`${containerPlan.quantity} ${t.pcs}`}
                  />

                  <PlanCard
                    label={t.confirmedCapacity}
                    value={`${containerPlan.capacity} ${t.pcs}`}
                  />

                  <PlanCard
                    label={t.requiredContainers}
                    value={`${containerPlan.containers}`}
                    tone="neutral"
                  />

                  <PlanCard
                    label={t.fullContainers}
                    value={`${containerPlan.fullContainers}`}
                    tone={
                      containerPlan.fullContainers >
                      0
                        ? "good"
                        : "neutral"
                    }
                  />

                  <PlanCard
                    label={t.lastContainer}
                    value={`${containerPlan.lastContainerQty} ${t.pcs}`}
                    tone={
                      utilizationTone
                    }
                  />

                  <PlanCard
                    label={t.freeCapacity}
                    value={`${containerPlan.freeCapacity} ${t.pcs}`}
                    tone={
                      freeCapacityTone
                    }
                  />

                </div>

                <div
                  className={`mt-6 rounded-2xl border p-5 ${
                    utilizationTone ===
                    "good"
                      ? "border-emerald-200 bg-emerald-50"
                      : utilizationTone ===
                          "warning"
                        ? "border-orange-200 bg-orange-50"
                        : "border-red-200 bg-red-50"
                  }`}
                >

                  <div className="flex items-center justify-between gap-5">

                    <span className="text-sm font-bold text-[#6F7782]">
                      {t.utilization}
                    </span>

                    <strong
                      dir="ltr"
                      className={`${
                        utilizationTone ===
                        "good"
                          ? "text-emerald-700"
                          : utilizationTone ===
                              "warning"
                            ? "text-orange-700"
                            : "text-red-700"
                      }`}
                    >
                      {containerPlan.utilization.toFixed(
                        1
                      )}
                      %
                    </strong>

                  </div>

                  <div className="mt-4 h-3 overflow-hidden rounded-full bg-black/10">

                    <div
                      className={`h-full rounded-full transition-all ${
                        utilizationTone ===
                        "good"
                          ? "bg-emerald-600"
                          : utilizationTone ===
                              "warning"
                            ? "bg-[#F28C28]"
                            : "bg-red-600"
                      }`}
                      style={{
                        width:
                          `${Math.min(
                            100,
                            containerPlan.utilization
                          )}%`,
                      }}
                    />

                  </div>

                </div>

                {containerOptimization && (
                  <div className="mt-6 rounded-2xl border border-[#0E1B2A]/10 bg-white p-5 shadow-sm md:p-6">

                    <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">

                      <div>
                        <p className="text-sm font-black text-[#14757A]">
                          {t.optimizationTitle}
                        </p>

                        <p className="mt-1 max-w-3xl text-sm leading-6 text-[#6F7782]">
                          {containerOptimization.optimized
                            ? t.alreadyOptimizedHelp
                            : t.optimizationHelp}
                        </p>
                      </div>

                      {containerOptimization.optimized && (
                        <span className="inline-flex w-fit rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-black text-emerald-800">
                          ✓ 100%
                        </span>
                      )}

                    </div>

                    {containerOptimization.optimized ? (
                      <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                        <p className="font-black text-emerald-800">
                          ✓ {t.alreadyOptimized}
                        </p>
                      </div>
                    ) : (
                      <div className="mt-5 grid gap-4 lg:grid-cols-2">

                        {containerOptimization.add && (
                          <OptimizationCard
                            title={t.addForFull}
                            actionLabel={`${t.addTires} ${containerOptimization.add.amount} ${t.pcs}`}
                            quantityLabel={t.newPlannedQuantity}
                            targetQuantity={containerOptimization.add.target}
                            pcsLabel={t.pcs}
                            containerCount={containerOptimization.add.containers}
                            containerType={containerPlan.containerType}
                            buttonLabel={t.applySuggestion}
                            recommended={containerOptimization.recommended === "add"}
                            recommendedLabel={t.recommended}
                            tone="add"
                            onApply={() =>
                              handlePlannedQuantity(
                                containerOptimization.add!.target
                              )
                            }
                          />
                        )}

                        {containerOptimization.reduce && (
                          <OptimizationCard
                            title={t.reduceForFull}
                            actionLabel={`${t.reduceTires} ${containerOptimization.reduce.amount} ${t.pcs}`}
                            quantityLabel={t.newPlannedQuantity}
                            targetQuantity={containerOptimization.reduce.target}
                            pcsLabel={t.pcs}
                            containerCount={containerOptimization.reduce.containers}
                            containerType={containerPlan.containerType}
                            buttonLabel={t.applySuggestion}
                            recommended={containerOptimization.recommended === "reduce"}
                            recommendedLabel={t.recommended}
                            tone="reduce"
                            onApply={() =>
                              handlePlannedQuantity(
                                containerOptimization.reduce!.target
                              )
                            }
                          />
                        )}

                      </div>
                    )}

                  </div>
                )}

                <div className="mt-7 flex flex-wrap gap-3">

                  <Link
                    href={`/${locale}/container-calculator`}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#0E1B2A]/10 bg-white px-5 py-3 text-sm font-black text-[#0E1B2A] transition hover:border-[#F28C28] hover:bg-[#FFF7EC]"
                  >
                    {t.editCalculation}
                  </Link>

                  <Link
                    href={`/${locale}/products?size=${encodeURIComponent(
                      containerPlan.size
                    )}`}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#F28C28]/35 bg-[#0E1B2A] px-5 py-3 text-sm font-black shadow-sm transition hover:border-[#F28C28] hover:bg-[#17324B]"
                  >
                    <span className="font-black !text-[#FF9B35]">
                      {t.addMatchingProducts}
                    </span>
                  </Link>

                  <button
                    type="button"
                    onClick={
                      handleRemoveContainerPlan
                    }
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-black text-red-700 transition hover:bg-red-100"
                  >
                    {t.removeCalculation}
                  </button>

                </div>

              </div>

            </section>
          )}

          {containerPlan &&
            quantityValidation && (
              <section
                className={`mb-12 rounded-[28px] border p-6 shadow-sm md:p-8 ${
                  quantityValidation.type ===
                  "match"
                    ? "border-[#14757A]/25 bg-[#EAF5F2]"
                    : quantityValidation.type ===
                        "empty"
                      ? "border-[#F28C28]/30 bg-[#FFF7EC]"
                      : "border-red-200 bg-[#FFF0F0]"
                }`}
              >

                <div className="flex flex-col gap-7 xl:flex-row xl:items-center xl:justify-between">

                  <div className="max-w-2xl">

                    <p
                      className={`text-xs font-black ${
                        quantityValidation.type ===
                        "match"
                          ? "text-[#14757A]"
                          : quantityValidation.type ===
                              "empty"
                            ? "text-[#B8630A]"
                            : "text-red-700"
                      }`}
                    >
                      {t.validationTitle}
                    </p>

                    <h2 className="mt-2 text-2xl font-black text-[#0E1B2A] md:text-3xl">

                      {quantityValidation.type ===
                      "match"
                        ? `✓ ${t.quantityAligned}`
                        : quantityValidation.type ===
                            "empty"
                          ? t.containerOnly
                          : `! ${t.quantityMismatch}`}

                    </h2>

                    <p className="mt-3 leading-7 text-[#6F7782]">

                      {quantityValidation.type ===
                      "match"
                        ? t.validationMatch
                        : quantityValidation.type ===
                            "lower"
                          ? t.validationLower
                          : quantityValidation.type ===
                              "higher"
                            ? t.validationHigher
                            : t.containerOnlyText}

                    </p>

                  </div>

                  <div className="grid w-full gap-3 sm:grid-cols-3 xl:max-w-[570px]">

                    <ValidationCard
                      label={t.rfqQuantity}
                      value={
                        quantityValidation.type ===
                        "empty"
                          ? "—"
                          : `${totalQuantity} ${t.pcs}`
                      }
                      good={
                        quantityValidation.type ===
                        "match"
                      }
                    />

                    <ValidationCard
                      label={t.planQuantity}
                      value={`${containerPlan.quantity} ${t.pcs}`}
                      good={
                        quantityValidation.type ===
                        "match"
                      }
                    />

                    <ValidationCard
                      label={t.difference}
                      value={
                        quantityValidation.difference ===
                        null
                          ? "—"
                          : `${quantityValidation.difference} ${t.pcs}`
                      }
                      good={
                        quantityValidation.type ===
                        "match"
                      }
                      warning={
                        hasMismatch
                      }
                    />

                  </div>

                </div>

                {hasMismatch && (
                  <div className="mt-7 border-t border-red-200 pt-6">

                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">

                      <div>

                        <p className="font-black text-red-700">
                          {t.reviewWarning}
                        </p>

                        <p className="mt-1 text-sm leading-6 text-[#6F7782]">
                          {t.autoMatchHelp}
                        </p>

                      </div>

                      <div className="flex flex-wrap gap-3">

                        <button
                          type="button"
                          onClick={handleMatchRfqToPlan}
                          className="rounded-xl border border-[#F28C28]/35 bg-[#FFF7EC] px-5 py-3 text-sm font-black text-[#9A4C00] transition hover:border-[#F28C28] hover:bg-[#FFE9CC]"
                        >
                          {t.matchRfqToPlan}
                        </button>

                        <button
                          type="button"
                          onClick={handleMatchPlanToRfq}
                          className="rounded-xl bg-[#0E1B2A] px-5 py-3 text-sm font-black text-white transition hover:bg-[#17324B]"
                        >
                          {t.matchPlanToRfq}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setAllowMismatchSubmit(
                              true
                            )
                          }
                          className={`rounded-xl px-5 py-3 text-sm font-black transition ${
                            allowMismatchSubmit
                              ? "bg-[#14757A] text-white"
                              : "border border-red-300 bg-white text-red-700 hover:bg-red-50"
                          }`}
                        >
                          {allowMismatchSubmit
                            ? `✓ ${t.approvedMismatch}`
                            : t.submitAnyway}
                        </button>

                      </div>

                    </div>

                  </div>
                )}

              </section>
            )}

          <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">

            <div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

                <div>

                  <p className="text-sm font-black text-[#14757A]">
                    {t.itemSummary}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-3">

                    <h2 className="text-3xl font-black">
                      {t.items}
                    </h2>

                    <span className="rounded-full bg-[#0E1B2A] px-3 py-1.5 text-xs font-black text-white">
                      {items.length} {t.selectedVariants}
                    </span>

                    <span className="rounded-full bg-[#FFF0D8] px-3 py-1.5 text-xs font-black text-[#9A4C00]">
                      {totalQuantity} {t.pcs}
                    </span>

                  </div>

                </div>

                <Link
                  href={`/${locale}/products`}
                  className="w-fit rounded-xl border border-[#0E1B2A]/10 bg-white px-5 py-3 text-sm font-black text-[#0E1B2A] transition hover:border-[#F28C28] hover:bg-[#FFF7EC]"
                >
                  + {t.continueShopping}
                </Link>

              </div>

              {items.length === 0 ? (
                <div className="mt-7 rounded-[26px] border border-dashed border-[#0E1B2A]/15 bg-white px-6 py-14 text-center">

                  <p className="text-lg font-black">
                    {t.emptyTitle}
                  </p>

                  <Link
                    href={`/${locale}/products${
                      containerPlan
                        ? `?size=${encodeURIComponent(
                            containerPlan.size
                          )}`
                        : ""
                    }`}
                    className="mt-5 inline-flex rounded-xl bg-[#F28C28] px-5 py-3 text-sm font-black text-[#0E1B2A]"
                  >
                    {containerPlan
                      ? t.addMatchingProducts
                      : t.openCatalogue}
                  </Link>

                </div>
              ) : (
                <div className="mt-3 space-y-3">

                  {items.map(
                    (
                      item,
                      index
                    ) => (
                      <article
                        key={item.id}
                        className="group rounded-[18px] border border-black/5 bg-white p-3.5 shadow-[0_8px_28px_rgba(14,27,42,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(14,27,42,0.08)]"
                      >

                        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_132px] lg:items-start">

                          <div className="min-w-0">

                            <div className="flex items-start gap-3">

                              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0E1B2A] text-[10px] font-black text-white shadow-sm">
                                {index + 1}
                              </span>

                              <div className="min-w-0 flex-1">

                                <div className="flex flex-wrap items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <p className="text-sm font-black uppercase tracking-[0.04em] text-[#14757A]">
                                      {item.brand}
                                    </p>

                                    <h3
                                      dir="ltr"
                                      className="text-left text-[26px] leading-none font-black text-[#0E1B2A]"
                                    >
                                      {item.model}
                                    </h3>
                                  </div>

                                  <div
                                    dir="ltr"
                                    className="flex flex-wrap gap-1.5"
                                  >
                                    <span className="rounded-md bg-[#0E1B2A] px-2.5 py-1 text-[10px] font-black text-white">
                                      {item.size}
                                    </span>

                                    <span className="rounded-md bg-[#FFF0D8] px-2.5 py-1 text-[10px] font-black text-[#9A4C00]">
                                      PR {item.pr}
                                    </span>
                                  </div>
                                </div>

                                <div className="mt-3 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">

                                  <QuoteItemMetric
                                    label={t.loadIndex}
                                    value={item.loadIndex}
                                  />

                                  <QuoteItemMetric
                                    label={t.speed}
                                    value={item.speedRating}
                                  />

                                  <QuoteItemMetric
                                    label={t.rim}
                                    value={item.rim}
                                  />

                                  <QuoteItemMetric
                                    label={t.tread}
                                    value={
                                      item.treadDepthMm !==
                                      null
                                        ? `${item.treadDepthMm} mm`
                                        : null
                                    }
                                  />

                                </div>

                                <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                                  <p className="text-[9px] font-black uppercase tracking-[0.08em] text-[#95A0AC]">
                                    {t.reference}
                                  </p>

                                  <p
                                    dir="ltr"
                                    className="inline-flex max-w-full rounded-lg border border-[#0E1B2A]/8 bg-[#FBFBFC] px-3 py-1.5 text-left text-[12px] font-bold leading-5 text-[#5C6672] shadow-[0_1px_2px_rgba(14,27,42,0.04)]"
                                  >
                                    <span className="break-all">{item.productRef}</span>
                                  </p>
                                </div>

                              </div>

                            </div>

                          </div>

                          <div className="min-w-[132px] rounded-2xl border border-[#0E1B2A]/8 bg-[#F8F6F1] p-2.5">

                            <label className="block text-[11px] font-black text-[#6F7782]">

                              {t.quantity}

                              <div
                                dir="ltr"
                                className="mt-2 flex overflow-hidden rounded-xl border border-[#0E1B2A]/10 bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
                              >

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleQuantity(
                                      item.id,
                                      item.quantity -
                                        1
                                    )
                                  }
                                  className="w-10 text-lg font-black text-[#7A8592] transition hover:bg-[#F7F4EE] hover:text-[#0E1B2A]"
                                >
                                  −
                                </button>

                                <input
                                  type="number"
                                  min="1"
                                  value={item.quantity}
                                  onChange={(
                                    event
                                  ) =>
                                    handleQuantity(
                                      item.id,
                                      Number(
                                        event
                                          .target
                                          .value
                                      )
                                    )
                                  }
                                  className="w-12 border-x border-[#0E1B2A]/10 bg-white px-1.5 py-2 text-center text-xs font-black text-[#0E1B2A] outline-none"
                                />

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleQuantity(
                                      item.id,
                                      item.quantity +
                                        1
                                    )
                                  }
                                  className="w-10 text-lg font-black text-[#7A8592] transition hover:bg-[#F7F4EE] hover:text-[#0E1B2A]"
                                >
                                  +
                                </button>

                              </div>

                            </label>

                            <button
                              type="button"
                              onClick={() =>
                                handleRemove(
                                  item.id
                                )
                              }
                              className="mt-2.5 w-full rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-black text-red-700 transition hover:bg-red-100"
                            >
                              {t.remove}
                            </button>

                          </div>

                        </div>

                      </article>
                    )
                  )}

                </div>
              )}

            </div>

            <aside>

              <div className="sticky top-24 rounded-[20px] bg-[#0E1B2A] p-4 text-white shadow-[0_18px_52px_rgba(14,27,42,0.16)]">

                <p className="text-sm font-black text-[#F28C28]">
                  {t.summary}
                </p>

                <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">

                  <p className="text-xs text-white/40">
                    {t.rfqStatus}
                  </p>

                  <p className={`mt-2 text-sm font-black ${
                    hasMismatch
                      ? "text-red-300"
                      : containerPlan &&
                          quantityValidation?.type ===
                            "match"
                        ? "text-[#5FD4B8]"
                        : "text-white"
                  }`}>
                    {hasMismatch
                      ? t.mismatchStatus
                      : containerPlan &&
                          quantityValidation?.type ===
                            "match"
                        ? `✓ ${t.matchedStatus}`
                        : t.noPlanStatus}
                  </p>

                </div>

                <div className="mt-3.5 space-y-3">

                  <div className="flex items-center justify-between border-b border-white/10 pb-3">

                    <span className="text-white/50">
                      {t.differentItems}
                    </span>

                    <strong className="text-2xl">
                      {items.length}
                    </strong>

                  </div>

                  <div className="flex items-center justify-between border-b border-white/10 pb-3.5">

                    <span className="text-white/50">
                      {t.totalTires}
                    </span>

                    <strong className="text-2xl text-[#F28C28]">
                      {totalQuantity}
                    </strong>

                  </div>

                  {containerPlan && (
                    <div>

                      <p className="text-xs text-white/40">
                        {t.containerPlanning}
                      </p>

                      <div className="mt-3 flex items-center justify-between">

                        <span
                          dir="ltr"
                          className="text-white/50"
                        >
                          {containerPlan.containerType}
                        </span>

                        <strong className="text-xl">
                          {containerPlan.containers}
                        </strong>

                      </div>

                    </div>
                  )}

                  {quantityValidation && (
                    <div
                      className={`rounded-xl p-4 ${
                        quantityValidation.type ===
                        "match"
                          ? "bg-[#14757A]/20"
                          : hasMismatch
                            ? "bg-red-500/10"
                            : "bg-white/5"
                      }`}
                    >

                      <p className="text-xs text-white/45">
                        {t.difference}
                      </p>

                      <p
                        dir="ltr"
                        className={`mt-1 text-left text-xl font-black ${
                          quantityValidation.type ===
                          "match"
                            ? "text-[#5FD4B8]"
                            : hasMismatch
                              ? "text-red-300"
                              : "text-white/60"
                        }`}
                      >
                        {quantityValidation.difference ===
                        null
                          ? "—"
                          : `${quantityValidation.difference} ${t.pcs}`}
                      </p>

                    </div>
                  )}

                </div>

                <a
                  href="#buyer-information"
                  className="mt-4 flex w-full items-center justify-center rounded-xl bg-[#F28C28] px-5 py-3 text-center text-sm font-black text-[#0E1B2A] transition hover:-translate-y-0.5 hover:bg-[#FF9B35]"
                  style={{
                    color: "#0E1B2A",
                    WebkitTextFillColor: "#0E1B2A",
                  }}
                >
                  <span
                    style={{
                      color: "#0E1B2A",
                      WebkitTextFillColor: "#0E1B2A",
                    }}
                  >
                    {t.jumpToBuyer}
                  </span>
                </a>

                {items.length >
                  0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="mt-7 w-full rounded-xl border border-white/15 px-5 py-3 text-sm font-black text-white/70 transition hover:bg-white/10 hover:text-white"
                  >
                    {t.clear}
                  </button>
                )}

              </div>

            </aside>

          </div>

          <div
            id="buyer-information"
            className="scroll-mt-24 mt-3.5 overflow-hidden rounded-[24px] border border-black/5 bg-white shadow-[0_18px_58px_rgba(14,27,42,0.07)]"
          >

            <div className="border-b border-[#0E1B2A]/6 bg-gradient-to-l from-[#F7F4EE] via-white to-white px-5 py-5 md:px-7">

              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                <div>

                  <p className="text-[10px] font-black tracking-[0.14em] text-[#14757A]">
                    RAHVAR TIRE
                  </p>

                  <h2 className="mt-1.5 text-2xl font-black md:text-3xl">
                    {t.formTitle}
                  </h2>

                  <p className="mt-1.5 max-w-2xl text-xs leading-6 text-[#6F7782] md:text-sm">
                    {t.description}
                  </p>

                </div>

                <div className="flex flex-wrap gap-2">

                  <div className="rounded-xl border border-[#0E1B2A]/8 bg-white px-3.5 py-2.5 shadow-sm">
                    <p className="text-[9px] font-bold text-[#8A94A1]">
                      {t.differentItems}
                    </p>
                    <p
                      dir="ltr"
                      className="mt-0.5 text-left text-base font-black text-[#0E1B2A]"
                    >
                      {items.length}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#F28C28]/20 bg-[#FFF7ED] px-3.5 py-2.5 shadow-sm">
                    <p className="text-[9px] font-bold text-[#9A6B3D]">
                      {t.totalTires}
                    </p>
                    <p
                      dir="ltr"
                      className="mt-0.5 text-left text-base font-black text-[#F28C28]"
                    >
                      {totalQuantity}
                    </p>
                  </div>

                  {containerPlan && (
                    <div className="rounded-xl border border-[#14757A]/15 bg-[#EAF5F2] px-3.5 py-2.5 shadow-sm">
                      <p className="text-[9px] font-bold text-[#14757A]/70">
                        {t.containerPlanning}
                      </p>
                      <p
                        dir="ltr"
                        className="mt-0.5 text-left text-sm font-black text-[#14757A]"
                      >
                        {containerPlan.containers} × {containerPlan.containerType}
                      </p>
                    </div>
                  )}

                </div>

              </div>

            </div>

            <form
              onSubmit={handleSubmit}
              className="p-5 md:p-7"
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


              <div className="grid gap-4 md:grid-cols-2">

                <label className="block rounded-2xl border border-[#0E1B2A]/7 bg-[#FBFBFC] p-3.5">
                  <span className="flex items-center justify-between gap-2 text-xs font-black text-[#0E1B2A]">
                    {t.company}
                    <span className="text-[9px] font-medium text-[#98A1AC]">B2B</span>
                  </span>

                  <input
                    name="company"
                    autoComplete="organization"
                    className={inputClass}
                    placeholder={t.companyPlaceholder}
                  />
                </label>

                <label className="block rounded-2xl border border-[#0E1B2A]/7 bg-[#FBFBFC] p-3.5">
                  <span className="flex items-center gap-1.5 text-xs font-black text-[#0E1B2A]">
                    {t.name}
                    <span className="text-[#F28C28]">*</span>
                  </span>

                  <input
                    required
                    name="name"
                    autoComplete="name"
                    className={inputClass}
                    placeholder={t.namePlaceholder}
                  />
                </label>

                <label className="block rounded-2xl border border-[#0E1B2A]/7 bg-[#FBFBFC] p-3.5">
                  <span className="flex items-center gap-1.5 text-xs font-black text-[#0E1B2A]">
                    {t.email}
                    <span className="text-[#F28C28]">*</span>
                  </span>

                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    dir="ltr"
                    className={inputClass}
                    placeholder={t.emailPlaceholder}
                  />
                </label>

                <label className="block rounded-2xl border border-[#0E1B2A]/7 bg-[#FBFBFC] p-3.5">
                  <span className="text-xs font-black text-[#0E1B2A]">
                    {t.phone}
                  </span>

                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    dir="ltr"
                    className={inputClass}
                    placeholder={t.phonePlaceholder}
                  />
                </label>

                <label className="block rounded-2xl border border-[#0E1B2A]/7 bg-[#FBFBFC] p-3.5 md:col-span-2">
                  <span className="text-xs font-black text-[#0E1B2A]">
                    {t.destination}
                  </span>

                  <input
                    name="destination"
                    autoComplete="country-name"
                    className={inputClass}
                    placeholder={t.destinationPlaceholder}
                  />
                </label>

                <label className="block rounded-2xl border border-[#0E1B2A]/7 bg-[#FBFBFC] p-3.5 md:col-span-2">
                  <span className="text-xs font-black text-[#0E1B2A]">
                    {t.message}
                  </span>

                  <textarea
                    name="message"
                    rows={3}
                    className={`${inputClass} resize-none`}
                    placeholder={t.messagePlaceholder}
                  />
                </label>

              </div>

              <div className="mt-5 border-t border-[#0E1B2A]/7 pt-5">

                {hasMismatch &&
                  !allowMismatchSubmit && (
                    <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-bold text-red-700">
                      {t.reviewWarning}
                    </div>
                  )}

                {status ===
                  "error" && (
                  <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-bold text-red-700">
                    {t.error}
                  </div>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                  <p className="max-w-xl text-[11px] leading-5 text-[#7A8592]">
                    {t.description}
                  </p>

                  <button
                    type="submit"
                    disabled={
                      status ===
                        "sending" ||
                      (items.length ===
                        0 &&
                        !containerPlan) ||
                      (hasMismatch &&
                        !allowMismatchSubmit)
                    }
                    className="min-h-[50px] shrink-0 rounded-xl bg-[#F28C28] px-7 py-3 text-sm font-black text-[#0E1B2A] shadow-[0_12px_28px_rgba(242,140,40,0.2)] transition hover:-translate-y-0.5 hover:bg-[#FF9B35] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {status ===
                    "sending"
                      ? t.sending
                      : t.submit}
                  </button>

                </div>

              </div>

            </form>

          </div>

        </div>

      </section>
    </>
  );
}

function FlowStep({
  number,
  title,
  active,
}: {
  number: string;
  title: string;
  active: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 ${
        active
          ? "border-[#14757A]/20 bg-[#EAF5F2]"
          : "border-[#0E1B2A]/5 bg-[#F7F4EE]"
      }`}
    >
      <span
        dir="ltr"
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-black ${
          active
            ? "bg-[#14757A] text-white"
            : "bg-white text-[#6F7782]"
        }`}
      >
        {number}
      </span>

      <p
        className={`text-sm font-black ${
          active
            ? "text-[#0E1B2A]"
            : "text-[#6F7782]"
        }`}
      >
        {title}
      </p>
    </div>
  );
}

function QuoteItemMetric({
  label,
  value,
}: {
  label: string;
  value: string | number | null;
}) {
  return (
    <div className="rounded-xl border border-[#0E1B2A]/8 bg-[#F8F6F1] px-3 py-2.5">

      <p className="text-[10px] font-bold leading-4 text-[#8A94A1]">
        {label}
      </p>

      <p
        dir="ltr"
        className="mt-1.5 text-left text-[15px] font-black leading-5 text-[#0E1B2A]"
      >
        {value ?? "—"}
      </p>

    </div>
  );
}

function Spec({
  label,
  value,
}: {
  label: string;
  value:
    | string
    | null;
}) {
  return (
    <div>

      <p className="text-xs font-bold text-[#6F7782]">
        {label}
      </p>

      <p
        dir="ltr"
        className="mt-0.5 text-left text-[13px] font-black"
      >
        {value || "—"}
      </p>

    </div>
  );
}

function PlanCard({
  label,
  value,
  tone = "neutral",
}: {
  label: string;
  value: string;
  tone?: Tone;
}) {
  const classes = {
    neutral:
      "border-[#0E1B2A]/5 bg-[#F7F4EE] text-[#0E1B2A]",

    good:
      "border-emerald-200 bg-emerald-50 text-emerald-800",

    warning:
      "border-orange-200 bg-orange-50 text-orange-800",

    danger:
      "border-red-200 bg-red-50 text-red-800",
  };

  return (
    <div
      className={`rounded-2xl border p-5 ${classes[tone]}`}
    >

      <p className="text-xs leading-6 opacity-65">
        {label}
      </p>

      <p
        dir="ltr"
        className="mt-2 text-left text-xl font-black"
      >
        {value}
      </p>

    </div>
  );
}

function OptimizationCard({
  title,
  actionLabel,
  quantityLabel,
  targetQuantity,
  pcsLabel,
  containerCount,
  containerType,
  buttonLabel,
  recommended,
  recommendedLabel,
  tone,
  onApply,
}: {
  title: string;
  actionLabel: string;
  quantityLabel: string;
  targetQuantity: number;
  pcsLabel: string;
  containerCount: number;
  containerType: string;
  buttonLabel: string;
  recommended: boolean;
  recommendedLabel: string;
  tone: "add" | "reduce";
  onApply: () => void;
}) {
  const toneClasses =
    tone === "add"
      ? "border-emerald-200 bg-emerald-50"
      : "border-orange-200 bg-orange-50";

  const buttonClasses =
    tone === "add"
      ? "bg-emerald-700 hover:bg-emerald-800"
      : "bg-[#0E1B2A] hover:bg-[#17324B]";

  return (
    <div className={`relative rounded-2xl border p-5 ${toneClasses}`}>

      {recommended && (
        <span className="absolute -top-3 right-4 rounded-full bg-[#F28C28] px-3 py-1 text-[11px] font-black text-[#0E1B2A] shadow-sm">
          {recommendedLabel}
        </span>
      )}

      <p className="text-sm font-black text-[#0E1B2A]">
        {title}
      </p>

      <p className="mt-2 text-2xl font-black text-[#0E1B2A]">
        {actionLabel}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-white/80 p-3">
          <p className="text-xs text-[#6F7782]">
            {quantityLabel}
          </p>
          <p dir="ltr" className="mt-1 text-left font-black text-[#0E1B2A]">
            {targetQuantity} {pcsLabel}
          </p>
        </div>

        <div className="rounded-xl bg-white/80 p-3">
          <p className="text-xs text-[#6F7782]">
            100%
          </p>
          <p dir="ltr" className="mt-1 text-left font-black text-[#0E1B2A]">
            {containerCount} × {containerType}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onApply}
        className={`mt-4 w-full rounded-xl px-4 py-3 text-sm font-black text-white transition ${buttonClasses}`}
      >
        {buttonLabel}
      </button>

    </div>
  );
}

function ValidationCard({
  label,
  value,
  good = false,
  warning = false,
}: {
  label: string;
  value: string;
  good?: boolean;
  warning?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-black/5 bg-white p-4">

      <p className="text-xs text-[#6F7782]">
        {label}
      </p>

      <p
        dir="ltr"
        className={`mt-2 text-left text-xl font-black ${
          good
            ? "text-[#14757A]"
            : warning
              ? "text-red-700"
              : "text-[#0E1B2A]"
        }`}
      >
        {value}
      </p>

    </div>
  );
}