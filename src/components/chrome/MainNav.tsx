"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import type { Locale } from "@/lib/i18n-shared";

interface MainNavProps {
  locale: Locale;
  labels: {
    work: string;
    catalog: string;
    contact: string;
    about: string;
  };
  onNavigate?: () => void;
}

const ITEMS = ["work", "catalog", "contact", "about"] as const;

function MainNavInner({ locale, labels, onNavigate }: MainNavProps) {
  const pathname = usePathname() || "";

  return (
    <ul className="flex flex-col gap-0.5 text-sm leading-snug">
      {ITEMS.map((item) => {
        const href = `/${locale}/${item}`;
        const isActive = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <li key={item}>
            <Link
              href={href}
              aria-current={isActive ? "page" : undefined}
              onClick={onNavigate}
              className="hover:underline underline-offset-4 decoration-1"
            >
              {labels[item]}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function MainNav({ locale, labels, onNavigate }: MainNavProps) {
  return (
    <nav aria-label="Primary">
      <Suspense
        fallback={
          <ul className="flex flex-col gap-0.5 text-sm leading-snug">
            {ITEMS.map((item) => (
              <li key={item}>
                <Link
                  href={`/${locale}/${item}`}
                  onClick={onNavigate}
                  className="hover:underline underline-offset-4 decoration-1"
                >
                  {labels[item]}
                </Link>
              </li>
            ))}
          </ul>
        }
      >
        <MainNavInner locale={locale} labels={labels} onNavigate={onNavigate} />
      </Suspense>
    </nav>
  );
}
