"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { LOCALES, type Locale } from "@/lib/i18n-shared";

interface LocaleSwitchProps {
  currentLocale: Locale;
  groupLabel: string;
  onNavigate?: () => void;
}

function persistLocale(locale: Locale) {
  document.cookie = `locale=${encodeURIComponent(locale)}; path=/; max-age=31536000; SameSite=Lax`;
}

function swapLocale(pathname: string, target: Locale): string {
  const segments = pathname.split("/");
  if (
    segments.length > 1 &&
    (LOCALES as readonly string[]).includes(segments[1])
  ) {
    segments[1] = target;
    return segments.join("/") || `/${target}`;
  }
  return `/${target}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

function LocaleSwitchInner({
  currentLocale,
  onNavigate,
}: Pick<LocaleSwitchProps, "currentLocale" | "onNavigate">) {
  const pathname = usePathname() || `/${currentLocale}`;

  return (
    <>
      {LOCALES.map((loc, index) => (
        <span key={loc} className="inline-flex items-center gap-2">
          <Link
            href={swapLocale(pathname, loc)}
            aria-current={loc === currentLocale ? "page" : undefined}
            onClick={() => {
              persistLocale(loc);
              onNavigate?.();
            }}
            className="hover:underline underline-offset-4 decoration-1"
          >
            {loc}
          </Link>
          {index < LOCALES.length - 1 ? <span aria-hidden="true">.</span> : null}
        </span>
      ))}
    </>
  );
}

export function LocaleSwitch({
  currentLocale,
  groupLabel,
  onNavigate,
}: LocaleSwitchProps) {
  return (
    <div
      role="group"
      aria-label={groupLabel}
      className="flex items-center gap-2 text-sm"
    >
      <Suspense
        fallback={
          <>
            {LOCALES.map((loc, index) => (
              <span key={loc} className="inline-flex items-center gap-2">
                <Link
                  href={`/${loc}`}
                  aria-current={loc === currentLocale ? "page" : undefined}
                  onClick={() => {
                    persistLocale(loc);
                    onNavigate?.();
                  }}
                  className="hover:underline underline-offset-4 decoration-1"
                >
                  {loc}
                </Link>
                {index < LOCALES.length - 1 ? (
                  <span aria-hidden="true">.</span>
                ) : null}
              </span>
            ))}
          </>
        }
      >
        <LocaleSwitchInner
          currentLocale={currentLocale}
          onNavigate={onNavigate}
        />
      </Suspense>
    </div>
  );
}
