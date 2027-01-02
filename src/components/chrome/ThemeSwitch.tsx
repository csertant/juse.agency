"use client";

import { useLayoutEffect, useState } from "react";

type Theme = "day" | "night";

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "day";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "night"
    : "day";
}

function resolveTheme(): Theme {
  const saved = readCookie("theme");
  if (saved === "day" || saved === "night") return saved;
  return getSystemTheme();
}

interface ThemeSwitchProps {
  labels: {
    day: string;
    night: string;
    group: string;
  };
}

export function ThemeSwitch({ labels }: ThemeSwitchProps) {
  const [theme, setTheme] = useState<Theme>("day");

  useLayoutEffect(() => {
    const initial = resolveTheme();
    document.documentElement.setAttribute("data-theme", initial);
    // Sync client state after hydration so active underline reflects cookie/OS
    const frame = requestAnimationFrame(() => setTheme(initial));

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (event: MediaQueryListEvent) => {
      if (readCookie("theme")) return;
      const next: Theme = event.matches ? "night" : "day";
      document.documentElement.setAttribute("data-theme", next);
      setTheme(next);
    };
    mq.addEventListener("change", onSystemChange);

    return () => {
      cancelAnimationFrame(frame);
      mq.removeEventListener("change", onSystemChange);
    };
  }, []);

  function selectTheme(next: Theme) {
    document.documentElement.setAttribute("data-theme", next);
    document.cookie = `theme=${encodeURIComponent(next)}; path=/; max-age=31536000; SameSite=Lax`;
    setTheme(next);
  }

  return (
    <div
      role="group"
      aria-label={labels.group}
      className="flex items-center gap-2 text-sm"
    >
      <button
        type="button"
        aria-pressed={theme === "day"}
        onClick={() => selectTheme("day")}
        className="cursor-pointer hover:underline underline-offset-4 decoration-1"
      >
        {labels.day}
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        aria-pressed={theme === "night"}
        onClick={() => selectTheme("night")}
        className="cursor-pointer hover:underline underline-offset-4 decoration-1"
      >
        {labels.night}
      </button>
    </div>
  );
}
