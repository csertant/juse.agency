"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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

export function CornerActions({ locale, email, labels }: CornerActionsProps) {
  const pathname = usePathname() || "";
  const [copied, setCopied] = useState(false);

  const copyrightHref = `/${locale}/legal/copyright`;
  const isCopyrightActive = pathname === copyrightHref;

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
      <Link
        href={copyrightHref}
        aria-label={labels.copyright}
        aria-current={isCopyrightActive ? "page" : undefined}
        className="inline-flex items-center justify-center hover:underline underline-offset-4 decoration-1"
      >
        ©
      </Link>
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
