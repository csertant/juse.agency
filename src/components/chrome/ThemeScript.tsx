"use client";

import { useLayoutEffect } from "react";

const INIT_SCRIPT = `
(function(){
  try {
    var root = document.documentElement;
    var themeMatch = document.cookie.match(/(?:^|; )theme=([^;]*)/);
    if (themeMatch) {
      var t = decodeURIComponent(themeMatch[1]);
      if (t === "day" || t === "night") root.setAttribute("data-theme", t);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      root.setAttribute("data-theme", "night");
    } else {
      root.setAttribute("data-theme", "day");
    }

    var curMatch = document.cookie.match(/(?:^|; )currency=([^;]*)/);
    if (curMatch) {
      var c = decodeURIComponent(curMatch[1]);
      if (c === "huf" || c === "eur") root.setAttribute("data-currency", c);
    }

    if (sessionStorage.getItem("juse:loaded") === "1") {
      root.setAttribute("data-loader-seen", "1");
    }
  } catch (e) {}
})();
`;

function applyRootPreferences() {
  try {
    const root = document.documentElement;
    const themeMatch = document.cookie.match(/(?:^|; )theme=([^;]*)/);
    if (themeMatch) {
      const t = decodeURIComponent(themeMatch[1]);
      if (t === "day" || t === "night") root.setAttribute("data-theme", t);
    } else if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
      root.setAttribute("data-theme", "night");
    } else {
      root.setAttribute("data-theme", "day");
    }

    const curMatch = document.cookie.match(/(?:^|; )currency=([^;]*)/);
    if (curMatch) {
      const c = decodeURIComponent(curMatch[1]);
      if (c === "huf" || c === "eur") root.setAttribute("data-currency", c);
    }

    if (sessionStorage.getItem("juse:loaded") === "1") {
      root.setAttribute("data-loader-seen", "1");
    }
  } catch {
    // ignore storage/cookie access errors
  }
}

export function ThemeScript({ lang }: { lang: string }) {
  useLayoutEffect(() => {
    applyRootPreferences();
  }, [lang]);

  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: INIT_SCRIPT,
      }}
    />
  );
}
