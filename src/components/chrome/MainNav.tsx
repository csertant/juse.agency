"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import type { Locale } from "@/lib/i18n-shared";

interface MainNavProps {
  locale: Locale;
  workHref?: string;
  labels: {
    work: string;
    catalog: string;
    contact: string;
    about: string;
  };
  onNavigate?: () => void;
}

const ITEMS = ["work", "catalog", "contact", "about"] as const;

function resolveHref(
  locale: Locale,
  item: (typeof ITEMS)[number],
  workHref?: string
) {
  return item === "work" && workHref ? workHref : `/${locale}/${item}`;
}

function MainNavInner({ locale, workHref, labels, onNavigate }: MainNavProps) {
  const pathname = usePathname() || "";

  return (
    <ul className="flex flex-col gap-0.5 text-base leading-snug">
      {ITEMS.map((item) => {
        const matchPrefix = `/${locale}/${item}`;
        const href = resolveHref(locale, item, workHref);
        const isActive =
          pathname === matchPrefix || pathname.startsWith(`${matchPrefix}/`);
        return (
          <li key={item}>
            <Link
              href={href}
              aria-current={isActive ? "page" : undefined}
              onClick={onNavigate}
              className="block hover:underline underline-offset-4 decoration-1"
            >
              {labels[item]}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function MainNav({
  locale,
  workHref,
  labels,
  onNavigate,
}: MainNavProps) {
  return (
    <nav aria-label="Primary">
      <Suspense
        fallback={
          <ul className="flex flex-col gap-0.5 text-base leading-snug">
            {ITEMS.map((item) => (
              <li key={item}>
                <Link
                  href={resolveHref(locale, item, workHref)}
                  onClick={onNavigate}
                  className="block hover:underline underline-offset-4 decoration-1"
                >
                  {labels[item]}
                </Link>
              </li>
            ))}
          </ul>
        }
      >
        <MainNavInner
          locale={locale}
          workHref={workHref}
          labels={labels}
          onNavigate={onNavigate}
        />
      </Suspense>
    </nav>
  );
}
