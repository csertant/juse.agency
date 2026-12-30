import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCatalog,
  getCatalogItem,
  getFeatures,
  getSettings,
} from "@/lib/content";
import { getDictionary, hasLocale, LOCALES, pickLocalized } from "@/lib/i18n";
import { SiteShell } from "@/components/chrome/SiteShell";
import { FilterList } from "@/components/catalog/FilterList";
import {
  GalleryControls,
  GalleryRoot,
  GalleryTitle,
  GalleryTrack,
} from "@/components/editorial/Gallery";
import { DetailsSheet } from "@/components/editorial/DetailsSheet";
import { KeyValueList } from "@/components/ui/KeyValueList";
import { Price } from "@/components/ui/Price";

export async function generateStaticParams() {
  const items = await getCatalog();
  return LOCALES.flatMap((lang) =>
    items.map((item) => ({ lang, slug: item.slug }))
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/catalog/[slug]">): Promise<Metadata> {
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

export default async function CatalogItemPage({
  params,
}: PageProps<"/[lang]/catalog/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();

  const [dict, features, item, settings] = await Promise.all([
    getDictionary(lang),
    getFeatures(),
    getCatalogItem(slug),
    getSettings(),
  ]);

  if (!item) notFound();

  const title = pickLocalized(item.title, lang, item.title.en);
  const description = pickLocalized(item.description, lang, item.description.en);
  const unitLabel = dict.catalog.units[item.pricing.unit];

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://juseagency.com";
  const itemUrl = `${siteUrl}/${lang}/catalog/${item.slug}`;
  const subject = dict.catalog.inquirySubject
    .replace("{code}", item.code)
    .replace("{title}", title);
  const body = dict.catalog.inquiryBody
    .replace("{code}", item.code)
    .replace("{title}", title)
    .replace("{url}", itemUrl);
  const mailtoHref = `mailto:${settings.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  return (
    <SiteShell
      locale={lang}
      showCurrencySwitch
      secondary={
        <FilterList
          features={features}
          locale={lang}
          ariaLabel={dict.catalog.filters}
          mode="link"
        />
      }
    >
      <DetailsSheet
        title={title}
        description={description}
        openDetailsLabel={dict.actions.openDetails}
        attributes={
          <KeyValueList
            attributes={item.attributes}
            locale={lang}
            extraRows={
              <div className="contents">
                <dt className="text-ink">{dict.catalog.rent}</dt>
                <dd className="text-ink">
                  <Price pricing={item.pricing} unitLabel={unitLabel} />
                </dd>
              </div>
            }
          />
        }
        extraAfterAttributes={
          <div className="mt-6">
            <a
              href={mailtoHref}
              className="inline-block border border-line px-3 py-1 text-sm hover:underline underline-offset-4 decoration-1"
            >
              {dict.catalog.inquire}
            </a>
          </div>
        }
        gallery={
          <GalleryRoot items={item.gallery} locale={lang} label={title}>
            <GalleryTrack />
            <GalleryControls
              labels={{
                prev: dict.actions.prevMedia,
                first: dict.actions.firstMedia,
                next: dict.actions.nextMedia,
              }}
            />
            <GalleryTitle>{title}</GalleryTitle>
          </GalleryRoot>
        }
      />
    </SiteShell>
  );
}
