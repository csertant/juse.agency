"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import type { Locale } from "@/lib/i18n-shared";

interface CornerActionsProps {
  locale: Locale;
  email: string;
  labels: {
    copyright: string;
    copyEmail: string;
    copied: string;
  };
}

function CopyrightLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  const pathname = usePathname() || "";
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      aria-label={label}
      aria-current={isActive ? "page" : undefined}
      className="inline-flex items-center justify-center hover:underline underline-offset-4 decoration-1"
    >
      ©
    </Link>
  );
}

export function CornerActions({ locale, email, labels }: CornerActionsProps) {
  const [copied, setCopied] = useState(false);

  const copyrightHref = `/${locale}/legal/copyright`;

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
        return;
      }
      throw new Error("Clipboard unavailable");
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="flex items-center gap-9 text-lg leading-none">
      <span
        role="status"
        aria-live="polite"
        className={`pointer-events-none text-xs leading-none transition-opacity duration-150 ${
          copied ? "opacity-100" : "opacity-0"
        }`}
      >
        {copied ? labels.copied : ""}
      </span>
      <Suspense
        fallback={
          <Link
            href={copyrightHref}
            aria-label={labels.copyright}
            className="inline-flex items-center justify-center hover:underline underline-offset-4 decoration-1"
          >
            ©
          </Link>
        }
      >
        <CopyrightLink href={copyrightHref} label={labels.copyright} />
      </Suspense>
      <button
        type="button"
        onClick={handleCopyEmail}
        aria-label={labels.copyEmail}
        title={email}
        className="cursor-pointer inline-flex items-center justify-center hover:underline underline-offset-4 decoration-1"
      >
        @
      </button>
    </div>
  );
}
