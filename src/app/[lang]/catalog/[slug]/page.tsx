import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getCatalog, getCatalogItem, getFeatures } from "@/lib/content";
import {
  getCurrentLocale,
  getDictionary,
  hasLocale,
  LOCALES,
  pickLocalized,
  type Locale,
} from "@/lib/i18n";
import { SiteShell } from "@/components/chrome/SiteShell";
import { FilterList } from "@/components/catalog/FilterList";
import {
  GalleryControls,
  GalleryRoot,
  GalleryTitle,
  GalleryTrack,
} from "@/components/editorial/Gallery";
import { DetailsSheet } from "@/components/editorial/DetailsSheet";
import { EditorialGalleryFallback } from "@/components/editorial/EditorialGalleryFallback";
import { KeyValueList } from "@/components/ui/KeyValueList";
import { Price } from "@/components/ui/Price";
import type { PriceUnit } from "@/lib/content/types";

export async function generateStaticParams() {
  const items = await getCatalog();
  return LOCALES.flatMap((lang) =>
    items.map((item) => ({ lang, slug: item.slug }))
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/catalog/[slug]">): Promise<Metadata> {
  "use cache";
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const item = await getCatalogItem(slug);
  if (!item) return {};
  const title = pickLocalized(item.title, lang, item.title.en);

  return {
    title: `${item.code} — ${title}`,
    alternates: {
      canonical: `/${lang}/catalog/${slug}`,
      languages: {
        en: `/en/catalog/${slug}`,
        fr: `/fr/catalog/${slug}`,
        hu: `/hu/catalog/${slug}`,
      },
    },
  };
}

async function CatalogItemContent({
  params,
  locale,
  rentLabel,
  units,
  openDetailsLabel,
  controlLabels,
}: {
  params: PageProps<"/[lang]/catalog/[slug]">["params"];
  locale: Locale;
  rentLabel: string;
  units: Record<PriceUnit, string>;
  openDetailsLabel: string;
  controlLabels: {
    prev: string;
    first: string;
    next: string;
  };
}) {
  const { slug } = await params;
  const item = await getCatalogItem(slug);
  if (!item) notFound();

  const title = pickLocalized(item.title, locale, item.title.en);
  const description = pickLocalized(item.description, locale, item.description.en);
  const unitLabel = units[item.pricing.unit];

  return (
    <DetailsSheet
      title={title}
      description={description}
      openDetailsLabel={openDetailsLabel}
      attributes={
        <KeyValueList
          attributes={item.attributes}
          locale={locale}
          extraRows={
            <div className="contents">
              <dt className="text-ink">{rentLabel}</dt>
              <dd className="text-ink">
                <Price pricing={item.pricing} unitLabel={unitLabel} />
              </dd>
            </div>
          }
        />
      }
      gallery={
        <GalleryRoot items={item.gallery} locale={locale} label={title}>
          <GalleryTrack />
          <GalleryControls labels={controlLabels} />
          <GalleryTitle>{title}</GalleryTitle>
        </GalleryRoot>
      }
    />
  );
}

export default async function CatalogItemPage({
  params,
}: PageProps<"/[lang]/catalog/[slug]">) {
  const locale = await getCurrentLocale();
  const [dict, features] = await Promise.all([
    getDictionary(locale),
    getFeatures(),
  ]);

  return (
    <SiteShell
      locale={locale}
      showCurrencySwitch
      secondary={
        <FilterList
          features={features}
          locale={locale}
          ariaLabel={dict.catalog.filters}
          mode="link"
        />
      }
    >
      <Suspense fallback={<EditorialGalleryFallback />}>
        <CatalogItemContent
          params={params}
          locale={locale}
          rentLabel={dict.catalog.rent}
          units={dict.catalog.units}
          openDetailsLabel={dict.actions.openDetails}
          controlLabels={{
            prev: dict.actions.prevMedia,
            first: dict.actions.firstMedia,
            next: dict.actions.nextMedia,
          }}
        />
      </Suspense>
    </SiteShell>
  );
}
