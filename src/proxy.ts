import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { match } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";
import { hasLocale, LOCALES, type Locale } from "@/lib/i18n-shared";

const DEFAULT_LOCALE: Locale = "en";
const LOCALE_COOKIE = "locale";
const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function getPreferredLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  if (cookieLocale && hasLocale(cookieLocale)) {
    return cookieLocale;
  }

  const acceptLanguage = request.headers.get("accept-language");
  if (!acceptLanguage) return DEFAULT_LOCALE;

  try {
    const languages = new Negotiator({
      headers: { "accept-language": acceptLanguage },
    }).languages();
    const matched = match(languages, [...LOCALES], DEFAULT_LOCALE);
    return hasLocale(matched) ? matched : DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}

function getPathLocale(pathname: string): Locale | null {
  const segment = pathname.split("/")[1];
  return segment && hasLocale(segment) ? segment : null;
}

function isPrefetchOrRscRequest(request: NextRequest): boolean {
  return (
    request.headers.has("next-router-prefetch") ||
    request.headers.has("rsc") ||
    request.headers.get("purpose") === "prefetch" ||
    Boolean(request.headers.get("sec-purpose")?.includes("prefetch"))
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const pathLocale = getPathLocale(pathname);

  if (pathLocale) {
    if (
      !isPrefetchOrRscRequest(request) &&
      request.cookies.get(LOCALE_COOKIE)?.value !== pathLocale
    ) {
      const response = NextResponse.next();
      response.cookies.set(LOCALE_COOKIE, pathLocale, {
        path: "/",
        maxAge: LOCALE_COOKIE_MAX_AGE,
        sameSite: "lax",
      });
      return response;
    }
    return;
  }

  const locale = getPreferredLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|studio|.*\\..*).*)"],
};
