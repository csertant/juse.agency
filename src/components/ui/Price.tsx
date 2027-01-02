import type { CatalogPricing } from "@/lib/content/types";

interface PriceProps {
  pricing: CatalogPricing;
  unitLabel: string;
  className?: string;
}

function formatAmount(value: number, locale: "hu-HU" | "en-US"): string {
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(value);
}

export function Price({ pricing, unitLabel, className }: PriceProps) {
  return (
    <span className={`tabular-nums ${className ?? ""}`}>
      <span data-cur="eur">
        {formatAmount(pricing.eur, "en-US")} / {unitLabel}
      </span>
      <span data-cur="huf">
        {formatAmount(pricing.huf, "hu-HU")} / {unitLabel}
      </span>
    </span>
  );
}
