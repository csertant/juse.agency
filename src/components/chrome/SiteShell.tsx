import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { getSettings } from "@/lib/content";
import { Brand } from "./Brand";
import { MainNav } from "./MainNav";
import { ThemeSwitch } from "./ThemeSwitch";
import { LocaleSwitch } from "./LocaleSwitch";
import { CurrencySwitch } from "./CurrencySwitch";
import { CornerActions } from "./CornerActions";
import { MobileMenu } from "./MobileMenu";

interface SiteShellProps {
  locale: Locale;
  secondary?: React.ReactNode;
  showCurrencySwitch?: boolean;
  hideSidebarNav?: boolean;
  hideSwitches?: boolean;
  children: React.ReactNode;
}

export async function SiteShell({
  locale,
  secondary,
  showCurrencySwitch = false,
  hideSidebarNav = false,
  hideSwitches = false,
  children,
}: SiteShellProps) {
  const [dict, settings] = await Promise.all([
    getDictionary(locale),
    getSettings(),
  ]);

  return (
    <div className="min-h-dvh w-full bg-paper text-ink">
      {/* Mobile top bar */}
      <header className="flex items-start justify-between px-4 pt-4 pb-3 md:hidden">
        <Brand locale={locale} label={dict.nav.home} />
        <MobileMenu
          locale={locale}
          showCurrencySwitch={showCurrencySwitch}
          navLabels={dict.nav}
          switchLabels={dict.switches}
          copyrightHref={`/${locale}/legal/copyright`}
          copyrightLabel={dict.actions.copyright}
        />
      </header>

      {/* Desktop 12-column editorial grid */}
      <div className="grid min-h-dvh grid-cols-1 md:grid-cols-12">
        {/* Left sidebar (cols 1-2) */}
        <aside className="hidden md:flex md:col-span-2 flex-col justify-between px-5 pt-5 pb-14 sticky top-0 h-dvh">
          <div>
            <Brand locale={locale} label={dict.nav.home} />
            {hideSidebarNav ? null : (
              <div className="mt-12">
                <MainNav locale={locale} labels={dict.nav} />
              </div>
            )}
          </div>

          {hideSwitches ? (
            <div />
          ) : (
            <div className="flex flex-col gap-0.5">
              {showCurrencySwitch ? (
                <CurrencySwitch groupLabel={dict.switches.currencyGroup} />
              ) : null}
              <ThemeSwitch
                labels={{
                  day: dict.switches.day,
                  night: dict.switches.night,
                  group: dict.switches.themeGroup,
                }}
              />
              <LocaleSwitch
                currentLocale={locale}
                groupLabel={dict.switches.languageGroup}
              />
            </div>
          )}
        </aside>

        {/* Secondary right-aligned list/filter column (cols 3-4) */}
        {secondary ? (
          <aside className="px-4 pb-4 md:px-0 md:pr-5 md:pt-[15vh] md:col-span-2 md:text-right">
            {secondary}
          </aside>
        ) : null}

        {/* Main area (cols 5-12) */}
        <main
          className={`px-4 pb-16 md:px-0 md:pt-[15vh] ${
            secondary ? "md:col-span-8" : "md:col-start-5 md:col-span-8"
          }`}
        >
          {children}
        </main>
      </div>

      {/* Fixed bottom-right corner actions (© and @) */}
      <div className="fixed bottom-4 right-5 z-30">
        <CornerActions
          locale={locale}
          email={settings.email}
          labels={{
            copyright: dict.actions.copyright,
            copyEmail: dict.actions.copyEmail,
            copied: dict.actions.copied,
          }}
        />
      </div>
    </div>
  );
}
