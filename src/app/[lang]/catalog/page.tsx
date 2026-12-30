import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCatalog, getFeatures } from "@/lib/content";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { SiteShell } from "@/components/chrome/SiteShell";
import { FilterList } from "@/components/catalog/FilterList";
import { CatalogGrid } from "@/components/catalog/CatalogGrid";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/catalog">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);

  return {
    title: dict.nav.catalog,
    alternates: {
      canonical: `/${lang}/catalog`,
      languages: {
        en: "/en/catalog",
        fr: "/fr/catalog",
        hu: "/hu/catalog",
      },
    },
  };
}

export default async function CatalogPage({
  params,
}: PageProps<"/[lang]/catalog">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const [dict, features, items] = await Promise.all([
    getDictionary(lang),
    getFeatures(),
    getCatalog(),
  ]);

  return (
    <SiteShell
      locale={lang}
      showCurrencySwitch
      secondary={
        <FilterList
          features={features}
          locale={lang}
          ariaLabel={dict.catalog.filters}
        />
      }
    >
      <CatalogGrid
        items={items}
        locale={lang}
        units={dict.catalog.units}
        noMatchesLabel={dict.catalog.noMatches}
      />
    </SiteShell>
  );
}
