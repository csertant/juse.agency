"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n-shared";
import { Brand } from "./Brand";
import { MainNav } from "./MainNav";
import { ThemeSwitch } from "./ThemeSwitch";
import { LocaleSwitch } from "./LocaleSwitch";
import { CurrencySwitch } from "./CurrencySwitch";

interface MobileMenuProps {
  locale: Locale;
  showCurrencySwitch?: boolean;
  navLabels: {
    work: string;
    catalog: string;
    contact: string;
    about: string;
    menu: string;
    close: string;
    home: string;
  };
  switchLabels: {
    day: string;
    night: string;
    themeGroup: string;
    currencyGroup: string;
    languageGroup: string;
  };
  copyrightHref: string;
  copyrightLabel: string;
}

export function MobileMenu({
  locale,
  showCurrencySwitch,
  navLabels,
  switchLabels,
  copyrightHref,
  copyrightLabel,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-label={navLabels.menu}
        className="md:hidden cursor-pointer border border-line px-2 py-1 text-sm leading-none bg-paper text-ink"
      >
        =
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={navLabels.menu}
          className="fixed inset-0 z-50 flex flex-col justify-between overscroll-contain bg-paper text-ink p-5 md:hidden"
        >
          <div className="flex items-start justify-between">
            <Brand
              locale={locale}
              label={navLabels.home}
              onClick={() => setOpen(false)}
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={navLabels.close}
              className="cursor-pointer border border-line px-2 py-1 text-sm leading-none"
            >
              ×
            </button>
          </div>

          <div className="my-auto">
            <MainNav
              locale={locale}
              labels={navLabels}
              onNavigate={() => setOpen(false)}
            />
          </div>

          <div className="flex items-end justify-between gap-4 border-t border-line pt-4">
            <div className="flex flex-col gap-1">
              {showCurrencySwitch ? (
                <CurrencySwitch groupLabel={switchLabels.currencyGroup} />
              ) : null}
              <ThemeSwitch
                labels={{
                  day: switchLabels.day,
                  night: switchLabels.night,
                  group: switchLabels.themeGroup,
                }}
              />
              <LocaleSwitch
                currentLocale={locale}
                groupLabel={switchLabels.languageGroup}
                onNavigate={() => setOpen(false)}
              />
            </div>
            <a
              href={copyrightHref}
              onClick={() => setOpen(false)}
              className="text-sm hover:underline underline-offset-4 decoration-1"
            >
              © {copyrightLabel}
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
