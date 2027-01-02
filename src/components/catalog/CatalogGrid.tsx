"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import type { CatalogItem, PriceUnit } from "@/lib/content/types";
import { pickLocalized, type Locale } from "@/lib/i18n-shared";
import { Price } from "@/components/ui/Price";

interface CatalogGridProps {
  items: CatalogItem[];
  locale: Locale;
  units: Record<PriceUnit, string>;
  noItemsLabel: string;
  noMatchesLabel: string;
}

function CatalogGridInner({
  items,
  locale,
  units,
  noMatchesLabel,
}: CatalogGridProps) {
  const searchParams = useSearchParams();
  const raw = searchParams.get("f");
  const selected = raw
    ? raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
    : [];

  // AND filter logic: item must include every selected feature
  const visible =
    selected.length === 0
      ? items
      : items.filter((item) =>
        selected.every((slug) => item.features.includes(slug))
      );

  if (visible.length === 0) {
    return <p className="text-base leading-snug text-ink">{noMatchesLabel}</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-16 gap-y-12 max-w-264">
      {visible.map((item) => {
        const title = pickLocalized(item.title, locale, item.title.en);
        const cover = item.gallery[0];
        const isSvg = cover?.src.toLowerCase().endsWith(".svg") ?? false;
        const unitLabel = units[item.pricing.unit];

        return (
          <Link
            key={item.id}
            href={`/${locale}/catalog/${item.slug}`}
            className="group block"
          >
            <div className="relative aspect-square w-full border border-line bg-paper overflow-hidden">
              {cover && cover.kind === "image" ? (
                <Image
                  src={cover.src}
                  alt={pickLocalized(cover.alt, locale, cover.alt.en)}
                  fill
                  unoptimized={isSvg}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 44vw, 18vw"
                  className="object-cover"
                />
              ) : null}
            </div>
            <div className="mt-3 flex items-baseline gap-5 text-sm leading-snug">
              <span className="shrink-0">{item.code}</span>
              <span className="group-hover:underline underline-offset-4 decoration-1">
                {title}
              </span>
            </div>
            <div className="mt-1.5 text-sm leading-snug">
              <Price pricing={item.pricing} unitLabel={unitLabel} />
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function CatalogGrid(props: CatalogGridProps) {
  if (props.items.length === 0) {
    return <p className="text-base leading-snug text-ink">{props.noItemsLabel}</p>;
  }

  return (
    <Suspense
      fallback={
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-16 gap-y-12 max-w-264">
          {props.items.map((item) => {
            const title = pickLocalized(item.title, props.locale, item.title.en);
            return (
              <div key={item.id}>
                <div className="aspect-square w-full border border-line bg-paper" />
                <div className="mt-3 flex items-baseline gap-5 text-sm">
                  <span>{item.code}</span>
                  <span>{title}</span>
                </div>
                <div className="mt-1.5 text-sm">
                  <Price
                    pricing={item.pricing}
                    unitLabel={props.units[item.pricing.unit]}
                  />
                </div>
              </div>
            );
          })}
        </div>
      }
    >
      <CatalogGridInner {...props} />
    </Suspense>
  );
}
