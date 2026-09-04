export type RfqBasketItem = {
  id: string;

  brand: string;
  model: string;

  size: string;
  pr: string;

  loadIndex: string | null;
  speedRating: string | null;
  rim: string | null;

  treadDepthMm: number | null;

  productRef: string;

  quantity: number;
};

const STORAGE_KEY =
  "kd-tire-rfq-basket";

export function getRfqBasket(): RfqBasketItem[] {
  if (
    typeof window ===
    "undefined"
  ) {
    return [];
  }

  try {
    const raw =
      window.localStorage.getItem(
        STORAGE_KEY
      );

    if (!raw) {
      return [];
    }

    const parsed =
      JSON.parse(raw);

    if (
      !Array.isArray(parsed)
    ) {
      return [];
    }

    return parsed;
  } catch {
    return [];
  }
}

export function saveRfqBasket(
  items: RfqBasketItem[]
) {
  if (
    typeof window ===
    "undefined"
  ) {
    return;
  }

  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(items)
  );

  window.dispatchEvent(
    new CustomEvent(
      "kd:rfq-basket-change",
      {
        detail: items,
      }
    )
  );
}

export function addRfqItem(
  item: RfqBasketItem
) {
  const current =
    getRfqBasket();

  const existingIndex =
    current.findIndex(
      (currentItem) =>
        currentItem.id ===
        item.id
    );

  if (
    existingIndex >= 0
  ) {
    const updated =
      [...current];

    updated[
      existingIndex
    ] = {
      ...updated[
        existingIndex
      ],

      quantity:
        updated[
          existingIndex
        ].quantity +
        item.quantity,
    };

    saveRfqBasket(
      updated
    );

    return updated;
  }

  const updated = [
    ...current,
    item,
  ];

  saveRfqBasket(
    updated
  );

  return updated;
}

export function removeRfqItem(
  id: string
) {
  const updated =
    getRfqBasket().filter(
      (item) =>
        item.id !== id
    );

  saveRfqBasket(
    updated
  );

  return updated;
}

export function updateRfqQuantity(
  id: string,
  quantity: number
) {
  const safeQuantity =
    Math.max(
      1,
      Math.floor(quantity)
    );

  const updated =
    getRfqBasket().map(
      (item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                safeQuantity,
            }
          : item
    );

  saveRfqBasket(
    updated
  );

  return updated;
}

export function clearRfqBasket() {
  saveRfqBasket([]);
}