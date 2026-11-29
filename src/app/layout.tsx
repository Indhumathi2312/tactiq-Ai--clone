import type { Metadata } from "next";
import {
  Cascadia_Code,
  Instrument_Sans,
  Instrument_Serif,
  Inter_Tight,
  Trispace,
  Work_Sans,
} from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
});

const interTight = Inter_Tight({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-inter-tight",
});

const instrumentSans = Instrument_Sans({
  weight: ["500"],
  subsets: ["latin"],
  variable: "--font-instrument-sans",
});

const trispace = Trispace({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-trispace",
});

const cascadiaCode = Cascadia_Code({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-cascadia-code",
  adjustFontFallback: false,
});

const workSans = Work_Sans({
  weight: ["600"],
  subsets: ["latin"],
  variable: "--font-work-sans",
});

export const metadata: Metadata = {
  title: "Tactiq — AI-Powered Meeting Notes & Summaries",
  description:
    "Capture conversations, generate instant summaries, and keep every important detail organized automatically during your online meetings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={[
        instrumentSerif.variable,
        interTight.variable,
        instrumentSans.variable,
        trispace.variable,
        cascadiaCode.variable,
        workSans.variable,
        "scroll-smooth antialiased",
      ].join(" ")}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-white text-[#0a0a0a] overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
