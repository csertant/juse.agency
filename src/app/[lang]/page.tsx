import Link from "next/link";
import { getFeaturedProject } from "@/lib/content";
import { getCurrentLocale, getDictionary, pickLocalized } from "@/lib/i18n";
import { SiteShell } from "@/components/chrome/SiteShell";
import { EditorialEmptyState } from "@/components/editorial/EditorialEmptyState";
import {
  GalleryControls,
  GalleryRoot,
  GalleryTitle,
  GalleryTrack,
} from "@/components/editorial/Gallery";

export default async function HomePage() {
  const lang = await getCurrentLocale();

  const [dict, project] = await Promise.all([
    getDictionary(lang),
    getFeaturedProject(),
  ]);

  if (!project) {
    return (
      <SiteShell locale={lang}>
        <EditorialEmptyState message={dict.work.noWorks} />
      </SiteShell>
    );
  }

  const title = pickLocalized(project.title, lang, project.title.en);

  return (
    <SiteShell locale={lang}>
      <div className="h-full overflow-hidden pb-12 md:pb-0 md:pt-[15dvh]">
        <GalleryRoot items={project.gallery} locale={lang} label={title}>
          <GalleryTrack />
          <GalleryControls
            labels={{
              prev: dict.actions.prevMedia,
              first: dict.actions.firstMedia,
              next: dict.actions.nextMedia,
            }}
          />
          <GalleryTitle>
            <Link
              href={`/${lang}/work/${project.slug}`}
              className="hover:underline underline-offset-4 decoration-1"
            >
              {title}
            </Link>
          </GalleryTitle>
        </GalleryRoot>
      </div>
    </SiteShell>
  );
}
