import { describe, expect, it } from "vitest";

import { createMoney } from "../shared/money";
import { calculateCartTotals } from "./contracts";

describe("calculateCartTotals", () => {
  it("calculates authoritative item, delivery, and grand totals in minor units", () => {
    const totals = calculateCartTotals(
      [
        { quantity: 2, unitPrice: createMoney(125_000, "NGN") },
        { quantity: 1, unitPrice: createMoney(50_000, "NGN") },
      ],
      createMoney(4_500, "NGN"),
    );

    expect(totals).toEqual({
      items: createMoney(300_000, "NGN"),
      delivery: createMoney(4_500, "NGN"),
      grandTotal: createMoney(304_500, "NGN"),
    });
  });

  it("rejects an empty cart", () => {
    expect(() => calculateCartTotals([], createMoney(4_500, "NGN"))).toThrow(
      "cart must contain at least one line",
    );
  });

  it.each([
    { quantity: 0, unitPrice: createMoney(10_000, "NGN"), delivery: createMoney(0, "NGN") },
    { quantity: 1, unitPrice: createMoney(-1, "NGN"), delivery: createMoney(0, "NGN") },
    { quantity: 1, unitPrice: createMoney(10_000, "NGN"), delivery: createMoney(-1, "NGN") },
  ])("rejects invalid purchasable amounts %#", ({ quantity, unitPrice, delivery }) => {
    expect(() => calculateCartTotals([{ quantity, unitPrice }], delivery)).toThrow();
  });

  it("rejects mixed currencies and overflowing totals", () => {
    expect(() =>
      calculateCartTotals(
        [{ quantity: 1, unitPrice: createMoney(10_000, "NGN") }],
        createMoney(1, "JPY"),
      ),
    ).toThrow("cart and delivery currencies must match");

    expect(() =>
      calculateCartTotals(
        [{ quantity: 2, unitPrice: createMoney(Number.MAX_SAFE_INTEGER, "NGN") }],
        createMoney(0, "NGN"),
      ),
    ).toThrow("items total exceeds the supported monetary range");
  });
});
