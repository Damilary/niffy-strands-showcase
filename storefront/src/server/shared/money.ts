// ApplicationCurrency names the deliberately small set this application supports;
// it does not imply support for every ISO 4217 currency code.
export type ApplicationCurrency = "NGN" | "JPY" | "KWD";

export interface Money {
  readonly amountMinor: number;
  readonly currency: ApplicationCurrency;
}

const CURRENCY_METADATA = {
  NGN: { minorDigits: 2, scale: BigInt(100) },
  JPY: { minorDigits: 0, scale: BigInt(1) },
  KWD: { minorDigits: 3, scale: BigInt(1000) },
} as const satisfies Readonly<
  Record<ApplicationCurrency, { readonly minorDigits: number; readonly scale: bigint }>
>;

function isSupportedCurrency(currency: string): currency is ApplicationCurrency {
  return Object.prototype.hasOwnProperty.call(CURRENCY_METADATA, currency);
}

function toCurrency(currency: string): ApplicationCurrency {
  const normalized = currency.toUpperCase();
  if (!isSupportedCurrency(normalized)) {
    throw new TypeError("currency must be a supported application currency code (NGN, JPY, or KWD)");
  }
  return normalized;
}

export function createMoney(amountMinor: number, currency: string): Money {
  if (!Number.isSafeInteger(amountMinor)) {
    throw new RangeError("amountMinor must be a safe integer");
  }
  return Object.freeze({ amountMinor, currency: toCurrency(currency) });
}

export function isMoney(value: unknown): value is Money {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Partial<Money>;
  return (
    Number.isSafeInteger(candidate.amountMinor) &&
    typeof candidate.currency === "string" &&
    isSupportedCurrency(candidate.currency)
  );
}

export type MoneyFormatOptions = Pick<
  Intl.NumberFormatOptions,
  "localeMatcher" | "numberingSystem" | "useGrouping" | "currencyDisplay" | "currencySign"
>;

export function formatMoney(
  money: Money,
  options: MoneyFormatOptions = {},
  locale = "en-NG",
): string {
  if (!isMoney(money)) throw new TypeError("invalid Money value");

  const { minorDigits, scale } = CURRENCY_METADATA[money.currency];
  const amount = BigInt(money.amountMinor);
  const zero = BigInt(0);
  const negative = amount < zero;
  const absolute = negative ? -amount : amount;
  const whole = absolute / scale;
  const fraction = absolute % scale;
  const { localeMatcher, numberingSystem, useGrouping, currencyDisplay, currencySign } = options;

  const localizedFraction = new Intl.NumberFormat(locale, {
    localeMatcher,
    numberingSystem,
    useGrouping: false,
    minimumIntegerDigits: Math.max(minorDigits, 1),
    maximumFractionDigits: 0,
  }).format(fraction);

  // Copy only presentation-safe options. Never spread runtime input into Intl:
  // notation, significant digits, or signDisplay can round, abbreviate, or hide
  // the exact monetary value even when TypeScript excludes them.
  const formatter = new Intl.NumberFormat(locale, {
    localeMatcher,
    numberingSystem,
    useGrouping,
    currencyDisplay,
    currencySign,
    style: "currency",
    currency: money.currency,
    minimumFractionDigits: minorDigits,
    maximumFractionDigits: minorDigits,
  });
  const signedWhole = negative ? (whole === zero ? -0 : -Number(whole)) : Number(whole);
  return formatter
    .formatToParts(signedWhole)
    .map((part) => (part.type === "fraction" ? localizedFraction : part.value))
    .join("");
}
