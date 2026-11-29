/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
import { navigationData } from "@/data/meetingPlatformData";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const allLinks = [...navigationData.leftLinks, ...navigationData.rightLinks];

  return (
    <header className="absolute top-0 left-0 right-0 z-50 mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center px-[20px] py-[20px] sm:px-[24px]">
      <nav
        aria-label="Primary navigation"
        className="flex w-full items-center justify-between gap-4"
      >
        <div className="flex items-center gap-[24px]">
          <Link href="#hero" className="flex shrink-0 items-center gap-[8px]">
            <div className="relative h-[36px] w-[30px] shrink-0">
              <div className="absolute inset-[0_-6.52%_-1.69%_-6.88%]">
                <img
                  src={navigationData.logomark}
                  alt="Tactiq logomark"
                  className="block size-full max-w-none"
                />
              </div>
            </div>
            <span className="font-inter-tight text-[24px] font-medium leading-[1.4] whitespace-nowrap text-white">
              {navigationData.brandName}
            </span>
          </Link>

          <div className="hidden items-center gap-[16px] lg:flex">
            {navigationData.leftLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`px-[10px] font-inter-tight text-[16px] font-medium leading-[1.4] whitespace-nowrap text-white transition-opacity hover:opacity-80 ${
                  link.trackingWide ? "tracking-[0.2px]" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-[12px] lg:gap-[32px]">
          <div className="hidden items-center gap-[16px] lg:flex">
            {navigationData.rightLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`px-[10px] font-inter-tight text-[16px] font-medium leading-[1.4] whitespace-nowrap text-white transition-opacity hover:opacity-80 ${
                  link.trackingWide ? "tracking-[0.2px]" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link
            href="#features"
            className="hidden shrink-0 items-center justify-center gap-[8px] rounded-[100px] bg-[rgba(0,0,0,0.12)] py-[8px] pl-[16px] pr-[12px] backdrop-blur-[8px] transition-colors hover:bg-[rgba(0,0,0,0.2)] lg:flex"
          >
            <span className="font-inter-tight text-[16px] font-medium leading-[1.6] tracking-[0.96px] whitespace-nowrap text-white">
              {navigationData.ctaLabel}
            </span>
            <span className="flex size-[16px] shrink-0 items-center justify-center">
              <span className="block size-[16px] -rotate-90">
                <img
                  src={navigationData.ctaChevron}
                  alt=""
                  className="block size-full max-w-none"
                />
              </span>
            </span>
          </Link>

          {/* Mobile & Tablet Menu Toggle */}
          <button
            type="button"
            suppressHydrationWarning
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-tablet-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex size-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[rgba(0,0,0,0.24)] text-white backdrop-blur-[8px] transition-colors hover:bg-[rgba(0,0,0,0.38)] lg:hidden"
          >
            {menuOpen ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Dropdown Panel */}
      {menuOpen && (
        <div
          id="mobile-tablet-nav"
          className="mt-3 w-full rounded-[20px] border border-white/15 bg-[#0e111f]/95 p-5 shadow-2xl backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col gap-2">
            {allLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-[12px] px-3 py-2.5 font-inter-tight text-[16px] font-medium text-white transition-colors hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-4 border-t border-white/10 pt-4">
            <Link
              href="#features"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-[8px] rounded-[100px] bg-white px-4 py-2.5 font-inter-tight text-[15px] font-medium text-black transition-opacity hover:opacity-90"
            >
              <span>{navigationData.ctaLabel}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
