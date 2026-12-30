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
      <div className="h-full overflow-y-auto no-scrollbar md:overflow-hidden md:pt-[15dvh] pb-16 md:pb-0">
        {/* Single outer bordered box flush to the right viewport edge (matches Figma) */}
        <div className="border-t border-l border-b border-r md:border-r-0 border-line md:h-[64.7dvh] flex flex-col justify-between bg-paper">
          {/* Borderless hero image in top-left corner with open space to its right */}
          <div className="relative w-full md:w-[51.5%] aspect-1200/820 md:aspect-auto md:h-[62.5%] bg-paper overflow-hidden shrink-0">
            <Image
              src={about.media.src}
              alt={alt}
              fill
              preload
              unoptimized={isSvg}
              sizes="(max-width: 768px) 95vw, 35vw"
              className="object-cover"
            />
          </div>

          {/* Lower details band inside the same outer border (no divider line above it) */}
          <div className="p-4 md:px-4 md:pt-4 md:pb-4 grid grid-cols-1 md:grid-cols-8 gap-y-6 md:gap-x-6 items-start flex-1 min-h-0">
            <div className="md:col-span-4 flex flex-col justify-between h-full gap-6">
              <h1 className="text-base font-normal leading-snug">
                {about.title}
              </h1>
              <div className="text-sm leading-snug">
                <p className="mb-1" aria-hidden="true">
                  &amp;
                </p>
                <dl className="grid grid-cols-[minmax(8.5rem,auto)_1fr] gap-x-8 gap-y-2.5">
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

            <div className="md:col-span-4 flex flex-col gap-3 text-xs leading-relaxed md:pr-4">
              {body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Colophon below the outer box, aligned to the same two-column grid */}
        <div className="mt-5 px-4 grid grid-cols-[minmax(8.5rem,auto)_1fr] gap-x-8 text-sm leading-snug">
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
