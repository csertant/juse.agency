import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAbout, getSettings } from "@/lib/content";
import { getDictionary, hasLocale, pickLocalized } from "@/lib/i18n";
import { SiteShell } from "@/components/chrome/SiteShell";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);

  return {
    title: dict.nav.about,
    alternates: {
      canonical: `/${lang}/about`,
      languages: {
        en: "/en/about",
        fr: "/fr/about",
        hu: "/hu/about",
      },
    },
  };
}

export default async function AboutPage({
  params,
}: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const [dict, about, settings] = await Promise.all([
    getDictionary(lang),
    getAbout(),
    getSettings(),
  ]);

  const body = pickLocalized(about.body, lang, about.body.en);
  const alt = pickLocalized(about.media.alt, lang, about.media.alt.en);
  const isSvg = about.media.src.toLowerCase().endsWith(".svg");

  return (
    <SiteShell locale={lang}>
      <div className="w-full pr-0 md:pr-0">
        {/* Top framed band: media on left, empty hairline border on right (per Figma) */}
        <div className="border-t border-l border-r border-line flex">
          <div className="relative aspect-1200/820 w-full md:w-[58%] border-r border-line bg-paper overflow-hidden">
            <Image
              src={about.media.src}
              alt={alt}
              fill
              preload
              unoptimized={isSvg}
              sizes="(max-width: 768px) 95vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="hidden md:block flex-1 bg-paper" aria-hidden="true" />
        </div>

        {/* Lower framed band: title + members (&) on left, manifesto text on right */}
        <div className="border border-line p-4 md:p-5 grid grid-cols-1 md:grid-cols-8 gap-y-8 md:gap-x-6 items-start">
          <div className="md:col-span-4 flex flex-col gap-10">
            <h1 className="text-base font-normal leading-snug">{about.title}</h1>
            <div className="text-sm">
              <p className="mb-3 link-underline inline-block" aria-hidden="true">
                &amp;
              </p>
              <dl className="grid grid-cols-[minmax(8rem,auto)_1fr] gap-x-8 gap-y-3">
                {about.memberGroups.map((group) => (
                  <div key={group.id} className="contents">
                    <dt className="text-ink">
                      {pickLocalized(group.label, lang, group.label.en)}
                    </dt>
                    <dd className="text-ink">
                      {group.names.map((name) => (
                        <span key={name} className="block">
                          {name}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-4 text-xs md:text-sm leading-relaxed">
            {body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        {/* Colophon below the bordered box */}
        <div className="mt-5 px-1 md:px-4 grid grid-cols-[minmax(8rem,auto)_1fr] gap-x-8 text-sm leading-snug">
          <span className="whitespace-pre-line">{dict.about.designedBy}</span>
          <a
            href={settings.colophonUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-end link-underline w-fit"
          >
            {settings.colophonName}
          </a>
        </div>
      </div>
    </SiteShell>
  );
}
