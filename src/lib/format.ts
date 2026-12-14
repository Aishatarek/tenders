import { INTL_LOCALE, type Locale } from "@/i18n/config";
import { parseIsoDate } from "@/lib/dates";

/** Shown wherever a value is missing or cannot be formatted. */
export const EMPTY_VALUE = "—";

const numberFormats = new Map<Locale, Intl.NumberFormat>();
const currencyFormats = new Map<string, Intl.NumberFormat>();
const dateFormats = new Map<Locale, Intl.DateTimeFormat>();

function cached<K, V>(cache: Map<K, V>, key: K, create: () => V): V {
  let value = cache.get(key);
  if (value === undefined) {
    value = create();
    cache.set(key, value);
  }
  return value;
}

export function formatNumber(value: number | null | undefined, locale: Locale): string {
  if (typeof value !== "number" || !Number.isFinite(value)) return EMPTY_VALUE;
  return cached(numberFormats, locale, () => new Intl.NumberFormat(INTL_LOCALE[locale])).format(value);
}

export function formatPercent(ratio: number, locale: Locale): string {
  if (!Number.isFinite(ratio)) return EMPTY_VALUE;
  return new Intl.NumberFormat(INTL_LOCALE[locale], {
    style: "percent",
    maximumFractionDigits: 0,
  }).format(ratio);
}

export function formatCurrency(
  value: number | null | undefined,
  currency: string | null | undefined,
  locale: Locale,
): string {
  if (typeof value !== "number" || !Number.isFinite(value)) return EMPTY_VALUE;
  if (!currency) return formatNumber(value, locale);

  try {
    const format = cached(
      currencyFormats,
      `${locale}:${currency}`,
      () =>
        new Intl.NumberFormat(INTL_LOCALE[locale], {
          style: "currency",
          currency,
          maximumFractionDigits: 0,
        }),
    );
    return format.format(value);
  } catch {
    // `currency` is not a valid ISO 4217 code.
    return formatNumber(value, locale);
  }
}

/** Formats an ISO calendar date (YYYY-MM-DD) without any time-zone shift. */
export function formatDate(value: string | null | undefined, locale: Locale): string {
  const timestamp = parseIsoDate(value);
  if (timestamp === null) return EMPTY_VALUE;
  return cached(
    dateFormats,
    locale,
    () =>
      new Intl.DateTimeFormat(INTL_LOCALE[locale], {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      }),
  ).format(timestamp);
}
