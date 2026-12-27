import { describe, expect, it } from "vitest";

import { createMoney, formatMoney, isMoney } from "./money";

describe("createMoney", () => {
  it("constructs immutable money from integer minor units and a supported ISO currency", () => {
    const money = createMoney(125_050, "ngn");
    expect(money).toEqual({ amountMinor: 125_050, currency: "NGN" });
    expect(Object.isFrozen(money)).toBe(true);
    expect(isMoney(money)).toBe(true);
  });

  it.each([1.5, Number.NaN, Number.POSITIVE_INFINITY, Number.MAX_SAFE_INTEGER + 1])(
    "rejects invalid minor-unit amount %s",
    (amountMinor) => expect(() => createMoney(amountMinor, "NGN")).toThrow(RangeError),
  );

  it.each(["NG", "naira", "12A", "ZZZ", "USD"])("rejects unsupported application currency %s", (currency) => {
    expect(() => createMoney(100, currency)).toThrow(TypeError);
  });
});

describe("isMoney", () => {
  it("rejects structurally invalid or unsupported values", () => {
    expect(isMoney({ amountMinor: 1.2, currency: "NGN" })).toBe(false);
    expect(isMoney({ amountMinor: 100, currency: "ngn" })).toBe(false);
    expect(isMoney({ amountMinor: 100, currency: "ZZZ" })).toBe(false);
    expect(isMoney(null)).toBe(false);
  });
});

describe("formatMoney", () => {
  it("formats NGN using its two fraction digits", () => {
    const formatted = formatMoney(createMoney(1_234_567, "NGN"));
    expect(formatted).toContain("₦");
    expect(formatted).toContain("12,345.67");
  });

  it("formats JPY minor units using zero fraction digits", () => {
    expect(formatMoney(createMoney(1_235, "JPY"), {}, "ja-JP")).toContain("1,235");
  });

  it("formats KWD minor units using three fraction digits", () => {
    expect(formatMoney(createMoney(1_234_567, "KWD"), {}, "en-US")).toContain("1,234.567");
  });

  it.each([
    ["NGN", "90,071,992,547,409.91"],
    ["KWD", "9,007,199,254,740.991"],
  ] as const)("preserves the final minor digit at MAX_SAFE_INTEGER for %s", (currency, exactAmount) => {
    expect(formatMoney(createMoney(Number.MAX_SAFE_INTEGER, currency), {}, "en-US")).toContain(exactAmount);
  });

  it("formats negative minor amounts without losing the sign or fraction", () => {
    const formatted = formatMoney(createMoney(-1, "KWD"), {}, "en-US");
    expect(formatted).toContain("0.001");
    expect(formatted).toContain("-");
  });

  it("forces exact currency digits and currency style over runtime option overrides", () => {
    const options = {
      style: "percent",
      currency: "USD",
      maximumFractionDigits: 0,
      maximumSignificantDigits: 2,
      notation: "compact",
      signDisplay: "never",
    } as Intl.NumberFormatOptions;
    const formatted = formatMoney(createMoney(500_001, "NGN"), options, "en-US");
    expect(formatted).toContain("NGN");
    expect(formatted).toContain("5,000.01");
    expect(formatted).not.toContain("%");
    expect(formatted).not.toContain("K");
  });

  it("does not allow runtime options to hide the sign or alter minor units", () => {
    const options = {
      maximumSignificantDigits: 1,
      notation: "compact",
      signDisplay: "never",
    } as Intl.NumberFormatOptions;
    const formatted = formatMoney(createMoney(-1, "NGN"), options, "en-US");
    expect(formatted).toContain("-");
    expect(formatted).toContain("0.01");
  });

  it("localizes fractional digits with the selected numbering system", () => {
    const formatted = formatMoney(
      createMoney(1, "NGN"),
      { numberingSystem: "arab", currencyDisplay: "code" },
      "ar-EG",
    );
    expect(formatted).toContain("٠٫٠١");
    expect(formatted).not.toContain("0.01");
  });
});
