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
  workHref?: string;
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
}

const MENU_BUTTON_CLASS =
  "inline-flex h-11 min-w-11 cursor-pointer items-center justify-end text-[2rem] leading-none text-ink hover:underline underline-offset-4 decoration-1";

export function MobileMenu({
  locale,
  workHref,
  showCurrencySwitch,
  navLabels,
  switchLabels,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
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
        className={`md:hidden bg-paper ${MENU_BUTTON_CLASS}`}
      >
        =
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={navLabels.menu}
          className="fixed inset-0 z-50 flex flex-col justify-between overscroll-contain bg-paper text-ink p-4 md:hidden"
        >
          <div className="flex shrink-0 items-center justify-between">
            <Brand
              locale={locale}
              label={navLabels.home}
              onClick={() => setOpen(false)}
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={navLabels.close}
              className={MENU_BUTTON_CLASS}
            >
              ×
            </button>
          </div>

          <div className="my-auto">
            <MainNav
              locale={locale}
              workHref={workHref}
              labels={navLabels}
              onNavigate={() => setOpen(false)}
            />
          </div>

          <div className="flex flex-col gap-0.5 pt-4">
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
        </div>
      ) : null}
    </>
  );
}
