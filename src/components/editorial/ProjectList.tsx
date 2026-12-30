import Link from "next/link";
import type { Project } from "@/lib/content/types";
import { pickLocalized, type Locale } from "@/lib/i18n-shared";

interface ProjectListProps {
  projects: Project[];
  activeSlug: string;
  locale: Locale;
}

export function ProjectList({
  projects,
  activeSlug,
  locale,
}: ProjectListProps) {
  return (
    <nav aria-label="Projects">
      <ul className="flex whitespace-nowrap gap-x-4 md:whitespace-normal md:flex-col md:items-end md:gap-0.5 text-sm leading-snug">
        {projects.map((project) => {
          const isActive = project.slug === activeSlug;
          const title = pickLocalized(project.title, locale, project.title.en);
          return (
            <li key={project.id}>
              <Link
                href={`/${locale}/work/${project.slug}`}
                aria-current={isActive ? "page" : undefined}
                className="hover:underline underline-offset-4 decoration-1"
              >
                {title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
