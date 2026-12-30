import Link from "next/link";
import { getCurrentLocale, getDictionary } from "@/lib/i18n";
import { SiteShell } from "@/components/chrome/SiteShell";

export default async function NotFound() {
  const locale = await getCurrentLocale();
  const dict = await getDictionary(locale);

  return (
    <SiteShell locale={locale}>
      <div className="flex h-full flex-col justify-center gap-4">
        <h1 className="text-base font-normal">{dict.errors.notFoundTitle}</h1>
        <p className="text-sm">{dict.errors.notFoundBody}</p>
        <Link href={`/${locale}`} className="w-fit text-sm link-underline">
          {dict.errors.backHome}
        </Link>
      </div>
    </SiteShell>
  );
}
