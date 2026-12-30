import type { Metadata } from "next";
import { DotGothic16, Tiny5 } from "next/font/google";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, LOCALES } from "@/lib/i18n";
import { ThemeScript } from "@/components/chrome/ThemeScript";
import { Loader } from "@/components/chrome/Loader";
import "../globals.css";

const dotGothic = DotGothic16({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-dotgothic",
  display: "swap",
});

const tiny5 = Tiny5({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-tiny5",
  display: "swap",
});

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
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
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
        <ThemeScript />
      </head>
      <body className="min-h-dvh bg-paper text-ink font-sans">
        <Loader label={dict.actions.loading} />
        {children}
      </body>
    </html>
  );
}
