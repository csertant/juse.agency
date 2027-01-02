import Link from "next/link";
import type { Locale } from "@/lib/i18n-shared";

interface BrandProps {
  locale: Locale;
  label: string;
  onClick?: () => void;
}

export function Brand({ locale, label, onClick }: BrandProps) {
  return (
    <Link
      href={`/${locale}`}
      aria-label={label}
      translate="no"
      onClick={onClick}
      className="font-brand inline-block leading-[0.88] tracking-tight text-[2.25rem] md:text-[length:min(clamp(2.25rem,3.2vw,3.5rem),5.8dvh)] text-ink select-none"
    >
      <span className="block">juse</span>
      <span className="block">.agency</span>
    </Link>
  );
}
