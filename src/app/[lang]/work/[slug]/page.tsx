import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/content";
import { getDictionary, hasLocale, LOCALES, pickLocalized } from "@/lib/i18n";
import { SiteShell } from "@/components/chrome/SiteShell";
import {
  GalleryControls,
  GalleryRoot,
  GalleryTitle,
  GalleryTrack,
} from "@/components/editorial/Gallery";
import { ProjectList } from "@/components/editorial/ProjectList";
import { DetailsSheet } from "@/components/editorial/DetailsSheet";
import { KeyValueList } from "@/components/ui/KeyValueList";

export async function generateStaticParams() {
  const projects = await getProjects();
  return LOCALES.flatMap((lang) =>
    projects.map((p) => ({ lang, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const project = await getProject(slug);
  if (!project) return {};
  const title = pickLocalized(project.title, lang, project.title.en);
  const desc = pickLocalized(project.description, lang, project.description.en)[0];

  return {
    title,
    description: desc?.slice(0, 160),
    alternates: {
      canonical: `/${lang}/work/${slug}`,
      languages: {
        en: `/en/work/${slug}`,
        fr: `/fr/work/${slug}`,
        hu: `/hu/work/${slug}`,
      },
    },
  };
}

export default async function WorkProjectPage({
  params,
}: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();

  const [dict, projects, project] = await Promise.all([
    getDictionary(lang),
    getProjects(),
    getProject(slug),
  ]);

  if (!project) notFound();

  const title = pickLocalized(project.title, lang, project.title.en);
  const description = pickLocalized(
    project.description,
    lang,
    project.description.en
  );

  return (
    <SiteShell
      locale={lang}
      secondary={
        <ProjectList projects={projects} activeSlug={slug} locale={lang} />
      }
    >
      <DetailsSheet
        title={title}
        description={description}
        openDetailsLabel={dict.actions.openDetails}
        attributes={
          <KeyValueList attributes={project.attributes} locale={lang} />
        }
        gallery={
          <GalleryRoot items={project.gallery} locale={lang} label={title}>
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
