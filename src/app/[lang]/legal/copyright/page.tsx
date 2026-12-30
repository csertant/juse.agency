import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCopyright } from "@/lib/content";
import { hasLocale, pickLocalized } from "@/lib/i18n";
import { SiteShell } from "@/components/chrome/SiteShell";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/legal/copyright">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const copyright = await getCopyright();
  const title = pickLocalized(copyright.title, lang, copyright.title.en);

  return {
    title,
    alternates: {
      canonical: `/${lang}/legal/copyright`,
      languages: {
        en: "/en/legal/copyright",
        fr: "/fr/legal/copyright",
        hu: "/hu/legal/copyright",
      },
    },
  };
}

export default async function CopyrightPage({
  params,
}: PageProps<"/[lang]/legal/copyright">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const copyright = await getCopyright();
  const title = pickLocalized(copyright.title, lang, copyright.title.en);
  const body = pickLocalized(copyright.body, lang, copyright.body.en);

  return (
    <SiteShell locale={lang} hideSidebarNav hideSwitches>
      <div className="flex min-h-[75dvh] flex-col justify-end pr-0 md:pr-12 pb-6">
        <div className="ml-auto max-w-2xl text-right">
          <h1 className="mb-6 text-base font-normal leading-snug">{title}</h1>
          <div className="flex flex-col gap-5 text-xs md:text-sm leading-relaxed">
            {body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
