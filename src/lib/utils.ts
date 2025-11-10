export function cn(
  ...classes: Array<string | undefined | null | false>
): string {
  return classes.filter(Boolean).join(" ");
}

interface FormatCurrencyOptions {
  locale?: string;
  currency?: string;
  maximumFractionDigits?: number;
}

export function formatCurrency(
  value: number,
  {
    locale = "es-CO",
    currency = "USD",
    maximumFractionDigits = 0,
  }: FormatCurrencyOptions = {}
): string {
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits,
    }).format(value);
  } catch {
    return `$${value.toFixed(0)}`;
  }
}
