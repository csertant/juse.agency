import type { Metadata } from "next";
import { dotGothic, tiny5 } from "@/lib/fonts";
import { getCurrentLocale, getDictionary, hasLocale, LOCALES } from "@/lib/i18n";
import { ThemeScript } from "@/components/chrome/ThemeScript";
import { Loader } from "@/components/chrome/Loader";
import "../globals.css";

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://juseagency.com";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: "juse.agency",
      template: "%s — juse.agency",
    },
    description: dict.site.description,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        en: "/en",
        fr: "/fr",
        hu: "/hu",
      },
    },
  };
}

export default async function LangLayout({
  children,
}: LayoutProps<"/[lang]">) {
  const lang = await getCurrentLocale();
  const dict = await getDictionary(lang);

  return (
    <html
      lang={lang}
      data-theme="day"
      data-currency="eur"
      suppressHydrationWarning
      className={`${dotGothic.variable} ${tiny5.variable}`}
    >
      <head>
        <ThemeScript lang={lang} />
      </head>
      <body className="min-h-dvh bg-paper text-ink font-sans">
        <Loader label={dict.actions.loading} />
        {children}
      </body>
    </html>
  );
}
