"use client";

import { useLayoutEffect, useState } from "react";

type Currency = "huf" | "eur";

function readCurrencyCookie(): Currency | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|; )currency=([^;]*)/);
  if (!match) return null;
  const val = decodeURIComponent(match[1]);
  return val === "huf" || val === "eur" ? val : null;
}

interface CurrencySwitchProps {
  groupLabel: string;
}

export function CurrencySwitch({ groupLabel }: CurrencySwitchProps) {
  const [currency, setCurrency] = useState<Currency>("eur");

  useLayoutEffect(() => {
    const saved = readCurrencyCookie() ?? "eur";
    document.documentElement.setAttribute("data-currency", saved);
    const frame = requestAnimationFrame(() => setCurrency(saved));
    return () => cancelAnimationFrame(frame);
  }, []);

  function selectCurrency(next: Currency) {
    document.documentElement.setAttribute("data-currency", next);
    document.cookie = `currency=${encodeURIComponent(next)}; path=/; max-age=31536000; SameSite=Lax`;
    setCurrency(next);
  }

  return (
    <div
      role="group"
      aria-label={groupLabel}
      className="flex items-center gap-3.5 text-sm leading-snug"
    >
      <button
        type="button"
        aria-pressed={currency === "huf"}
        onClick={() => selectCurrency("huf")}
        className="cursor-pointer hover:underline underline-offset-4 decoration-1"
      >
        HUF
      </button>
      <span aria-hidden="true">.</span>
      <button
        type="button"
        aria-pressed={currency === "eur"}
        onClick={() => selectCurrency("eur")}
        className="cursor-pointer hover:underline underline-offset-4 decoration-1"
      >
        EUR
      </button>
    </div>
  );
}
