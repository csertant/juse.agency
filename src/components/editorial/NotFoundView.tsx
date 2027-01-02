import Link from "next/link";
import { getDictionary, type Locale } from "@/lib/i18n";
import { SiteShell } from "@/components/chrome/SiteShell";

interface NotFoundViewProps {
  locale: Locale;
}

export async function NotFoundView({ locale }: NotFoundViewProps) {
  const dict = await getDictionary(locale);

  return (
    <SiteShell locale={locale}>
      <div className="h-full pb-12 md:pb-0 md:mt-[15dvh] md:h-[85dvh] w-full">
        <div className="relative h-full w-full overflow-y-auto no-scrollbar">
          <div className="min-h-full md:min-h-[85dvh] pb-4 md:pb-[20.3dvh] md:pl-4 md:pr-6 grid grid-cols-1 md:grid-cols-8 grid-rows-[auto_auto_1fr] md:grid-rows-[auto_1fr] gap-y-8 md:gap-y-0 md:gap-x-8">
            <h1 className="md:col-start-1 md:col-span-4 md:row-start-1 shrink-0 text-base font-normal leading-snug">
              {dict.errors.notFoundTitle}
            </h1>

            <p className="md:col-start-5 md:col-span-4 md:row-start-1 md:row-span-2 md:pt-0.5 text-xs md:text-sm leading-relaxed">
              {dict.errors.notFoundBody}
            </p>

            <div className="md:col-start-1 md:col-span-4 md:row-start-2 md:mt-6 flex flex-col justify-end">
              <div className="md:sticky md:bottom-[20.3dvh]">
                <Link
                  href={`/${locale}`}
                  className="inline-flex items-center gap-2 w-fit text-sm leading-snug"
                >
                  <span aria-hidden="true">←</span>
                  <span className="link-underline">{dict.errors.backHome}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
