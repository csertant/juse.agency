import type { Metadata } from "next";
import { Suspense } from "react";
import { getProject, getProjects } from "@/lib/content";
import {
  getCurrentLocale,
  getDictionary,
  hasLocale,
  LOCALES,
  pickLocalized,
  type Locale,
} from "@/lib/i18n";
import { SiteShell } from "@/components/chrome/SiteShell";
import {
  GalleryControls,
  GalleryRoot,
  GalleryTitle,
  GalleryTrack,
} from "@/components/editorial/Gallery";
import { ProjectList } from "@/components/editorial/ProjectList";
import { DetailsSheet } from "@/components/editorial/DetailsSheet";
import { EditorialEmptyState } from "@/components/editorial/EditorialEmptyState";
import { EditorialGalleryFallback } from "@/components/editorial/EditorialGalleryFallback";
import { KeyValueList } from "@/components/ui/KeyValueList";

const EMPTY_SLUG_PLACEHOLDER = "__empty__";

export async function generateStaticParams() {
  const projects = await getProjects();
  if (projects.length === 0) {
    return LOCALES.map((lang) => ({ lang, slug: EMPTY_SLUG_PLACEHOLDER }));
  }
  return LOCALES.flatMap((lang) =>
    projects.map((p) => ({ lang, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  "use cache";
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const project =
    slug === EMPTY_SLUG_PLACEHOLDER ? null : await getProject(slug);
  if (!project) {
    return {
      title: (await getDictionary(lang)).nav.work,
      robots: { index: false },
    };
  }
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

async function WorkProjectContent({
  params,
  locale,
  openDetailsLabel,
  notFoundLabel,
  controlLabels,
}: {
  params: PageProps<"/[lang]/work/[slug]">["params"];
  locale: Locale;
  openDetailsLabel: string;
  notFoundLabel: string;
  controlLabels: {
    prev: string;
    first: string;
    next: string;
  };
}) {
  const { slug } = await params;
  const project =
    slug === EMPTY_SLUG_PLACEHOLDER ? null : await getProject(slug);
  if (!project) {
    return <EditorialEmptyState message={notFoundLabel} />;
  }

  const title = pickLocalized(project.title, locale, project.title.en);
  const description = pickLocalized(
    project.description,
    locale,
    project.description.en
  );

  return (
    <DetailsSheet
      title={title}
      description={description}
      openDetailsLabel={openDetailsLabel}
      attributes={
        <KeyValueList attributes={project.attributes} locale={locale} />
      }
      gallery={
        <GalleryRoot items={project.gallery} locale={locale} label={title}>
          <GalleryTrack />
          <GalleryControls labels={controlLabels} />
          <GalleryTitle>{title}</GalleryTitle>
        </GalleryRoot>
      }
    />
  );
}

export default async function WorkProjectPage({
  params,
}: PageProps<"/[lang]/work/[slug]">) {
  const locale = await getCurrentLocale();
  const [dict, projects] = await Promise.all([
    getDictionary(locale),
    getProjects(),
  ]);

  return (
    <SiteShell
      locale={locale}
      secondary={
        <ProjectList
          projects={projects}
          locale={locale}
          ariaLabel={dict.nav.work}
          emptyLabel={dict.work.noWorks}
        />
      }
    >
      <Suspense fallback={<EditorialGalleryFallback />}>
        <WorkProjectContent
          params={params}
          locale={locale}
          openDetailsLabel={dict.actions.openDetails}
          notFoundLabel={dict.work.notFound}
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
