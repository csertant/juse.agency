import { notFound, redirect } from "next/navigation";
import { getFeaturedProject } from "@/lib/content";
import { getCurrentLocale } from "@/lib/i18n";

export default async function WorkIndexPage() {
  const lang = await getCurrentLocale();
  const featured = await getFeaturedProject();
  if (!featured) notFound();

  redirect(`/${lang}/work/${featured.slug}`);
}
