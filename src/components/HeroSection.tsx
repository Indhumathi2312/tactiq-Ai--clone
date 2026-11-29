/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { heroData } from "@/data/meetingPlatformData";
import Navbar from "./Navbar";

export default function HeroSection() {
  return (
    <section id="hero" className="relative w-full">
      <div className="relative h-[967px] w-full overflow-hidden bg-[#121521]">
        {/* Architectural Meeting Room Backdrop + Editorial Contrast Scrim */}
        <img
          src={heroData.backgroundImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,14,26,0.58) 0%, rgba(16,18,32,0.52) 48%, rgba(14,16,28,0.78) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[520px] w-[960px] -translate-x-1/2 rounded-full opacity-40 blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, rgba(143,65,252,0.45) 0%, rgba(242,60,97,0.18) 55%, rgba(0,0,0,0) 75%)",
          }}
        />

        <Navbar />

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[32px] px-4 pt-[178px]">
          <div className="flex w-full flex-col items-center gap-[24px]">
            <div className="flex w-full flex-col items-center gap-[12px]">
              <h1 className="w-full max-w-[990px] text-center font-serif-display text-[56px] leading-[0.92] tracking-[-1.2px] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.28)] sm:text-[84px] lg:text-[120px] lg:tracking-[-2.4px]">
                {heroData.headline}
              </h1>

              <div className="flex flex-wrap items-center justify-center gap-[12px] sm:gap-[16px]">
                <span className="font-inter-tight text-[16px] leading-[1.5] whitespace-nowrap text-white">
                  {heroData.socialProof.prefix}
                </span>

                <div className="flex items-center -space-x-[9px]">
                  {heroData.socialProof.avatars.map((avatar) => (
                    <div
                      key={avatar.src}
                      className="relative size-[32px] shrink-0 overflow-hidden rounded-full border-2 border-white bg-[#2c2f3e] shadow-sm"
                    >
                      <img
                        src={avatar.src}
                        alt={avatar.alt}
                        className="size-full object-cover"
                      />
                    </div>
                  ))}
                </div>

                <p className="text-center font-inter-tight text-[16px] leading-[1.5] text-white">
                  <span>{heroData.socialProof.middle}</span>
                  <span className="font-semibold">
                    {heroData.socialProof.highlight}
                  </span>
                </p>
              </div>
            </div>

            <p className="w-full max-w-[536px] text-center font-inter-tight text-[16px] leading-[1.5] text-white/95">
              {heroData.description}
            </p>
          </div>

          <div className="flex flex-wrap items-start justify-center gap-[12px]">
            <Link
              href={heroData.secondaryCta.href}
              className="flex shrink-0 items-center justify-center gap-[8px] overflow-hidden rounded-[1000px] border border-white/20 bg-[rgba(255,255,255,0.14)] py-[12px] pl-[16px] pr-[12px] backdrop-blur-[6px] transition-colors hover:bg-[rgba(255,255,255,0.24)]"
            >
              <span className="font-inter-tight text-[16px] font-medium leading-[1.2] whitespace-nowrap text-white">
                {heroData.secondaryCta.label}
              </span>
              <span className="relative size-[20px] shrink-0">
                <img
                  src={heroData.secondaryCta.icon}
                  alt=""
                  className="block size-full max-w-none"
                />
              </span>
            </Link>

            <Link
              href={heroData.primaryCta.href}
              className="flex shrink-0 items-center justify-center gap-[8px] overflow-hidden rounded-[1000px] bg-white py-[12px] pl-[16px] pr-[12px] shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-opacity hover:opacity-90"
            >
              <span className="font-inter-tight text-[16px] font-medium leading-[1.2] whitespace-nowrap text-black">
                {heroData.primaryCta.label}
              </span>
              <span className="relative size-[20px] shrink-0">
                <img
                  src={heroData.primaryCta.icon}
                  alt=""
                  className="block size-full max-w-none"
                />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
