import { notFound, redirect } from "next/navigation";
import { getProjects } from "@/lib/content";
import { hasLocale } from "@/lib/i18n";

export default async function WorkIndexPage({
  params,
}: PageProps<"/[lang]/work">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const projects = await getProjects();
  const latest = projects[0];
  if (!latest) notFound();

  redirect(`/${lang}/work/${latest.slug}`);
}
