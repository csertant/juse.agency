import type { Metadata } from "next";
import { getCatalog, getFeatures } from "@/lib/content";
import { getCurrentLocale, getDictionary, hasLocale } from "@/lib/i18n";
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

export default async function CatalogPage() {
  const lang = await getCurrentLocale();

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
          emptyLabel={dict.catalog.noFilters}
        />
      }
    >
      <div className="h-full pb-12 md:pb-0">
        <div className="h-full overflow-y-auto no-scrollbar md:pt-[15dvh] pb-4 md:pb-20 pr-0 md:pr-[14vw]">
          <CatalogGrid
            items={items}
            locale={lang}
            units={dict.catalog.units}
            noItemsLabel={dict.catalog.noItems}
            noMatchesLabel={dict.catalog.noMatches}
          />
        </div>
      </div>
    </SiteShell>
  );
}
