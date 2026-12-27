import { createMoney, type Money } from "../shared/money";

export interface PricedCartLine {
  readonly quantity: number;
  readonly unitPrice: Money;
}

export interface CartTotals {
  readonly items: Money;
  readonly delivery: Money;
  readonly grandTotal: Money;
}

function toSafeMinorAmount(value: bigint, field: string): number {
  const amount = Number(value);
  if (!Number.isSafeInteger(amount)) {
    throw new RangeError(`${field} exceeds the supported monetary range`);
  }
  return amount;
}

export function calculateCartTotals(
  lines: readonly PricedCartLine[],
  delivery: Money,
): CartTotals {
  if (lines.length === 0) {
    throw new RangeError("cart must contain at least one line");
  }
  if (delivery.amountMinor < 0) {
    throw new RangeError("delivery amount must not be negative");
  }

  let itemsMinor = BigInt(0);

  for (const line of lines) {
    if (!Number.isSafeInteger(line.quantity) || line.quantity <= 0) {
      throw new RangeError("line quantity must be a positive safe integer");
    }
    if (line.unitPrice.currency !== delivery.currency) {
      throw new TypeError("cart and delivery currencies must match");
    }
    if (line.unitPrice.amountMinor < 0) {
      throw new RangeError("line price must not be negative");
    }
    itemsMinor += BigInt(line.unitPrice.amountMinor) * BigInt(line.quantity);
  }

  const itemsAmountMinor = toSafeMinorAmount(itemsMinor, "items total");
  const grandTotalMinor = toSafeMinorAmount(
    itemsMinor + BigInt(delivery.amountMinor),
    "grand total",
  );

  return Object.freeze({
    items: createMoney(itemsAmountMinor, delivery.currency),
    delivery: createMoney(delivery.amountMinor, delivery.currency),
    grandTotal: createMoney(grandTotalMinor, delivery.currency),
  });
}
