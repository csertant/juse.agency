"use client";

import {
  createContext,
  use,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import type { MediaItem } from "@/lib/content/types";
import { pickLocalized, type Locale } from "@/lib/i18n-shared";

interface GalleryContextValue {
  items: MediaItem[];
  locale: Locale;
  activeIndex: number;
  count: number;
  goTo: (index: number) => void;
  prev: () => void;
  next: () => void;
  trackRef: React.RefObject<HTMLDivElement | null>;
}

const GalleryContext = createContext<GalleryContextValue | null>(null);

function useGallery() {
  const ctx = use(GalleryContext);
  if (!ctx) throw new Error("Gallery.* must be used inside Gallery.Root");
  return ctx;
}

function getEmbedSrc(raw: string): string {
  try {
    const url = new URL(raw);
    if (url.hostname.includes("vimeo.com")) {
      const id = url.pathname.split("/").filter(Boolean).pop();
      if (id) return `https://player.vimeo.com/video/${id}?dnt=1`;
    }
    if (url.hostname.includes("youtube.com")) {
      const id = url.searchParams.get("v");
      if (id) return `https://www.youtube-nocookie.com/embed/${id}`;
    }
    if (url.hostname.includes("youtu.be")) {
      const id = url.pathname.split("/").filter(Boolean).pop();
      if (id) return `https://www.youtube-nocookie.com/embed/${id}`;
    }
  } catch {
    // fall through
  }
  return raw;
}

function VideoSlide({
  item,
  alt,
  isActive,
}: {
  item: MediaItem;
  alt: string;
  isActive: boolean;
}) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!isActive) {
      el.pause();
      return;
    }
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.play().catch(() => { });
          } else {
            el.pause();
          }
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.pause();
    };
  }, [isActive]);

  return (
    <video
      ref={ref}
      src={item.src}
      poster={item.poster}
      aria-label={alt}
      muted
      playsInline
      loop
      preload="metadata"
      className="h-full w-full object-cover"
    />
  );
}

interface GalleryRootProps {
  items: MediaItem[];
  locale: Locale;
  label: string;
  children: React.ReactNode;
  className?: string;
}

export function GalleryRoot({
  items,
  locale,
  label,
  children,
  className = "",
}: GalleryRootProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const activeIndexRef = useRef(0);
  const programmaticTargetRef = useRef<number | null>(null);
  const scrollLockTimerRef = useRef<number | null>(null);

  const count = items.length;

  const clearProgrammaticLock = useCallback(() => {
    programmaticTargetRef.current = null;
    if (scrollLockTimerRef.current !== null) {
      window.clearTimeout(scrollLockTimerRef.current);
      scrollLockTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (scrollLockTimerRef.current !== null) {
        window.clearTimeout(scrollLockTimerRef.current);
        scrollLockTimerRef.current = null;
      }
    };
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, count - 1));
      activeIndexRef.current = clamped;
      setActiveIndex(clamped);
      const track = trackRef.current;
      if (!track) return;
      const target = track.children[clamped] as HTMLElement | undefined;
      if (!target) return;

      const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
      const targetLeft = Math.min(target.offsetLeft, maxScrollLeft);

      if (Math.abs(track.scrollLeft - targetLeft) < 1) {
        clearProgrammaticLock();
        return;
      }

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) {
        clearProgrammaticLock();
        track.scrollTo({ left: targetLeft, behavior: "auto" });
        return;
      }

      programmaticTargetRef.current = targetLeft;
      if (scrollLockTimerRef.current !== null) {
        window.clearTimeout(scrollLockTimerRef.current);
      }
      scrollLockTimerRef.current = window.setTimeout(
        clearProgrammaticLock,
        900
      );
      track.scrollTo({ left: targetLeft, behavior: "smooth" });
    },
    [count, clearProgrammaticLock]
  );

  const prev = useCallback(() => goTo(activeIndexRef.current - 1), [goTo]);
  const next = useCallback(() => goTo(activeIndexRef.current + 1), [goTo]);

  // Sync activeIndex when user scrolls/swipes horizontally
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;

    const syncActiveFromScroll = () => {
      const slides = Array.from(track.children) as HTMLElement[];
      if (!slides.length) return;
      const left = track.scrollLeft;
      const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
      let closest = 0;
      let minDist = Infinity;
      for (let i = 0; i < Math.min(items.length, slides.length); i++) {
        const slideLeft = Math.min(slides[i].offsetLeft, maxScrollLeft);
        const dist = Math.abs(slideLeft - left);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      }
      activeIndexRef.current = closest;
      setActiveIndex((prev) => (prev === closest ? prev : closest));
    };

    const handleScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (programmaticTargetRef.current !== null) {
          if (Math.abs(track.scrollLeft - programmaticTargetRef.current) <= 2) {
            clearProgrammaticLock();
          }
          return;
        }
        syncActiveFromScroll();
      });
    };

    const handleScrollEnd = () => {
      if (programmaticTargetRef.current !== null) {
        if (Math.abs(track.scrollLeft - programmaticTargetRef.current) <= 4) {
          clearProgrammaticLock();
        }
        return;
      }
      syncActiveFromScroll();
    };

    const handleManualInterrupt = () => {
      clearProgrammaticLock();
    };

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) > 0) {
        clearProgrammaticLock();
      }
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    track.addEventListener("scrollend", handleScrollEnd, { passive: true });
    track.addEventListener("touchstart", handleManualInterrupt, {
      passive: true,
    });
    track.addEventListener("pointerdown", handleManualInterrupt, {
      passive: true,
    });
    track.addEventListener("wheel", handleWheel, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      clearProgrammaticLock();
      track.removeEventListener("scroll", handleScroll);
      track.removeEventListener("scrollend", handleScrollEnd);
      track.removeEventListener("touchstart", handleManualInterrupt);
      track.removeEventListener("pointerdown", handleManualInterrupt);
      track.removeEventListener("wheel", handleWheel);
    };
  }, [items.length, clearProgrammaticLock]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    }
  };

  return (
    <GalleryContext
      value={{
        items,
        locale,
        activeIndex,
        count,
        goTo,
        prev,
        next,
        trackRef,
      }}
    >
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className={`flex h-full flex-col md:block focus-visible:outline-1 focus-visible:outline-line focus-visible:outline-offset-2 ${className}`}
      >
        {children}
      </div>
    </GalleryContext>
  );
}

interface GalleryTrackProps {
  className?: string;
}

export function GalleryTrack({ className = "" }: GalleryTrackProps) {
  const { items, locale, activeIndex, trackRef } = useGallery();
  const lastAspectRatio = items[items.length - 1]?.aspectRatio ?? 1;

  return (
    <div className="min-h-0 flex-1 w-full @container-size md:flex-none md:h-[64.7dvh] md:@container-normal">
      <div
        ref={trackRef}
        style={{ "--last-aspect": lastAspectRatio } as React.CSSProperties}
        className={`[--gallery-h:100cqh] md:[--gallery-h:64.7dvh] flex h-full w-full overflow-x-auto snap-x snap-mandatory no-scrollbar ${className}`}
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          const alt = pickLocalized(item.alt, locale, item.alt.en);
          const isSvg = item.src.toLowerCase().endsWith(".svg");

          return (
            <div
              key={item.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} / ${items.length}`}
              style={{ aspectRatio: `${item.aspectRatio}` }}
              className="relative h-full shrink-0 snap-start border-t border-b border-l border-line bg-paper overflow-hidden max-w-[92%]"
            >
              <div
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-300 ease-out motion-reduce:transition-none ${isActive ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
              >
                {item.kind === "video" ? (
                  <VideoSlide item={item} alt={alt} isActive={isActive} />
                ) : item.kind === "embed" ? (
                  isActive ? (
                    <iframe
                      src={getEmbedSrc(item.src)}
                      title={alt}
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  ) : null
                ) : (
                  <Image
                    src={item.src}
                    alt={alt}
                    fill
                    preload={idx === 0}
                    loading={
                      idx === 0
                        ? undefined
                        : Math.abs(idx - activeIndex) <= 2
                          ? "eager"
                          : "lazy"
                    }
                    unoptimized={isSvg}
                    sizes="(max-width: 768px) 92vw, 60vw"
                    placeholder={item.blurDataURL ? "blur" : "empty"}
                    blurDataURL={item.blurDataURL}
                    className="object-cover"
                  />
                )}
              </div>
            </div>
          );
        })}

        {/* Trailing empty outline frame extending flush to the right viewport edge */}
        <div
          aria-hidden="true"
          style={{
            minWidth:
              items.length > 0
                ? "calc(100% - min(92%, calc(var(--gallery-h) * var(--last-aspect))))"
                : "100%",
          }}
          className="h-full flex-1 shrink-0 border-t border-b border-l border-line bg-paper"
        />
      </div>
    </div>
  );
}

interface GalleryControlsProps {
  labels: {
    prev: string;
    first: string;
    next: string;
  };
  className?: string;
}

export function GalleryControls({
  labels,
  className = "",
}: GalleryControlsProps) {
  const { activeIndex, count, prev, next, goTo } = useGallery();
  if (count <= 1) return null;

  return (
    <div
      className={`mt-4 shrink-0 md:pl-3 flex items-center gap-7 text-base leading-none select-none ${className}`}
    >
      <button
        type="button"
        onClick={prev}
        aria-label={labels.prev}
        disabled={activeIndex === 0}
        className="cursor-pointer disabled:cursor-default enabled:hover:underline underline-offset-4 decoration-1"
      >
        ←
      </button>

      <button
        type="button"
        onClick={() => goTo(0)}
        aria-label={labels.first}
        disabled={activeIndex === 0}
        className="cursor-pointer disabled:cursor-default enabled:hover:underline underline-offset-4 decoration-1"
      >
        ~
      </button>

      <button
        type="button"
        onClick={next}
        aria-label={labels.next}
        disabled={activeIndex >= count - 1}
        className="cursor-pointer disabled:cursor-default enabled:hover:underline underline-offset-4 decoration-1"
      >
        →
      </button>
    </div>
  );
}

interface GalleryTitleProps {
  children: React.ReactNode;
  className?: string;
}

export function GalleryTitle({ children, className = "" }: GalleryTitleProps) {
  return (
    <div className={`mt-3 shrink-0 md:pl-3 text-base leading-snug ${className}`}>
      {children}
    </div>
  );
}
