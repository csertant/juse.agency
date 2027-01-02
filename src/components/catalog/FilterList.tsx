"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import type { Feature } from "@/lib/content/types";
import { pickLocalized, type Locale } from "@/lib/i18n-shared";

interface FilterListProps {
  features: Feature[];
  locale: Locale;
  ariaLabel: string;
  emptyLabel: string;
  mode?: "toggle" | "link";
}

function parseSelected(raw: string | null): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function FilterListInner({
  features,
  locale,
  ariaLabel,
  mode = "toggle",
}: FilterListProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selected = parseSelected(searchParams.get("f"));

  const buildHref = (slug: string) => {
    const set = new Set(selected);
    if (set.has(slug)) set.delete(slug);
    else set.add(slug);
    const next = Array.from(set);
    return next.length > 0
      ? `/${locale}/catalog?f=${encodeURIComponent(next.join(","))}`
      : `/${locale}/catalog`;
  };

  const toggle = (slug: string) => {
    router.replace(buildHref(slug), { scroll: false });
  };

  return (
    <nav aria-label={ariaLabel}>
      <ul className="flex whitespace-nowrap gap-x-4 md:whitespace-normal md:flex-col md:items-end md:gap-0.5 text-base leading-snug">
        {features.map((feature) => {
          const isActive = selected.includes(feature.slug);
          const label = pickLocalized(feature.label, locale, feature.label.en);
          return (
            <li key={feature.id}>
              {mode === "link" ? (
                <Link
                  href={buildHref(feature.slug)}
                  aria-current={isActive ? "page" : undefined}
                  className="block hover:underline underline-offset-4 decoration-1"
                >
                  {label}
                </Link>
              ) : (
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => toggle(feature.slug)}
                  className="block md:text-right cursor-pointer hover:underline underline-offset-4 decoration-1"
                >
                  {label}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function FilterList(props: FilterListProps) {
  if (props.features.length === 0) {
    return <p className="text-base leading-snug text-ink">{props.emptyLabel}</p>;
  }

  return (
    <Suspense
      fallback={
        <ul className="flex whitespace-nowrap gap-x-4 md:whitespace-normal md:flex-col md:items-end md:gap-0.5 text-base leading-snug">
          {props.features.map((feature) => (
            <li key={feature.id}>
              <span className="block">
                {pickLocalized(feature.label, props.locale, feature.label.en)}
              </span>
            </li>
          ))}
        </ul>
      }
    >
      <FilterListInner {...props} />
    </Suspense>
  );
}
