import { Fredoka, Inter } from "next/font/google";

export const headingFont = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
});

export const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});