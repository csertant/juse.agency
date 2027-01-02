"use client";

import { useEffect, useRef, useState } from "react";
import type { LayoutProps } from "sanity";
import {
  MAX_IMAGE_SIZE_MB,
  SQUOOSH_URL,
  formatSizeMb,
  subscribeImageUploadError,
  type ImageUploadRejection,
} from "../lib/imageUploadLimit";

const AUTO_DISMISS_MS = 12_000;
const MAX_VISIBLE_ALERTS = 3;

export function StudioLayoutWithUploadGuard(props: LayoutProps) {
  const [rejections, setRejections] = useState<ImageUploadRejection[]>([]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(
    new Map()
  );

  const dismiss = (id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setRejections((prev) => prev.filter((item) => item.id !== id));
  };

  useEffect(() => {
    const timers = timersRef.current;

    const unsubscribe = subscribeImageUploadError((rejection) => {
      setRejections((prev) => {
        const next = [...prev, rejection];
        if (next.length > MAX_VISIBLE_ALERTS) {
          const evicted = next.slice(0, next.length - MAX_VISIBLE_ALERTS);
          for (const item of evicted) {
            const oldTimer = timers.get(item.id);
            if (oldTimer) {
              clearTimeout(oldTimer);
              timers.delete(item.id);
            }
          }
          return next.slice(next.length - MAX_VISIBLE_ALERTS);
        }
        return next;
      });

      const timer = setTimeout(() => {
        timers.delete(rejection.id);
        setRejections((prev) => prev.filter((item) => item.id !== rejection.id));
      }, AUTO_DISMISS_MS);

      timers.set(rejection.id, timer);
    });

    return () => {
      unsubscribe();
      for (const timer of timers.values()) {
        clearTimeout(timer);
      }
      timers.clear();
    };
  }, []);

  return (
    <>
      {props.renderDefault(props)}
      {rejections.length > 0 && (
        <div
          style={{
            position: "fixed",
            top: 16,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 99999,
            maxWidth: 460,
            width: "calc(100vw - 32px)",
            display: "flex",
            flexDirection: "column",
            gap: 8,
            pointerEvents: "none",
          }}
        >
          {rejections.map((item) => (
            <div
              key={item.id}
              role="alert"
              style={{
                pointerEvents: "auto",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: 12,
                padding: "12px 14px",
                backgroundColor: "#7f1d1d",
                color: "#ffffff",
                border: "1px solid #ef4444",
                borderRadius: 4,
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.35)",
                fontFamily:
                  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                fontSize: 13,
                lineHeight: 1.45,
              }}
            >
              <div>
                <div style={{ fontWeight: 600, marginBottom: 2 }}>
                  Image too large (max {MAX_IMAGE_SIZE_MB} MB)
                </div>
                <div>
                  &ldquo;{item.fileName}&rdquo; is {formatSizeMb(item.sizeBytes)}{" "}
                  MB. Shrink it below {MAX_IMAGE_SIZE_MB} MB at{" "}
                  <a
                    href={SQUOOSH_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#fecaca", textDecoration: "underline" }}
                  >
                    squoosh.app
                  </a>{" "}
                  and upload again.
                </div>
              </div>
              <button
                type="button"
                aria-label="Dismiss"
                onClick={() => dismiss(item.id)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#fecaca",
                  cursor: "pointer",
                  fontSize: 16,
                  lineHeight: 1,
                  padding: "2px 4px",
                  flexShrink: 0,
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
