import type { Metadata } from "next";
import { getCurrentLocale, getDictionary } from "@/lib/i18n";
import { NotFoundView } from "@/components/editorial/NotFoundView";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getCurrentLocale();
  const dict = await getDictionary(locale);

  return {
    title: dict.errors.notFoundTitle,
    description: dict.errors.notFoundBody,
  };
}

export default async function NotFound() {
  const locale = await getCurrentLocale();

  return <NotFoundView locale={locale} />;
}
