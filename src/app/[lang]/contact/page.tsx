import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSettings } from "@/lib/content";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { SiteShell } from "@/components/chrome/SiteShell";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);

  return {
    title: dict.nav.contact,
    alternates: {
      canonical: `/${lang}/contact`,
      languages: {
        en: "/en/contact",
        fr: "/fr/contact",
        hu: "/hu/contact",
      },
    },
  };
}

export default async function ContactPage({
  params,
}: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const [dict, settings] = await Promise.all([
    getDictionary(lang),
    getSettings(),
  ]);

  const spacedEmail = settings.email
    .replace("@", " @ ")
    .replace(/\./g, " . ");

  return (
    <SiteShell locale={lang}>
      <div className="flex h-full flex-col justify-end pb-14 md:pb-0 md:fixed md:left-[1.6vw] md:bottom-[5.5dvh] md:h-auto">
        <div className="flex flex-col gap-1 text-[1.5rem] md:text-[2.1rem] leading-[1.25] tracking-tight">
          <a
            href={settings.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${dict.contact.instagramLabel}: ${settings.instagramHandle}`}
            className="w-fit hover:underline underline-offset-4 decoration-1"
          >
            {settings.instagramHandle}
          </a>
          <a
            href={`mailto:${settings.email}`}
            aria-label={`${dict.contact.emailLabel}: ${settings.email}`}
            className="w-fit break-all hover:underline underline-offset-4 decoration-1"
          >
            {spacedEmail}
          </a>
        </div>
      </div>
    </SiteShell>
  );
}
