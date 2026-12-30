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

function VideoSlide({ item, alt }: { item: MediaItem; alt: string }) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.play().catch(() => {});
          } else {
            el.pause();
          }
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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

  const count = items.length;

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, count - 1));
      setActiveIndex(clamped);
      const track = trackRef.current;
      if (!track) return;
      const target = track.children[clamped] as HTMLElement | undefined;
      if (target) {
        const reducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        track.scrollTo({
          left: target.offsetLeft,
          behavior: reducedMotion ? "auto" : "smooth",
        });
      }
    },
    [count]
  );

  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  // Preload the next image slide in the background so switching feels instant
  useEffect(() => {
    const nextItem = items[activeIndex + 1];
    if (!nextItem || nextItem.kind !== "image") return;
    const preloader = new window.Image();
    preloader.src = nextItem.src;
  }, [activeIndex, items]);

  // Sync activeIndex when user scrolls/swipes horizontally
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;

    const handleScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const slides = Array.from(track.children) as HTMLElement[];
        if (!slides.length) return;
        const left = track.scrollLeft;
        let closest = 0;
        let minDist = Infinity;
        for (let i = 0; i < Math.min(items.length, slides.length); i++) {
          const dist = Math.abs(slides[i].offsetLeft - left);
          if (dist < minDist) {
            minDist = dist;
            closest = i;
          }
        }
        setActiveIndex(closest);
      });
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("scroll", handleScroll);
    };
  }, [items.length]);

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
        className={`focus-visible:outline-1 focus-visible:outline-line focus-visible:outline-offset-2 ${className}`}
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

  return (
    <div
      ref={trackRef}
      className={`flex w-full overflow-x-auto snap-x snap-mandatory no-scrollbar h-[54dvh] md:h-[64.7dvh] ${className}`}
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
            className={`relative h-full shrink-0 snap-start bg-paper overflow-hidden max-w-[92%] md:max-w-[92%] ${
              isActive
                ? ""
                : "border-t border-b border-l border-line"
            }`}
          >
            {isActive ? (
              item.kind === "video" ? (
                <VideoSlide item={item} alt={alt} />
              ) : item.kind === "embed" ? (
                <iframe
                  src={getEmbedSrc(item.src)}
                  title={alt}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <Image
                  src={item.src}
                  alt={alt}
                  fill
                  preload={idx === 0}
                  unoptimized={isSvg}
                  sizes="(max-width: 768px) 92vw, 60vw"
                  placeholder={item.blurDataURL ? "blur" : "empty"}
                  blurDataURL={item.blurDataURL}
                  className="object-cover"
                />
              )
            ) : (
              // Empty 1px-bordered outline for peeking next/previous items (per Figma)
              <div className="h-full w-full bg-paper" aria-hidden="true" />
            )}
          </div>
        );
      })}

      {/* Trailing empty outline frame extending flush to the right viewport edge */}
      <div
        aria-hidden="true"
        className="h-full min-w-[20%] flex-1 border-t border-b border-l border-line bg-paper"
      />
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
      className={`mt-4 pl-1 md:pl-3 flex items-center gap-7 text-base leading-none select-none ${className}`}
    >
      {activeIndex > 0 ? (
        <button
          type="button"
          onClick={prev}
          aria-label={labels.prev}
          className="cursor-pointer hover:underline underline-offset-4 decoration-1"
        >
          ←
        </button>
      ) : null}

      <button
        type="button"
        onClick={() => goTo(0)}
        aria-label={labels.first}
        disabled={activeIndex === 0}
        className="cursor-pointer disabled:cursor-default hover:underline underline-offset-4 decoration-1"
      >
        ~
      </button>

      {activeIndex < count - 1 ? (
        <button
          type="button"
          onClick={next}
          aria-label={labels.next}
          className="cursor-pointer hover:underline underline-offset-4 decoration-1"
        >
          →
        </button>
      ) : null}
    </div>
  );
}

interface GalleryTitleProps {
  children: React.ReactNode;
  className?: string;
}

export function GalleryTitle({ children, className = "" }: GalleryTitleProps) {
  return (
    <div className={`mt-3 pl-1 md:pl-3 text-base leading-snug ${className}`}>
      {children}
    </div>
  );
}
