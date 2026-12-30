import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";
import { getFeaturedProject, getSettings } from "@/lib/content";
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
  const [dict, settings, featuredProject] = await Promise.all([
    getDictionary(locale),
    getSettings(),
    getFeaturedProject(),
  ]);

  const workHref = featuredProject
    ? `/${locale}/work/${featuredProject.slug}`
    : `/${locale}/work`;

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-paper text-ink flex flex-col md:block">
      {/* Mobile top bar */}
      <header className="flex shrink-0 items-start justify-between px-4 pt-4 pb-3 md:hidden">
        <Brand locale={locale} label={dict.nav.home} />
        <MobileMenu
          locale={locale}
          workHref={workHref}
          showCurrencySwitch={showCurrencySwitch}
          navLabels={dict.nav}
          switchLabels={dict.switches}
          copyrightHref={`/${locale}/legal/copyright`}
          copyrightLabel={dict.actions.copyright}
        />
      </header>

      {/* Desktop fixed left brand & navigation (never scrolls) */}
      <div className="hidden md:block fixed left-[1.6vw] top-[2.3dvh] z-20">
        <Brand locale={locale} label={dict.nav.home} />
      </div>

      {hideSidebarNav ? null : (
        <div className="hidden md:block fixed left-[1.6vw] top-[15.8dvh] z-20">
          <MainNav locale={locale} workHref={workHref} labels={dict.nav} />
        </div>
      )}

      {/* Desktop bottom-left switches aligned with gallery bottom (y ≈ 79.7dvh => bottom: 20.3dvh) */}
      {hideSwitches ? null : (
        <div className="hidden md:flex fixed left-[1.6vw] bottom-[20.3dvh] z-20 flex-col gap-0.5">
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

      {/* Secondary right-aligned list/filter column (internally scrollable only) */}
      {secondary ? (
        <aside className="shrink-0 px-4 pb-3 overflow-x-auto no-scrollbar md:overflow-x-visible md:px-0 md:pb-0 md:fixed md:right-[68.8vw] md:top-[15.8dvh] md:w-[15vw] md:max-h-[64dvh] md:overflow-y-auto md:no-scrollbar md:text-right z-20">
          {secondary}
        </aside>
      ) : null}

      {/* Main area — locked to viewport height on desktop (33vw..100vw) */}
      <main className="flex-1 min-h-0 relative px-4 md:px-0 md:fixed md:left-[33vw] md:right-0 md:top-0 md:bottom-0 md:h-dvh">
        {children}
      </main>

      {/* Fixed bottom-right corner actions (© and @) */}
      <div className="fixed bottom-[2.6dvh] right-[2.5vw] z-30">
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
