import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getFeaturedProject } from "@/lib/content";
import { getCurrentLocale, getDictionary, hasLocale } from "@/lib/i18n";
import { SiteShell } from "@/components/chrome/SiteShell";
import { ProjectList } from "@/components/editorial/ProjectList";
import { EditorialEmptyState } from "@/components/editorial/EditorialEmptyState";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/work">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);

  return {
    title: dict.nav.work,
    alternates: {
      canonical: `/${lang}/work`,
      languages: {
        en: "/en/work",
        fr: "/fr/work",
        hu: "/hu/work",
      },
    },
  };
}

export default async function WorkIndexPage() {
  const lang = await getCurrentLocale();
  const featured = await getFeaturedProject();
  if (featured) {
    redirect(`/${lang}/work/${featured.slug}`);
  }

  const dict = await getDictionary(lang);

  return (
    <SiteShell
      locale={lang}
      secondary={
        <ProjectList
          projects={[]}
          locale={lang}
          ariaLabel={dict.nav.work}
          emptyLabel={dict.work.noWorks}
        />
      }
    >
      <EditorialEmptyState message={dict.work.notFound} />
    </SiteShell>
  );
}
