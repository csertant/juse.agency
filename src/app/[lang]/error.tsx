"use client";

import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-dvh flex-col items-start justify-center gap-4 bg-paper p-8 text-ink">
      <h1 className="text-base font-normal">something went wrong</h1>
      <p className="text-sm">an unexpected error occurred.</p>
      <button
        type="button"
        onClick={reset}
        className="cursor-pointer border border-line px-3 py-1 text-sm hover:underline underline-offset-4 decoration-1"
      >
        try again
      </button>
    </div>
  );
}
