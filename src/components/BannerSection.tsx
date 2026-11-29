/* eslint-disable @next/next/no-img-element */
import { bannerData } from "@/data/meetingPlatformData";

export default function BannerSection() {
  return (
    <section className="relative h-[753px] w-full overflow-hidden bg-gradient-to-b from-[#e4f1ff] to-[#c2deff]">
      {/* Abstract Luminous Backdrop */}
      <img
        src={bannerData.backgroundImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 size-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[rgba(12,18,52,0.2)]" />

      {/* Centered Glass Pill */}
      <div className="relative z-10 flex h-[calc(100%-96px)] w-full items-center justify-center px-4">
        <div className="flex max-w-[1080px] items-center justify-center rounded-[999px] border-2 border-solid border-[#f2f2f2] bg-[rgba(0,17,255,0.3)] px-[32px] py-[36px] backdrop-blur-[9px] drop-shadow-[0px_433px_60.5px_rgba(0,17,255,0),0px_277px_55.5px_rgba(0,17,255,0.01),0px_156px_47px_rgba(0,17,255,0.05),0px_69px_34.5px_rgba(0,17,255,0.09),0px_17px_19px_rgba(0,17,255,0.1)]">
          <h2 className="font-instrument-sans text-center text-[36px] font-medium leading-none tracking-[-1.28px] text-white sm:text-[52px] lg:text-[64px] lg:whitespace-nowrap">
            {bannerData.headline}
          </h2>
        </div>
      </div>

      {/* Bottom Partner Strip */}
      <div className="absolute bottom-0 left-0 right-0 z-10 flex items-center justify-center bg-[#2d1973] px-[24px] py-[24px] lg:px-[40px]">
        <div className="flex w-full max-w-[1280px] flex-wrap items-center justify-center gap-6 lg:justify-between lg:gap-4">
          {bannerData.companyLogos.map((logo) => (
            <div
              key={logo.id}
              className="relative h-[48px] shrink-0 opacity-90 transition-opacity hover:opacity-100"
              style={{ width: `${logo.width}px` }}
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="block size-full max-w-none"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
