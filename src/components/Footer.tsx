/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { footerData } from "@/data/meetingPlatformData";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="footer"
      className="w-full bg-[#040c25] px-[21.59px] pt-[20px]"
    >
      <div className="mx-auto flex w-full max-w-[1396.81px] flex-col justify-between gap-[48px] lg:min-h-[750.13px]">
        {/* Top Section: Brand + Newsletter & Menus */}
        <div className="flex flex-col justify-between gap-[48px] lg:flex-row lg:items-start">
          {/* Brand Logo */}
          <Link
            href="#hero"
            className="flex shrink-0 items-center gap-[17.398px] pl-[4.8px] pt-[14.33px]"
          >
            <div className="relative h-[78.291px] w-[65.243px] shrink-0">
              <div className="absolute inset-[0_-6.52%_-1.69%_-6.87%]">
                <img
                  src={footerData.logomark}
                  alt="Tactiq logomark"
                  className="block size-full max-w-none"
                />
              </div>
            </div>
            <span className="font-inter-tight text-[52.194px] font-medium leading-[1.4] whitespace-nowrap text-white">
              {footerData.brandName}
            </span>
          </Link>

          {/* Right Wrap */}
          <div className="flex w-full max-w-[977.77px] flex-col gap-[40px]">
            {/* Newsletter Card */}
            <div className="flex min-h-[247.97px] w-full flex-col justify-between gap-[24px] rounded-[20px] bg-[#0c1633] p-[28px]">
              <h2 className="max-w-[462px] font-serif-display text-[40px] leading-[1.1] text-white sm:text-[53px]">
                {footerData.newsletter.lines[0]}
                <br />
                {footerData.newsletter.lines[1]}
              </h2>

              <form
                onSubmit={handleSubmit}
                className="flex h-[56px] w-full max-w-[320px] items-center justify-between overflow-hidden rounded-[12px] bg-white p-[4px]"
              >
                <input
                  type="email"
                  required
                  suppressHydrationWarning
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder={
                    subscribed
                      ? "Thanks for subscribing!"
                      : footerData.newsletter.placeholder
                  }
                  aria-label="Email address"
                  className="h-full min-w-0 flex-1 bg-transparent px-[16px] font-inter-tight text-[14px] text-[#0a0a0a] placeholder:text-[#999] focus:outline-none"
                />
                <button
                  type="submit"
                  suppressHydrationWarning
                  aria-label="Subscribe to newsletter"
                  className="relative flex h-[48px] w-[45.09px] shrink-0 cursor-pointer items-center justify-center rounded-[8px] bg-[#e6e6e9] transition-colors hover:bg-[#dadade]"
                >
                  <span className="relative h-[17.647px] w-[20px]">
                    <img
                      src={footerData.newsletter.submitArrow}
                      alt=""
                      className="block size-full max-w-none"
                    />
                  </span>
                </button>
              </form>
            </div>

            {/* Footer Link Columns */}
            <div className="grid w-full grid-cols-2 gap-8 sm:grid-cols-4">
              {footerData.columns.map((column) => (
                <div
                  key={column.heading}
                  className="flex flex-col items-start gap-[16px] font-inter-tight text-[16px] leading-[1.5] text-[#d7e9ff]"
                >
                  <h3 className="font-medium whitespace-nowrap">
                    {column.heading}
                  </h3>
                  <ul className="flex w-full flex-col gap-[6px]">
                    {column.links.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="transition-opacity hover:opacity-80"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Post-Footer Bar */}
        <div className="flex w-full flex-col items-center justify-between gap-6 border-t border-[#1a223b] pb-[32px] pt-[48px] lg:flex-row">
          <p className="font-helvetica text-[16px] leading-[24px] text-[rgba(255,255,255,0.5)]">
            {footerData.copyright}
          </p>

          <div className="font-helvetica flex flex-wrap items-center justify-center gap-[16px] text-[16px] leading-[24px] text-[rgba(255,255,255,0.5)]">
            {footerData.legalLinks.map((legal) => (
              <Link
                key={legal.label}
                href={legal.href}
                className="transition-colors hover:text-white"
              >
                {legal.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-[16px]">
            {footerData.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex size-[44px] items-center justify-center rounded-full bg-white transition-transform hover:scale-105"
              >
                <span className="relative size-[28px] overflow-hidden">
                  <img
                    src={social.icon}
                    alt=""
                    className="block size-full max-w-none"
                  />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
