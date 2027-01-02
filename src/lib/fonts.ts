import { DotGothic16, Tiny5 } from "next/font/google";

export const dotGothic = DotGothic16({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-dotgothic",
  display: "swap",
});

export const tiny5 = Tiny5({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-tiny5",
  display: "swap",
});
