"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import type { Project } from "@/lib/content/types";
import { pickLocalized, type Locale } from "@/lib/i18n-shared";

interface ProjectListProps {
  projects: Project[];
  locale: Locale;
  ariaLabel: string;
  emptyLabel: string;
}

function ProjectListInner({ projects, locale }: ProjectListProps) {
  const pathname = usePathname() || "";

  return (
    <ul className="flex whitespace-nowrap gap-x-4 md:whitespace-normal md:flex-col md:items-end md:gap-0.5 text-base leading-snug">
      {projects.map((project) => {
        const href = `/${locale}/work/${project.slug}`;
        const isActive = pathname === href;
        const title = pickLocalized(project.title, locale, project.title.en);
        return (
          <li key={project.id}>
            <Link
              href={href}
              aria-current={isActive ? "page" : undefined}
              className="block hover:underline underline-offset-4 decoration-1"
            >
              {title}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function ProjectList({
  projects,
  locale,
  ariaLabel,
  emptyLabel,
}: ProjectListProps) {
  if (projects.length === 0) {
    return <p className="text-base leading-snug text-ink">{emptyLabel}</p>;
  }

  return (
    <nav aria-label={ariaLabel}>
      <Suspense
        fallback={
          <ul className="flex whitespace-nowrap gap-x-4 md:whitespace-normal md:flex-col md:items-end md:gap-0.5 text-base leading-snug">
            {projects.map((project) => {
              const title = pickLocalized(
                project.title,
                locale,
                project.title.en
              );
              return (
                <li key={project.id}>
                  <Link
                    href={`/${locale}/work/${project.slug}`}
                    className="block hover:underline underline-offset-4 decoration-1"
                  >
                    {title}
                  </Link>
                </li>
              );
            })}
          </ul>
        }
      >
        <ProjectListInner
          projects={projects}
          locale={locale}
          ariaLabel={ariaLabel}
          emptyLabel={emptyLabel}
        />
      </Suspense>
    </nav>
  );
}
