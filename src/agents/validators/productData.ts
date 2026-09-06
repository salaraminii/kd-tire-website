export type ProductEvidenceState =
  | "confirmed"
  | "missing"
  | "conflict";

export type ProductFieldEvidence = {
  field: string;
  value?: string | number;
  source?: string;
  state: ProductEvidenceState;
};

export type ProductValidationResult = {
  publishable: boolean;
  blockingIssues: string[];
  warnings: string[];
};

const criticalFields = new Set([
  "size",
  "pattern",
  "variant",
  "axle",
  "loadIndex",
  "speedRating",
]);

export function validateProductEvidence(
  fields: ProductFieldEvidence[]
): ProductValidationResult {
  const blockingIssues: string[] = [];
  const warnings: string[] = [];

  for (const item of fields) {
    if (
      item.state === "conflict"
    ) {
      blockingIssues.push(
        `${item.field}: conflicting source evidence`
      );
      continue;
    }

    if (
      item.state === "missing" &&
      criticalFields.has(
        item.field
      )
    ) {
      blockingIssues.push(
        `${item.field}: required technical evidence is missing`
      );
      continue;
    }

    if (
      item.state === "missing"
    ) {
      warnings.push(
        `${item.field}: leave blank; do not infer or invent a value`
      );
    }
  }

  return {
    publishable:
      blockingIssues.length === 0,
    blockingIssues,
    warnings,
  };
}
