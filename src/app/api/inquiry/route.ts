import {NextResponse} from "next/server";
import {Resend} from "resend";
import {
  MAX_RFQ_ITEMS,
  InquirySecurityError,
  assertAllowedBrowserOrigin,
  assertFiniteNumberRange,
  assertStringMax,
  checkInquiryRateLimit,
  parseBoundedJson,
} from "@/lib/inquirySecurity";

export const runtime = "nodejs";

type RfqItem = {
  id?: string;
  brand?: string;
  model?: string;
  size?: string;
  pr?: string;
  loadIndex?: string | null;
  speedRating?: string | null;
  rim?: string | null;
  treadDepthMm?: number | null;
  productRef?: string;
  quantity?: number;
};

type ContainerPlan = {
  containerType?: string;
  size?: string;
  quantity?: number;
  capacity?: number;
  containers?: number;
  fullContainers?: number;
  lastContainerQty?: number;
  freeCapacity?: number;
  utilization?: number;
};

type QuantityValidation = {
  rfqQuantity?: number;
  plannedQuantity?: number;
  difference?: number | null;
  mismatch?: boolean;
};

type LeadAttribution = {
  source?: string;
  medium?: string;
  campaign?: string;
  term?: string;
  content?: string;
  gclid?: string;
  referrer?: string;
  landingPage?: string;
  currentPage?: string;
};

type InquiryBody = {
  type?: string;
  website?: string;

  company?: string;
  name?: string;
  email?: string;
  phone?: string;
  destination?: string;

  brand?: string;
  model?: string;
  size?: string;
  pr?: string;
  loadIndex?: string;
  speedRating?: string;
  rim?: string;
  treadDepth?: string;
  productRef?: string;
  quantity?: string;

  message?: string;
  locale?: string;
  attribution?: LeadAttribution;

  items?: RfqItem[];
  containerPlan?: ContainerPlan | null;
  quantityValidation?: QuantityValidation | null;
};

function validateInquiryBody(body: InquiryBody) {
  const allowedTypes = new Set([
    "",
    "multi_product_rfq",
  ]);

  const type = typeof body.type === "string" ? body.type.trim() : "";

  if (!allowedTypes.has(type)) {
    throw new InquirySecurityError(
      400,
      "Unsupported inquiry type."
    );
  }

  const textFields: Array<[unknown, number, string]> = [
    [body.website, 120, "Website"],
    [body.company, 160, "Company"],
    [body.name, 120, "Name"],
    [body.email, 254, "Email"],
    [body.phone, 80, "Phone"],
    [body.destination, 160, "Destination"],
    [body.brand, 100, "Brand"],
    [body.model, 120, "Model"],
    [body.size, 80, "Size"],
    [body.pr, 40, "PR"],
    [body.loadIndex, 80, "Load Index"],
    [body.speedRating, 80, "Speed Rating"],
    [body.rim, 80, "Rim"],
    [body.treadDepth, 80, "Tread depth"],
    [body.productRef, 160, "Product reference"],
    [body.quantity, 80, "Quantity"],
    [body.message, 5000, "Message"],
    [body.locale, 10, "Locale"],
  ];

  for (const [value, max, label] of textFields) {
    assertStringMax(value, max, label);
  }

  if (
    body.locale &&
    !["fa", "en", "ar"].includes(body.locale)
  ) {
    throw new InquirySecurityError(
      400,
      "Unsupported locale."
    );
  }

  if (body.items !== undefined) {
    if (!Array.isArray(body.items)) {
      throw new InquirySecurityError(
        400,
        "RFQ items must be an array."
      );
    }

    if (body.items.length > MAX_RFQ_ITEMS) {
      throw new InquirySecurityError(
        400,
        `A maximum of ${MAX_RFQ_ITEMS} RFQ items is allowed.`
      );
    }

    body.items.forEach((item, index) => {
      assertStringMax(item.id, 160, `Item ${index + 1} ID`);
      assertStringMax(item.brand, 100, `Item ${index + 1} brand`);
      assertStringMax(item.model, 120, `Item ${index + 1} model`);
      assertStringMax(item.size, 80, `Item ${index + 1} size`);
      assertStringMax(item.pr, 40, `Item ${index + 1} PR`);
      assertStringMax(item.loadIndex, 80, `Item ${index + 1} load index`);
      assertStringMax(item.speedRating, 80, `Item ${index + 1} speed rating`);
      assertStringMax(item.rim, 80, `Item ${index + 1} rim`);
      assertStringMax(item.productRef, 160, `Item ${index + 1} product reference`);

      assertFiniteNumberRange(
        item.treadDepthMm,
        0,
        1000,
        `Item ${index + 1} tread depth`
      );

      assertFiniteNumberRange(
        item.quantity,
        1,
        1000000,
        `Item ${index + 1} quantity`
      );
    });
  }

  const plan = body.containerPlan;

  if (plan) {
    assertStringMax(plan.containerType, 80, "Container type");
    assertStringMax(plan.size, 80, "Container size");

    const numericPlanFields: Array<
      [unknown, number, number, string]
    > = [
      [plan.quantity, 0, 10000000, "Container quantity"],
      [plan.capacity, 0, 1000000, "Container capacity"],
      [plan.containers, 0, 100000, "Container count"],
      [plan.fullContainers, 0, 100000, "Full container count"],
      [plan.lastContainerQty, 0, 1000000, "Last container quantity"],
      [plan.freeCapacity, 0, 1000000, "Free capacity"],
      [plan.utilization, 0, 1000, "Utilization"],
    ];

    for (const [value, min, max, label] of numericPlanFields) {
      assertFiniteNumberRange(value, min, max, label);
    }
  }

  const attribution = body.attribution;

  if (attribution) {
    assertStringMax(attribution.source, 200, "UTM source");
    assertStringMax(attribution.medium, 200, "UTM medium");
    assertStringMax(attribution.campaign, 300, "UTM campaign");
    assertStringMax(attribution.term, 300, "UTM term");
    assertStringMax(attribution.content, 300, "UTM content");
    assertStringMax(attribution.gclid, 300, "Google click ID");
    assertStringMax(attribution.referrer, 2048, "Referrer");
    assertStringMax(attribution.landingPage, 2048, "Landing page");
    assertStringMax(attribution.currentPage, 2048, "Current page");
  }
}

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function safeAttribution(value: unknown) {
  const raw =
    value && typeof value === "object"
      ? (value as LeadAttribution)
      : {};

  return {
    source: escapeHtml(clean(raw.source)),
    medium: escapeHtml(clean(raw.medium)),
    campaign: escapeHtml(clean(raw.campaign)),
    term: escapeHtml(clean(raw.term)),
    content: escapeHtml(clean(raw.content)),
    gclid: escapeHtml(clean(raw.gclid)),
    referrer: escapeHtml(clean(raw.referrer)),
    landingPage: escapeHtml(clean(raw.landingPage)),
    currentPage: escapeHtml(clean(raw.currentPage)),
  };
}

function attributionHtml(
  attribution: ReturnType<typeof safeAttribution>
) {
  const hasAttribution = Object.values(attribution).some(Boolean);

  if (!hasAttribution) {
    return "";
  }

  const row = (label: string, value: string) =>
    value
      ? `<tr><td style="padding:6px 0;width:160px"><strong>${label}</strong></td><td style="padding:6px 0;word-break:break-word">${value}</td></tr>`
      : "";

  return `
    <hr style="border:0;border-top:1px solid #eee;margin:28px 0">
    <h2>Lead Attribution</h2>
    <table style="width:100%;border-collapse:collapse">
      ${row("UTM Source", attribution.source)}
      ${row("UTM Medium", attribution.medium)}
      ${row("UTM Campaign", attribution.campaign)}
      ${row("UTM Term", attribution.term)}
      ${row("UTM Content", attribution.content)}
      ${row("Google Click ID", attribution.gclid)}
      ${row("Referrer", attribution.referrer)}
      ${row("Landing Page", attribution.landingPage)}
      ${row("Submit Page", attribution.currentPage)}
    </table>`;
}

function safeNumber(value: unknown) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return null;
  }

  return value;
}

function formatNumber(value: number | null | undefined) {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return "-";
  }

  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 1,
  }).format(value);
}

function getUtilizationStatus(utilization: number | null) {
  if (utilization === null) {
    return {
      label: "Not available",
      color: "#6F7782",
      background: "#F7F4EE",
      border: "#E5E7EB",
    };
  }

  if (utilization >= 100) {
    return {
      label: "Optimal / Full",
      color: "#047857",
      background: "#ECFDF5",
      border: "#A7F3D0",
    };
  }

  if (utilization >= 70) {
    return {
      label: "Good utilization",
      color: "#B45309",
      background: "#FFF7ED",
      border: "#FED7AA",
    };
  }

  return {
    label: "Low utilization",
    color: "#B91C1C",
    background: "#FEF2F2",
    border: "#FECACA",
  };
}

function getOptimization(quantity: number | null, capacity: number | null) {
  if (
    quantity === null ||
    capacity === null ||
    quantity <= 0 ||
    capacity <= 0
  ) {
    return {
      status: "Unavailable",
      bestAction: "No optimization recommendation available.",
      addBy: null as number | null,
      reduceBy: null as number | null,
      upperTarget: null as number | null,
      lowerTarget: null as number | null,
    };
  }

  const remainder = quantity % capacity;

  if (remainder === 0) {
    return {
      status: "Optimal",
      bestAction: "The planned quantity exactly fills the selected container capacity.",
      addBy: 0,
      reduceBy: 0,
      upperTarget: quantity,
      lowerTarget: quantity,
    };
  }

  const lowerTarget = Math.floor(quantity / capacity) * capacity;
  const upperTarget = Math.ceil(quantity / capacity) * capacity;
  const addBy = upperTarget - quantity;
  const reduceBy = lowerTarget > 0 ? quantity - lowerTarget : null;

  if (reduceBy !== null && reduceBy < addBy) {
    return {
      status: "Optimization available",
      bestAction: `Reduce ${formatNumber(reduceBy)} tires to reach ${formatNumber(
        lowerTarget
      )} and fully fit ${formatNumber(lowerTarget / capacity)} container(s).`,
      addBy,
      reduceBy,
      upperTarget,
      lowerTarget,
    };
  }

  return {
    status: "Optimization available",
    bestAction: `Add ${formatNumber(addBy)} tires to reach ${formatNumber(
      upperTarget
    )} and fill ${formatNumber(upperTarget / capacity)} container(s).`,
    addBy,
    reduceBy,
    upperTarget,
    lowerTarget,
  };
}

function metricCard(
  label: string,
  value: string,
  accent = "#0E1B2A",
  background = "#F7F4EE"
) {
  return `
<td style="width:33.333%;padding:6px;vertical-align:top">
  <div style="background:${background};border-radius:12px;padding:16px;min-height:72px">
    <div style="font-size:12px;color:#6F7782;margin-bottom:7px">${label}</div>
    <div style="font-size:22px;font-weight:800;color:${accent}">${value}</div>
  </div>
</td>`;
}

export async function POST(request: Request) {
  try {
    assertAllowedBrowserOrigin(request);

    const rate = checkInquiryRateLimit(request);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many inquiry attempts. Please try again shortly.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rate.retryAfterSeconds),
            "Cache-Control": "no-store",
          },
        }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const inquiryEmail = process.env.INQUIRY_EMAIL;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "RAHVAR TIRE <onboarding@resend.dev>";

    if (!apiKey || !inquiryEmail) {
      return NextResponse.json(
        {
          success: false,
          message: "Email configuration is missing.",
        },
        {status: 500}
      );
    }

    const parsedBody = await parseBoundedJson(request);

    if (
      !parsedBody ||
      typeof parsedBody !== "object" ||
      Array.isArray(parsedBody)
    ) {
      throw new InquirySecurityError(
        400,
        "Inquiry payload must be a JSON object."
      );
    }

    const body = parsedBody as InquiryBody;

    validateInquiryBody(body);

    // Honeypot: bots often fill visually hidden fields.
    // Return a normal success response so they do not learn the filter.
    if (clean(body.website)) {
      return NextResponse.json(
        {success: true},
        {
          status: 200,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    const type = clean(body.type);
    const company = clean(body.company);
    const name = clean(body.name);
    const email = clean(body.email);
    const phone = clean(body.phone);
    const destination = clean(body.destination);
    const message = clean(body.message);
    const locale = clean(body.locale);
    const attribution = safeAttribution(body.attribution);

    if (!name || !email) {
      return NextResponse.json(
        {
          success: false,
          message: "Name and email are required.",
        },
        {status: 400}
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email address.",
        },
        {status: 400}
      );
    }

    const resend = new Resend(apiKey);

    /*
     * MULTI PRODUCT RFQ
     */
    if (type === "multi_product_rfq") {
      const items = Array.isArray(body.items) ? body.items : [];
      const rawPlan = body.containerPlan;

      const hasContainerPlan = Boolean(
        rawPlan &&
          clean(rawPlan.containerType) &&
          clean(rawPlan.size)
      );

      if (items.length === 0 && !hasContainerPlan) {
        return NextResponse.json(
          {
            success: false,
            message: "At least one RFQ item or container plan is required.",
          },
          {status: 400}
        );
      }

      const safeItems = items.map((item, index) => {
        const quantity = Math.max(
          1,
          Math.floor(safeNumber(item.quantity) || 1)
        );

        return {
          number: index + 1,
          brand: escapeHtml(clean(item.brand)),
          model: escapeHtml(clean(item.model)),
          size: escapeHtml(clean(item.size)),
          pr: escapeHtml(clean(item.pr)),
          loadIndex: escapeHtml(clean(item.loadIndex)),
          speedRating: escapeHtml(clean(item.speedRating)),
          rim: escapeHtml(clean(item.rim)),
          treadDepthMm: safeNumber(item.treadDepthMm),
          productRef: escapeHtml(clean(item.productRef)),
          quantity,
        };
      });

      const totalQuantity = safeItems.reduce(
        (total, item) => total + item.quantity,
        0
      );

      const safeCompany = escapeHtml(company);
      const safeName = escapeHtml(name);
      const safeEmail = escapeHtml(email);
      const safePhone = escapeHtml(phone);
      const safeDestination = escapeHtml(destination);
      const safeMessage = escapeHtml(message);
      const safeLocale = escapeHtml(locale);

      const safeContainerPlan =
        hasContainerPlan && rawPlan
          ? {
              containerType: escapeHtml(clean(rawPlan.containerType)),
              size: escapeHtml(clean(rawPlan.size)),
              quantity: safeNumber(rawPlan.quantity),
              capacity: safeNumber(rawPlan.capacity),
              containers: safeNumber(rawPlan.containers),
              fullContainers: safeNumber(rawPlan.fullContainers),
              lastContainerQty: safeNumber(rawPlan.lastContainerQty),
              freeCapacity: safeNumber(rawPlan.freeCapacity),
              utilization: safeNumber(rawPlan.utilization),
            }
          : null;

      const plannedQuantity = safeContainerPlan?.quantity ?? null;
      const calculatedDifference =
        safeContainerPlan && safeItems.length > 0 && plannedQuantity !== null
          ? totalQuantity - plannedQuantity
          : null;

      const quantityStatus =
        calculatedDifference === null
          ? {
              label: "Not compared",
              message:
                "RFQ quantity and Container Plan quantity were not compared because one side is empty.",
              color: "#B45309",
              background: "#FFF7ED",
              border: "#FED7AA",
            }
          : calculatedDifference === 0
            ? {
                label: "MATCHED",
                message:
                  "RFQ total exactly matches the Container Plan quantity.",
                color: "#047857",
                background: "#ECFDF5",
                border: "#A7F3D0",
              }
            : {
                label: "MISMATCH",
                message:
                  calculatedDifference > 0
                    ? `RFQ contains ${formatNumber(
                        Math.abs(calculatedDifference)
                      )} more tires than the Container Plan.`
                    : `RFQ contains ${formatNumber(
                        Math.abs(calculatedDifference)
                      )} fewer tires than the Container Plan.`,
                color: "#B91C1C",
                background: "#FEF2F2",
                border: "#FECACA",
              };

      const utilizationStatus = getUtilizationStatus(
        safeContainerPlan?.utilization ?? null
      );

      const optimization = getOptimization(
        safeContainerPlan?.quantity ?? null,
        safeContainerPlan?.capacity ?? null
      );

      const productRows = safeItems
        .map(
          (item) => `
<tr>
  <td style="padding:12px;border-bottom:1px solid #eee;text-align:center">${item.number}</td>
  <td style="padding:12px;border-bottom:1px solid #eee">
    <strong>${item.brand || "-"}</strong><br>
    ${item.model || "-"}
  </td>
  <td style="padding:12px;border-bottom:1px solid #eee">${item.size || "-"}</td>
  <td style="padding:12px;border-bottom:1px solid #eee">${item.pr || "-"}</td>
  <td style="padding:12px;border-bottom:1px solid #eee">${item.loadIndex || "-"}</td>
  <td style="padding:12px;border-bottom:1px solid #eee">${item.speedRating || "-"}</td>
  <td style="padding:12px;border-bottom:1px solid #eee">${item.rim || "-"}</td>
  <td style="padding:12px;border-bottom:1px solid #eee">${
    item.treadDepthMm !== null ? `${item.treadDepthMm} mm` : "-"
  }</td>
  <td style="padding:12px;border-bottom:1px solid #eee">${item.productRef || "-"}</td>
  <td style="padding:12px;border-bottom:1px solid #eee;font-size:18px;font-weight:bold">${item.quantity}</td>
</tr>`
        )
        .join("");


      const productCards = safeItems
        .map(
          (item) => `
<div class="product-card" style="display:none;border:1px solid #E6E9ED;border-radius:14px;padding:16px;margin-bottom:12px;background:#FFFFFF">
  <table style="width:100%;border-collapse:collapse">
    <tr>
      <td style="vertical-align:top">
        <div style="font-size:12px;color:#14757A;font-weight:800">
          ${item.brand || "-"}
        </div>
        <div style="margin-top:3px;font-size:17px;font-weight:900;color:#0E1B2A">
          ${item.model || "-"}
        </div>
        <div style="margin-top:5px;font-size:13px;color:#6F7782">
          ${item.size || "-"} ${item.pr ? `• ${item.pr} PR` : ""}
        </div>
      </td>

      <td style="width:72px;text-align:right;vertical-align:top">
        <div style="font-size:11px;color:#6F7782">Qty</div>
        <div style="margin-top:3px;font-size:22px;font-weight:900;color:#F28C28">
          ${item.quantity}
        </div>
      </td>
    </tr>
  </table>

  <table style="width:100%;border-collapse:collapse;margin-top:14px;font-size:12px">
    <tr>
      <td style="padding:7px 0;color:#6F7782;width:42%">Load Index</td>
      <td style="padding:7px 0;font-weight:700">${item.loadIndex || "-"}</td>
    </tr>
    <tr>
      <td style="padding:7px 0;color:#6F7782">Speed</td>
      <td style="padding:7px 0;font-weight:700">${item.speedRating || "-"}</td>
    </tr>
    <tr>
      <td style="padding:7px 0;color:#6F7782">Rim</td>
      <td style="padding:7px 0;font-weight:700">${item.rim || "-"}</td>
    </tr>
    <tr>
      <td style="padding:7px 0;color:#6F7782">Tread</td>
      <td style="padding:7px 0;font-weight:700">${
        item.treadDepthMm !== null ? `${item.treadDepthMm} mm` : "-"
      }</td>
    </tr>
    <tr>
      <td style="padding:7px 0;color:#6F7782">Reference</td>
      <td style="padding:7px 0;font-weight:700;word-break:break-word">${item.productRef || "-"}</td>
    </tr>
  </table>
</div>`
        )
        .join("");

      const productsSection =
        safeItems.length > 0
          ? `
<h2 style="margin:18px 0 14px;font-size:22px">Requested Tire Variants</h2>

<table style="width:100%;border-collapse:separate;border-spacing:0 12px">
  <tbody>
    ${safeItems
      .map(
        (item) => `
    <tr>
      <td style="border:1px solid #E6E9ED;border-radius:14px;background:#FFFFFF;padding:16px">
        <table style="width:100%;border-collapse:collapse">
          <tr>
            <td style="vertical-align:top">
              <div style="font-size:12px;color:#14757A;font-weight:800">
                ${item.brand || "-"}
              </div>

              <div style="margin-top:3px;font-size:17px;font-weight:900;color:#0E1B2A">
                ${item.model || "-"}
              </div>

              <div style="margin-top:5px;font-size:13px;color:#6F7782">
                ${item.size || "-"} ${item.pr ? `• ${item.pr} PR` : ""}
              </div>
            </td>

            <td style="width:86px;text-align:right;vertical-align:top">
              <div style="font-size:11px;color:#6F7782">Qty</div>
              <div style="margin-top:3px;font-size:24px;font-weight:900;color:#F28C28">
                ${item.quantity}
              </div>
            </td>
          </tr>
        </table>

        <table style="width:100%;border-collapse:collapse;margin-top:14px;font-size:12px">
          <tr>
            <td style="padding:7px 0;color:#6F7782;width:38%">Load Index</td>
            <td style="padding:7px 0;font-weight:700">${item.loadIndex || "-"}</td>
          </tr>

          <tr>
            <td style="padding:7px 0;color:#6F7782">Speed</td>
            <td style="padding:7px 0;font-weight:700">${item.speedRating || "-"}</td>
          </tr>

          <tr>
            <td style="padding:7px 0;color:#6F7782">Rim</td>
            <td style="padding:7px 0;font-weight:700">${item.rim || "-"}</td>
          </tr>

          <tr>
            <td style="padding:7px 0;color:#6F7782">Tread</td>
            <td style="padding:7px 0;font-weight:700">${
              item.treadDepthMm !== null ? `${item.treadDepthMm} mm` : "-"
            }</td>
          </tr>

          <tr>
            <td style="padding:7px 0;color:#6F7782">Reference</td>
            <td style="padding:7px 0;font-weight:700;word-break:break-word">
              ${item.productRef || "-"}
            </td>
          </tr>
        </table>
      </td>
    </tr>`
      )
      .join("")}
  </tbody>
</table>`
          : `
<div style="background:#FFF7EC;border:1px solid #FED7AA;padding:16px 18px;border-radius:12px;margin-top:14px">
  <strong style="font-size:14px">No specific tire variant was selected.</strong><br>
  <span style="color:#6F7782;font-size:13px;line-height:1.6">
    This inquiry contains a Container Plan only. Add tire variants to compare the RFQ quantity with the plan.
  </span>
</div>`;

      const quantityComparisonSection = safeContainerPlan
        ? safeItems.length === 0
          ? `
<hr style="border:0;border-top:1px solid #eee;margin:30px 0">

<h2 style="margin-bottom:14px">RFQ vs Container Plan</h2>

<div style="border:1px solid #FED7AA;background:#FFF7ED;border-radius:14px;padding:15px 17px">
  <div style="font-size:12px;font-weight:800;color:#B45309;letter-spacing:.04em">
    CONTAINER PLAN ONLY
  </div>
  <div style="margin-top:6px;font-size:13px;line-height:1.6;color:#6F7782">
    No tire variants are currently in the RFQ, so there is no quantity difference to compare yet.
  </div>
</div>`
          : `
<hr style="border:0;border-top:1px solid #eee;margin:30px 0">

<h2 style="margin-bottom:14px">RFQ vs Container Plan</h2>

<div style="border:1px solid ${quantityStatus.border};background:${quantityStatus.background};border-radius:14px;padding:18px">
  <div style="font-size:12px;font-weight:800;color:${quantityStatus.color};letter-spacing:.06em">
    ${quantityStatus.label}
  </div>

  <div style="margin-top:8px;font-size:15px;line-height:1.6;color:#0E1B2A">
    ${quantityStatus.message}
  </div>

  <table style="width:100%;margin-top:14px;border-collapse:collapse">
    <tr>
      ${metricCard(
        "RFQ Total",
        safeItems.length > 0 ? `${formatNumber(totalQuantity)} tires` : "—",
        "#0E1B2A",
        "#FFFFFF"
      )}
      ${metricCard(
        "Container Plan",
        plannedQuantity !== null
          ? `${formatNumber(plannedQuantity)} tires`
          : "—",
        "#14757A",
        "#FFFFFF"
      )}
      ${metricCard(
        "Difference",
        calculatedDifference !== null
          ? `${formatNumber(Math.abs(calculatedDifference))} tires`
          : "—",
        calculatedDifference === 0 ? "#047857" : "#B91C1C",
        "#FFFFFF"
      )}
    </tr>
  </table>
</div>`
        : "";

      const containerPlanningSection = safeContainerPlan
        ? `
<hr style="border:0;border-top:1px solid #eee;margin:30px 0">

<h2 style="margin-bottom:6px">Container Planning</h2>

<p style="color:#6F7782;margin-top:0;line-height:1.6">
  Calculation values supplied by the RAHVAR TIRE Container Calculator.
  Loading capacity was entered by the customer and should be verified before quotation.
</p>

<table style="width:100%;border-collapse:collapse;margin-top:18px">
  <tr>
    ${metricCard("Container Type", safeContainerPlan.containerType || "-", "#0E1B2A")}
    ${metricCard("Tire Size", safeContainerPlan.size || "-", "#0E1B2A")}
    ${metricCard(
      "Planned Quantity",
      safeContainerPlan.quantity !== null
        ? `${formatNumber(safeContainerPlan.quantity)} tires`
        : "-",
      "#F28C28"
    )}
  </tr>
  <tr>
    ${metricCard(
      "Capacity / Container",
      safeContainerPlan.capacity !== null
        ? `${formatNumber(safeContainerPlan.capacity)} tires`
        : "-",
      "#0E1B2A"
    )}
    ${metricCard(
      "Containers Required",
      formatNumber(safeContainerPlan.containers),
      "#F28C28"
    )}
    ${metricCard(
      "Full Containers",
      formatNumber(safeContainerPlan.fullContainers),
      "#047857"
    )}
  </tr>
  <tr>
    ${metricCard(
      "Tires in Last Container",
      safeContainerPlan.lastContainerQty !== null
        ? `${formatNumber(safeContainerPlan.lastContainerQty)} tires`
        : "-",
      utilizationStatus.color,
      utilizationStatus.background
    )}
    ${metricCard(
      "Free Capacity",
      safeContainerPlan.freeCapacity !== null
        ? `${formatNumber(safeContainerPlan.freeCapacity)} tires`
        : "-",
      safeContainerPlan.freeCapacity === 0 ? "#047857" : "#B91C1C",
      safeContainerPlan.freeCapacity === 0 ? "#ECFDF5" : "#FEF2F2"
    )}
    ${metricCard(
      "Last Container Utilization",
      safeContainerPlan.utilization !== null
        ? `${formatNumber(safeContainerPlan.utilization)}%`
        : "-",
      utilizationStatus.color,
      utilizationStatus.background
    )}
  </tr>
</table>

<div style="margin-top:18px;border:1px solid ${utilizationStatus.border};background:${utilizationStatus.background};border-radius:14px;padding:18px">
  <div style="display:flex;justify-content:space-between;gap:15px;align-items:center">
    <div>
      <div style="font-size:12px;color:#6F7782">Container status</div>
      <div style="margin-top:5px;font-size:18px;font-weight:800;color:${utilizationStatus.color}">
        ${utilizationStatus.label}
      </div>
    </div>

    <div style="font-size:26px;font-weight:900;color:${utilizationStatus.color}">
      ${
        safeContainerPlan.utilization !== null
          ? `${formatNumber(safeContainerPlan.utilization)}%`
          : "-"
      }
    </div>
  </div>
</div>`
        : "";

      const optimizationSection = safeContainerPlan
        ? `
<hr style="border:0;border-top:1px solid #eee;margin:30px 0">

<h2 style="margin-bottom:14px">Container Optimization</h2>

<div style="border:1px solid ${
            optimization.status === "Optimal" ? "#A7F3D0" : "#FED7AA"
          };background:${
            optimization.status === "Optimal" ? "#ECFDF5" : "#FFF7ED"
          };border-radius:14px;padding:18px">

  <div style="font-size:12px;font-weight:800;color:${
    optimization.status === "Optimal" ? "#047857" : "#B45309"
  }">
    ${optimization.status}
  </div>

  <div style="margin-top:8px;font-size:16px;font-weight:700;color:#0E1B2A;line-height:1.6">
    ${optimization.bestAction}
  </div>

  ${
    optimization.status !== "Optimal" &&
    (optimization.addBy !== null || optimization.reduceBy !== null)
      ? `
  <table style="width:100%;margin-top:14px;border-collapse:collapse">
    <tr>
      ${metricCard(
        "Add to next full load",
        optimization.addBy !== null
          ? `${formatNumber(optimization.addBy)} tires`
          : "—",
        "#B45309",
        "#FFFFFF"
      )}
      ${metricCard(
        "Reduce to previous full load",
        optimization.reduceBy !== null
          ? `${formatNumber(optimization.reduceBy)} tires`
          : "—",
        "#B45309",
        "#FFFFFF"
      )}
      ${metricCard(
        "Current planned quantity",
        safeContainerPlan.quantity !== null
          ? `${formatNumber(safeContainerPlan.quantity)} tires`
          : "—",
        "#0E1B2A",
        "#FFFFFF"
      )}
    </tr>
  </table>`
      : ""
  }
</div>`
        : "";

      const subjectDetails = [
        safeItems.length > 0 ? `${safeItems.length} Variants` : null,
        totalQuantity > 0 ? `${totalQuantity} Tires` : null,
        safeContainerPlan?.containers !== null &&
        safeContainerPlan?.containers !== undefined
          ? `${safeContainerPlan.containers} × ${safeContainerPlan.containerType}`
          : null,
        calculatedDifference === 0
          ? "Matched"
          : calculatedDifference !== null
            ? "Mismatch"
            : null,
      ]
        .filter(Boolean)
        .join(" / ");

      const {data, error} = await resend.emails.send({
        from: fromEmail,
        to: [inquiryEmail],
        replyTo: email,
        subject: `RAHVAR TIRE Wholesale RFQ${
          subjectDetails ? ` - ${subjectDetails}` : ""
        }`,
        html: `
<style>
  @media only screen and (max-width: 680px) {
    .email-shell {
      padding: 12px !important;
    }

    .email-header,
    .email-body,
    .email-footer {
      padding-left: 18px !important;
      padding-right: 18px !important;
    }

    .metric-grid td {
      display: block !important;
      width: auto !important;
      padding: 5px 0 !important;
    }

    .buyer-label {
      width: 120px !important;
    }

    h2 {
      font-size: 21px !important;
    }
  }
</style>

<div class="email-shell" style="margin:0;background:#EEF1F4;padding:32px 18px;font-family:Arial,Helvetica,sans-serif;color:#0E1B2A">

  <div style="max-width:1080px;margin:0 auto">

    <div class="email-header" style="background:#0E1B2A;border-radius:22px 22px 0 0;padding:30px 34px;color:white">

      <table style="width:100%;border-collapse:collapse">
        <tr>
          <td>
            <div style="font-size:30px;font-weight:900;letter-spacing:-0.5px">
              RAHVAR <span style="color:#F28C28">TIRE</span>
            </div>

            <div style="margin-top:7px;color:#FFFFFFA6;font-size:14px">
              New Wholesale RFQ
            </div>
          </td>

          <td style="text-align:right;vertical-align:middle">
            <div style="display:inline-block;background:#F28C28;color:#0E1B2A;padding:10px 14px;border-radius:12px;font-size:12px;font-weight:800">
              B2B REQUEST
            </div>
          </td>
        </tr>
      </table>

    </div>

    <div class="email-body" style="background:white;padding:32px 34px">

      <div style="margin-bottom:28px">
        <div style="font-size:13px;font-weight:800;color:#14757A;text-transform:uppercase;letter-spacing:.08em">
          Buyer
        </div>

        <h2 style="margin:6px 0 18px;font-size:24px">
          Buyer Information
        </h2>

        <table style="width:100%;border-collapse:separate;border-spacing:0 10px">
          <tr>
            <td class="buyer-label" style="width:190px;color:#6F7782;font-size:13px">Company</td>
            <td style="font-weight:700">${safeCompany || "-"}</td>
          </tr>

          <tr>
            <td style="color:#6F7782;font-size:13px">Name</td>
            <td style="font-weight:700">${safeName}</td>
          </tr>

          <tr>
            <td style="color:#6F7782;font-size:13px">Email</td>
            <td style="font-weight:700">${safeEmail}</td>
          </tr>

          <tr>
            <td style="color:#6F7782;font-size:13px">Phone / WhatsApp</td>
            <td style="font-weight:700">${safePhone || "-"}</td>
          </tr>

          <tr>
            <td style="color:#6F7782;font-size:13px">Destination</td>
            <td style="font-weight:700">${safeDestination || "-"}</td>
          </tr>

          <tr>
            <td style="color:#6F7782;font-size:13px">Language</td>
            <td style="font-weight:700">${safeLocale || "-"}</td>
          </tr>
        </table>
      </div>

      <div style="height:1px;background:#E9EDF1;margin:8px 0 28px"></div>

      <div>
        <div style="font-size:13px;font-weight:800;color:#14757A;text-transform:uppercase;letter-spacing:.08em">
          Summary
        </div>

        <h2 style="margin:6px 0 16px;font-size:24px">
          RFQ Summary
        </h2>

        <table class="metric-grid" style="width:100%;border-collapse:separate;border-spacing:10px 0;margin-left:-10px;margin-right:-10px">
          <tr>
            ${metricCard(
              "Different Variants",
              formatNumber(safeItems.length),
              "#0E1B2A",
              "#F7F4EE"
            )}
            ${metricCard(
              "Total Tire Quantity",
              formatNumber(totalQuantity),
              "#F28C28",
              "#FFF7EC"
            )}
            ${
              safeContainerPlan
                ? metricCard(
                    "Planned Containers",
                    formatNumber(safeContainerPlan.containers),
                    "#14757A",
                    "#EEF8F8"
                  )
                : metricCard(
                    "Container Plan",
                    "Not provided",
                    "#6F7782",
                    "#F7F4EE"
                  )
            }
          </tr>
        </table>
      </div>

      ${quantityComparisonSection}

      <div style="height:1px;background:#E9EDF1;margin:30px 0"></div>

      <div>
        <div style="font-size:13px;font-weight:800;color:#14757A;text-transform:uppercase;letter-spacing:.08em">
          Products
        </div>

        ${productsSection}
      </div>

      ${containerPlanningSection}

      ${optimizationSection}

      <div style="height:1px;background:#E9EDF1;margin:30px 0"></div>

      <div>
        <div style="font-size:13px;font-weight:800;color:#14757A;text-transform:uppercase;letter-spacing:.08em">
          Message
        </div>

        <h2 style="margin:6px 0 14px;font-size:24px">
          Additional Message
        </h2>

        <div style="background:#F7F4EE;border:1px solid #ECEFF2;padding:20px 22px;border-radius:14px;white-space:pre-wrap;line-height:1.7;font-size:14px">
          ${safeMessage || "No additional message."}
        </div>
      </div>

      ${attributionHtml(attribution)}

    </div>

    <div class="email-footer" style="background:#0E1B2A;border-radius:0 0 22px 22px;padding:20px 34px;color:#FFFFFF80;font-size:12px;text-align:center">
      RAHVAR TIRE B2B Wholesale Inquiry System
    </div>

  </div>

</div>`,
      });

      if (error) {
        console.error("Resend RFQ error:", error);

        return NextResponse.json(
          {
            success: false,
            message: error.message,
          },
          {status: 500}
        );
      }

      return NextResponse.json({
        success: true,
        id: data?.id,
      });
    }

    /*
     * SINGLE PRODUCT INQUIRY
     */
    const brand = clean(body.brand);
    const model = clean(body.model);
    const size = clean(body.size);
    const pr = clean(body.pr);
    const loadIndex = clean(body.loadIndex);
    const speedRating = clean(body.speedRating);
    const rim = clean(body.rim);
    const treadDepth = clean(body.treadDepth);
    const productRef = clean(body.productRef);
    const quantity = clean(body.quantity);

    const safe = {
      company: escapeHtml(company),
      name: escapeHtml(name),
      email: escapeHtml(email),
      phone: escapeHtml(phone),
      brand: escapeHtml(brand),
      model: escapeHtml(model),
      size: escapeHtml(size),
      pr: escapeHtml(pr),
      loadIndex: escapeHtml(loadIndex),
      speedRating: escapeHtml(speedRating),
      rim: escapeHtml(rim),
      treadDepth: escapeHtml(treadDepth),
      productRef: escapeHtml(productRef),
      quantity: escapeHtml(quantity),
      message: escapeHtml(message),
      locale: escapeHtml(locale),
    };

    const productTitle = [brand, model, size, pr].filter(Boolean).join(" ");

    const {data, error} = await resend.emails.send({
      from: fromEmail,
      to: [inquiryEmail],
      replyTo: email,
      subject: `RAHVAR TIRE Inquiry - ${productTitle || "General Inquiry"}`,
      html: `
<div style="background:#F7F4EE;padding:30px;font-family:Arial,sans-serif;color:#0E1B2A">
  <div style="max-width:760px;margin:auto">

    <div style="background:#0E1B2A;padding:28px;border-radius:18px 18px 0 0;color:white">
      <h1 style="margin:0">
        RAHVAR <span style="color:#F28C28">TIRE</span>
      </h1>

      <p style="margin:8px 0 0;color:#ffffff99">
        New Wholesale Inquiry
      </p>
    </div>

    <div style="background:white;padding:30px;border-radius:0 0 18px 18px">

      <h2>Customer</h2>

      <table style="width:100%;border-collapse:collapse">
        <tr>
          <td style="padding:8px 0;width:180px"><strong>Company</strong></td>
          <td>${safe.company || "-"}</td>
        </tr>

        <tr>
          <td style="padding:8px 0"><strong>Name</strong></td>
          <td>${safe.name}</td>
        </tr>

        <tr>
          <td style="padding:8px 0"><strong>Email</strong></td>
          <td>${safe.email}</td>
        </tr>

        <tr>
          <td style="padding:8px 0"><strong>Phone / WhatsApp</strong></td>
          <td>${safe.phone || "-"}</td>
        </tr>

        <tr>
          <td style="padding:8px 0"><strong>Language</strong></td>
          <td>${safe.locale || "-"}</td>
        </tr>
      </table>

      <hr style="border:0;border-top:1px solid #eee;margin:28px 0">

      <h2>Product / Variant</h2>

      <table style="width:100%;border-collapse:collapse">
        <tr>
          <td style="padding:7px 0;width:180px"><strong>Brand</strong></td>
          <td>${safe.brand || "-"}</td>
        </tr>

        <tr>
          <td style="padding:7px 0"><strong>Model</strong></td>
          <td>${safe.model || "-"}</td>
        </tr>

        <tr>
          <td style="padding:7px 0"><strong>Size</strong></td>
          <td>${safe.size || "-"}</td>
        </tr>

        <tr>
          <td style="padding:7px 0"><strong>PR</strong></td>
          <td>${safe.pr || "-"}</td>
        </tr>

        <tr>
          <td style="padding:7px 0"><strong>Load Index</strong></td>
          <td>${safe.loadIndex || "-"}</td>
        </tr>

        <tr>
          <td style="padding:7px 0"><strong>Speed Rating</strong></td>
          <td>${safe.speedRating || "-"}</td>
        </tr>

        <tr>
          <td style="padding:7px 0"><strong>Rim</strong></td>
          <td>${safe.rim || "-"}</td>
        </tr>

        <tr>
          <td style="padding:7px 0"><strong>Tread Depth</strong></td>
          <td>${safe.treadDepth ? `${safe.treadDepth} mm` : "-"}</td>
        </tr>

        <tr>
          <td style="padding:7px 0"><strong>Variant Reference</strong></td>
          <td>${safe.productRef || "-"}</td>
        </tr>
      </table>

      <hr style="border:0;border-top:1px solid #eee;margin:28px 0">

      <h2>Order</h2>

      <p>
        <strong>Quantity:</strong>
        ${safe.quantity || "-"}
      </p>

      <h3>Message</h3>

      <div style="background:#F7F4EE;padding:18px;border-radius:12px;white-space:pre-wrap">
        ${safe.message || "No additional message."}
      </div>

      ${attributionHtml(attribution)}

    </div>

  </div>
</div>`,
    });

    if (error) {
      console.error("Resend error:", error);

      return NextResponse.json(
        {
          success: false,
          message: error.message,
        },
        {status: 500}
      );
    }

    return NextResponse.json({
      success: true,
      id: data?.id,
    });
  } catch (error) {
    if (error instanceof InquirySecurityError) {
      return NextResponse.json(
        {
          success: false,
          message: error.message,
        },
        {
          status: error.status,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    console.error("Inquiry API error", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to process the inquiry right now.",
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
