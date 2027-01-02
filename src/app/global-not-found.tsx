import type { Metadata } from "next";
import { dotGothic, tiny5 } from "@/lib/fonts";
import { ThemeScript } from "@/components/chrome/ThemeScript";
import { NotFoundView } from "@/components/editorial/NotFoundView";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 - not found — juse.agency",
  description:
    "the page you are looking for does not exist — it may have been moved, removed, or the address may have been mistyped.",
};

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      data-theme="day"
      data-currency="eur"
      suppressHydrationWarning
      className={`${dotGothic.variable} ${tiny5.variable}`}
    >
      <head>
        <ThemeScript lang="en" />
      </head>
      <body className="min-h-dvh bg-paper text-ink font-sans">
        <NotFoundView locale="en" />
      </body>
    </html>
  );
}
