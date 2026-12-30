import { notFound, redirect } from "next/navigation";
import { getProjects } from "@/lib/content";
import { getCurrentLocale } from "@/lib/i18n";

export default async function WorkIndexPage() {
  const lang = await getCurrentLocale();
  const projects = await getProjects();
  const latest = projects[0];
  if (!latest) notFound();

  redirect(`/${lang}/work/${latest.slug}`);
}
