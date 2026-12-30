"use client";

import { useEffect, useRef } from "react";

interface DetailsSheetProps {
  gallery: React.ReactNode;
  title: string;
  attributes: React.ReactNode;
  description: string[];
  extraAfterAttributes?: React.ReactNode;
  openDetailsLabel: string;
}

export function DetailsSheet({
  gallery,
  title,
  attributes,
  description,
  extraAfterAttributes,
  openDetailsLabel,
}: DetailsSheetProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const detailsRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let raf = 0;
    const updateHeight = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const maxScroll = Math.max(window.innerHeight * 0.45, 260);
        const t = Math.min(1, Math.max(0, y / maxScroll));
        const isDesktop = window.innerWidth >= 768;
        const maxH = isDesktop ? Math.min(window.innerHeight * 0.62, 620) : Math.min(window.innerHeight * 0.56, 460);
        const minH = isDesktop ? Math.min(window.innerHeight * 0.36, 360) : Math.min(window.innerHeight * 0.30, 260);
        const current = Math.round(maxH - (maxH - minH) * t);
        el.style.setProperty("--gallery-h", `${current}px`);
      });
    };

    updateHeight();
    window.addEventListener("scroll", updateHeight, { passive: true });
    window.addEventListener("resize", updateHeight, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", updateHeight);
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  const scrollToDetails = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    detailsRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div ref={containerRef} className="w-full">
      {/* Sticky gallery that shrinks as the user scrolls down */}
      <div className="sticky top-0 z-10 bg-paper md:pt-4 pb-3">{gallery}</div>

      {/* Bottom `&` hint button to slide details up */}
      <div className="mt-2 mb-6">
        <button
          type="button"
          onClick={scrollToDetails}
          aria-label={openDetailsLabel}
          className="cursor-pointer text-sm hover:underline underline-offset-4 decoration-1"
        >
          &amp;
        </button>
      </div>

      {/* Scroll-revealed details section */}
      <section
        ref={detailsRef}
        className="min-h-[65dvh] pt-4 pb-24 pr-0 md:pr-5 grid grid-cols-1 md:grid-cols-8 gap-y-8 md:gap-x-6 items-start"
      >
        <div className="md:col-span-4 flex flex-col gap-10">
          <h1 className="text-base font-normal leading-snug">{title}</h1>
          <div>
            {attributes}
            {extraAfterAttributes}
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col gap-4 text-xs md:text-sm leading-relaxed">
          {description.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </section>
    </div>
  );
}
