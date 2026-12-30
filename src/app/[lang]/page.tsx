import Link from "next/link";
import { notFound } from "next/navigation";
import { getFeaturedProject } from "@/lib/content";
import { getDictionary, hasLocale, pickLocalized } from "@/lib/i18n";
import { SiteShell } from "@/components/chrome/SiteShell";
import {
  GalleryControls,
  GalleryRoot,
  GalleryTitle,
  GalleryTrack,
} from "@/components/editorial/Gallery";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const [dict, project] = await Promise.all([
    getDictionary(lang),
    getFeaturedProject(),
  ]);

  if (!project) notFound();

  const title = pickLocalized(project.title, lang, project.title.en);

  return (
    <SiteShell locale={lang}>
      <div className="h-full overflow-hidden md:pt-[15dvh]">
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
