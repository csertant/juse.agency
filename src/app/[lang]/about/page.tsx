import type { Metadata } from "next";
import { getAbout, getSettings } from "@/lib/content";
import { getCurrentLocale, getDictionary, hasLocale, pickLocalized } from "@/lib/i18n";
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

export default async function AboutPage() {
  const lang = await getCurrentLocale();

  const [dict, about, settings] = await Promise.all([
    getDictionary(lang),
    getAbout(),
    getSettings(),
  ]);

  const body = pickLocalized(about.body, lang, about.body.en);

  return (
    <SiteShell locale={lang}>
      <div className="h-full pb-12 md:pb-0 md:mt-[15dvh] md:h-[85dvh] w-full">
        <div className="relative h-full w-full overflow-y-auto no-scrollbar">
          <div className="min-h-full flex flex-col pb-4 md:pb-0 md:pl-4 md:pr-6">
            <div className="md:min-h-[64.7dvh] grid grid-cols-1 md:grid-cols-8 md:grid-rows-[auto_1fr] gap-y-8 md:gap-y-0 md:gap-x-8">
              <h1
                translate="no"
                className="md:col-start-1 md:col-span-4 md:row-start-1 shrink-0 text-base font-normal leading-snug"
              >
                {settings.brandName}
              </h1>

              <div className="md:col-start-5 md:col-span-4 md:row-start-1 md:row-span-2 flex flex-col gap-5 md:pt-0.5 text-xs md:text-sm leading-relaxed">
                {body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="md:col-start-1 md:col-span-4 md:row-start-2 md:mt-6 flex flex-col justify-end">
                {about.memberGroups.length > 0 ? (
                  <div className="md:sticky md:bottom-[20.3dvh] text-sm leading-snug">
                    <p className="mb-3 inline-block" aria-hidden="true">
                      &amp;
                    </p>
                    <dl className="grid grid-cols-[minmax(8.5rem,auto)_1fr] gap-x-6 lg:gap-x-8 gap-y-2.5">
                      {about.memberGroups.map((group) => (
                        <div key={group.id} className="contents">
                          <dt className="text-ink">
                            {pickLocalized(group.label, lang, group.label.en)}
                          </dt>
                          <dd className="text-ink wrap-break-word">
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
                ) : null}
              </div>
            </div>

            <footer className="mt-auto pt-10 md:mt-0 md:min-h-[20.3dvh] md:pt-5 md:pb-6 grid grid-cols-1 md:grid-cols-8 md:gap-x-8">
              <div className="md:col-span-4">
                <div className="grid grid-cols-[minmax(8.5rem,auto)_1fr] gap-x-6 lg:gap-x-8 text-sm leading-snug">
                  <span className="whitespace-pre-line">
                    {dict.about.designedBy}
                  </span>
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
            </footer>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
