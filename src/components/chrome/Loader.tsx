"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "juse:loaded";
const DEFAULT_BARS = 160;

interface LoaderProps {
  label: string;
}

export function Loader({ label }: LoaderProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [totalBars, setTotalBars] = useState(DEFAULT_BARS);

  useEffect(() => {
    const computeBars = () =>
      Math.max(80, Math.floor(window.innerWidth / 8.5));
    const rafBars = requestAnimationFrame(() => setTotalBars(computeBars()));
    const onResize = () => setTotalBars(computeBars());
    window.addEventListener("resize", onResize, { passive: true });

    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") {
        const raf = requestAnimationFrame(() => setVisible(false));
        return () => {
          cancelAnimationFrame(rafBars);
          cancelAnimationFrame(raf);
          window.removeEventListener("resize", onResize);
        };
      }
    } catch {
      // sessionStorage might be disabled
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // ignore
      }
      document.documentElement.setAttribute("data-loader-seen", "1");
      const raf = requestAnimationFrame(() => {
        setProgress(100);
        setVisible(false);
      });
      return () => {
        cancelAnimationFrame(rafBars);
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
      };
    }

    let cancelled = false;
    let fontsReady = false;
    let mediaReady = false;

    const finish = () => {
      if (cancelled) return;
      setProgress(100);
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // ignore
      }
      document.documentElement.setAttribute("data-loader-seen", "1");
      window.setTimeout(() => {
        if (!cancelled) setVisible(false);
      }, 120);
    };

    document.fonts.ready.then(() => {
      fontsReady = true;
    });

    const firstImg = document.querySelector<HTMLImageElement>("main img");
    if (!firstImg || firstImg.complete) {
      mediaReady = true;
    } else {
      const done = () => {
        mediaReady = true;
      };
      firstImg.addEventListener("load", done, { once: true });
      firstImg.addEventListener("error", done, { once: true });
    }

    const start = performance.now();
    const minDuration = 450;
    const maxDuration = 1600;

    let rafId = 0;
    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - start;
      const target =
        fontsReady && mediaReady
          ? Math.min(100, Math.round((elapsed / minDuration) * 100))
          : Math.min(88, Math.round((elapsed / maxDuration) * 90));

      setProgress((prev) => Math.max(prev, target));

      if (
        (fontsReady && mediaReady && elapsed >= minDuration) ||
        elapsed >= maxDuration
      ) {
        finish();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafBars);
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  if (!visible) return null;

  const filled = Math.round((progress / 100) * totalBars);
  const remaining = Math.max(0, totalBars - filled - 1);
  const bar =
    progress >= 100
      ? "/".repeat(totalBars)
      : `${"/".repeat(filled)}|${"\\".repeat(remaining)}`;

  return (
    <div
      data-loader-overlay=""
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
      className="fixed inset-0 z-100 flex flex-col justify-center bg-paper text-ink select-none overflow-hidden"
    >
      <div className="w-full overflow-hidden whitespace-nowrap font-sans text-sm leading-none tracking-tight">
        {bar}
      </div>
      <div className="mt-1 flex items-center justify-between px-1 text-sm leading-none tabular-nums">
        <span>{progress}</span>
        <span>%</span>
      </div>
    </div>
  );
}
