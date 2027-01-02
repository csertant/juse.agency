"use client";

import { useEffect, useRef, useState } from "react";

interface DetailsSheetProps {
  gallery: React.ReactNode;
  title: string;
  attributes: React.ReactNode;
  description: string[];
  openDetailsLabel: string;
}

export function DetailsSheet({
  gallery,
  title,
  attributes,
  description,
  openDetailsLabel,
}: DetailsSheetProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollTop = 0;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrolled(scroller.scrollTop > 20);
      });
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener("scroll", onScroll);
    };
  }, [title]);

  const openDetails = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    scroller.scrollTo({
      top: scroller.clientHeight,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div
      ref={scrollerRef}
      className="relative h-full md:mt-[15dvh] md:h-[85dvh] w-full overflow-y-auto no-scrollbar"
    >
      {/* Stationary gallery: never scrolls vertically, simply gets covered by the details panel */}
      <div className="sticky top-0 z-0 h-full w-full flex flex-col pb-12 md:pb-0">
        {gallery}
      </div>

      {/* Sliding opaque details panel rising up over the gallery */}
      <section className="relative z-10 -mt-12 md:-mt-14 bg-paper">
        {/* Bottom-peeking `&` handle strip aligned with bottom-right © / @ */}
        <div className="h-12 md:h-14 flex items-end pb-4 md:items-center md:pb-0 md:pl-3">
          <button
            type="button"
            onClick={openDetails}
            aria-label={openDetailsLabel}
            tabIndex={scrolled ? -1 : 0}
            className={`cursor-pointer text-sm leading-none hover:underline underline-offset-4 decoration-1 transition-opacity duration-150 ${
              scrolled ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            &amp;
          </button>
        </div>

        {/* Details body covering the stationary gallery */}
        <div className="min-h-[85dvh] pb-16 md:pb-[20.3dvh] md:pl-4 md:pr-6 grid grid-cols-1 md:grid-cols-8 gap-y-10 md:gap-x-8">
          <div className="md:col-span-4 flex flex-col">
            <h1 className="shrink-0 text-base font-normal leading-snug">{title}</h1>
            <div className="mt-16 md:mt-6 flex-1 flex flex-col justify-end">
              <div className="md:sticky md:bottom-[20.3dvh]">{attributes}</div>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-5 pt-0.5 text-xs md:text-sm leading-relaxed">
            {description.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
