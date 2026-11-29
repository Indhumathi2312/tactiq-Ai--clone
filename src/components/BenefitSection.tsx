/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { benefitData } from "@/data/meetingPlatformData";

const waveformBars = [
  24, 48, 34, 64, 42, 78, 55, 36, 86, 62, 40, 72, 92, 58, 38, 68, 84, 46, 60,
  30, 52, 74, 44, 28,
];

export default function BenefitSection() {
  const { showcase } = benefitData;

  return (
    <section
      id="benefit"
      className="flex w-full flex-col items-center justify-center bg-white px-[24px] pb-[80px] pt-[120px] xl:px-[120px]"
    >
      <div className="relative mx-auto w-full max-w-[1200px]">
        {/* Top Highlight Card */}
        <div className="relative flex flex-col items-center gap-[40px] overflow-hidden rounded-t-[16px] border-2 border-[#efd9ff] bg-[#f7f0fc] p-[24px] lg:block lg:h-[711px] lg:p-0">
          {/* Mobile Call Mockup */}
          <div className="relative flex w-full max-w-[372px] shrink-0 flex-col items-start overflow-hidden rounded-[22.743px] bg-[#012f33] shadow-[0_24px_56px_rgba(18,12,44,0.22)] lg:absolute lg:left-[22px] lg:top-[23px]">
            <div className="relative h-[659.787px] w-full overflow-hidden rounded-[7.581px] bg-[#131d21]">
              <img
                src={benefitData.mobileImages.mainCaller}
                alt={benefitData.mobileImages.mainCallerAlt}
                className="size-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[180px] bg-gradient-to-t from-black/75 via-black/30 to-transparent"
              />
              <div className="absolute left-[14px] top-[16px] flex items-center gap-[6px] rounded-full bg-black/50 px-[10px] py-[5px] backdrop-blur-md">
                <span className="size-[7px] rounded-full bg-[#ff4d5a]" />
                <span className="font-inter-tight text-[11px] font-medium text-white">
                  AI Notes Active
                </span>
              </div>
            </div>

            {/* Top-right self-view PiP */}
            <div className="absolute right-[14px] top-[14.23px] h-[135.18px] w-[112.82px] overflow-hidden rounded-[8.131px] border border-white/40 bg-[#1e2430] shadow-lg sm:left-[245.46px] sm:right-auto">
              <img
                src={benefitData.mobileImages.pipCaller}
                alt={benefitData.mobileImages.pipCallerAlt}
                className="size-full object-cover object-top"
              />
            </div>

            {/* Bottom Call Control Bar */}
            <div className="absolute left-1/2 top-[569.47px] flex w-[92%] max-w-[353.797px] -translate-x-1/2 items-center justify-center gap-3 sm:gap-[21.344px]">
              <div className="relative size-[41.847px] shrink-0">
                <img
                  src={benefitData.mobileControls.volume}
                  alt="Volume"
                  className="block size-full max-w-none"
                />
              </div>
              <div className="relative size-[41.847px] shrink-0">
                <img
                  src={benefitData.mobileControls.video}
                  alt="Video"
                  className="block size-full max-w-none"
                />
              </div>
              <div className="relative inline-grid shrink-0 grid-cols-[max-content] grid-rows-[max-content] leading-[0]">
                <div className="col-1 row-1 mt-[2.68px] h-[55.796px] w-[64.514px] rounded-[10.462px] bg-[#f8000f]" />
                <div className="col-1 row-1 ml-[9.49px] flex size-[45.434px] items-center justify-center">
                  <div className="rotate-120">
                    <div className="relative size-[33.26px]">
                      <img
                        src={benefitData.mobileControls.hangup}
                        alt="End call"
                        className="block size-full max-w-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative size-[41.847px] shrink-0">
                <img
                  src={benefitData.mobileControls.mic}
                  alt="Microphone"
                  className="block size-full max-w-none"
                />
              </div>
              <div className="relative size-[41.847px] shrink-0">
                <img
                  src={benefitData.mobileControls.more}
                  alt="More options"
                  className="block size-full max-w-none"
                />
              </div>
            </div>
          </div>

          {/* Right Copy & CTA */}
          <div className="flex flex-col items-center justify-center gap-[24px] pb-6 lg:absolute lg:left-[453px] lg:top-1/2 lg:-translate-y-1/2 lg:pb-0">
            <div className="flex w-full flex-col items-center gap-[24px]">
              <div className="flex flex-col items-center gap-[12px]">
                <div className="relative h-[50px] w-[253px] shrink-0">
                  <div className="absolute left-0 top-1/2 size-[50px] -translate-y-1/2 overflow-hidden">
                    <img
                      src={benefitData.kickerIcon}
                      alt=""
                      className="block size-full max-w-none"
                    />
                  </div>
                  <p className="font-helvetica absolute left-[55px] top-[24.5px] flex h-[15px] w-[197px] -translate-y-1/2 flex-col justify-center text-[14px] leading-[15.4px] tracking-[2.1px] uppercase text-[#220a33]">
                    {benefitData.kicker}
                  </p>
                </div>

                <h2
                  className="w-full max-w-[677px] bg-top-left bg-clip-text text-center font-serif-display text-[48px] leading-none text-transparent sm:text-[64px] lg:text-[72px]"
                  style={{
                    backgroundImage: `url("${benefitData.headlineTexture}"), linear-gradient(94.12152180440322deg, rgb(0, 42, 254) 2.71%, rgb(190, 14, 232) 71%)`,
                    backgroundSize: "200px 200px, auto auto",
                  }}
                >
                  {benefitData.headline}
                </h2>
              </div>

              <p className="w-full max-w-[387px] text-center font-inter-tight text-[14px] leading-[1.5] text-[#626165]">
                {benefitData.description}
              </p>
            </div>

            <Link
              href="#proof"
              className="flex h-[48px] shrink-0 items-center justify-center gap-[12px] rounded-[10px] bg-white py-[4px] pl-[16px] pr-[4px] backdrop-blur-[0.5px] transition-shadow hover:shadow-md"
            >
              <span className="font-inter-tight text-[16px] font-medium leading-[14.28px] whitespace-nowrap text-[#322e4a]">
                {benefitData.ctaLabel}
              </span>
              <span className="relative h-full w-[40px] shrink-0 rounded-[9px] bg-[rgba(50,46,74,0.12)]">
                <span className="absolute left-[calc(50%-0.01px)] top-[calc(50%-0.01px)] h-[12.7px] w-[14.41px] -translate-x-1/2 -translate-y-1/2 overflow-hidden">
                  <img
                    src={benefitData.ctaArrowIcon}
                    alt=""
                    className="block size-full max-w-none"
                  />
                </span>
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom AI Meeting Intelligence Workspace Showcase */}
        <div className="relative mx-auto flex w-full max-w-[1196px] flex-col justify-between overflow-hidden rounded-b-[12px] border-x-2 border-b-2 border-[#251f3d] bg-[#0e0c1b] p-[24px] text-white sm:p-[36px] lg:h-[625px]">
          {/* Ambient Glow & Subtle Grid Graphics */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 size-[420px] rounded-full opacity-45 blur-[100px]"
            style={{
              background:
                "radial-gradient(circle, rgba(159,76,255,0.65) 0%, rgba(159,76,255,0) 70%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -right-20 size-[440px] rounded-full opacity-40 blur-[110px]"
            style={{
              background:
                "radial-gradient(circle, rgba(242,60,97,0.55) 0%, rgba(0,42,254,0.2) 55%, rgba(0,0,0,0) 75%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          {/* Top Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-[20px]">
            <div className="flex items-center gap-[12px]">
              <span className="rounded-full border border-[#ae69fd]/40 bg-[#ae69fd]/15 px-[12px] py-[4px] font-cascadia text-[12px] uppercase tracking-wider text-[#d9b8ff]">
                {showcase.headerBadge}
              </span>
              <h3 className="font-inter-tight text-[18px] font-medium text-white sm:text-[20px]">
                {showcase.meetingTitle}
              </h3>
            </div>
            <div className="flex items-center gap-[10px] rounded-full border border-white/10 bg-white/5 px-[14px] py-[6px]">
              <span className="size-[8px] rounded-full bg-[#45bd4d]" />
              <span className="font-cascadia text-[12px] text-white/80">
                {showcase.duration}
              </span>
            </div>
          </div>

          {/* Middle 3-Column Bento Graphics */}
          <div className="relative z-10 my-[24px] grid flex-1 grid-cols-1 gap-[18px] lg:grid-cols-12">
            {/* Left Column: Audio Waveform & Speaker Timeline */}
            <div className="flex flex-col justify-between rounded-[16px] border border-white/10 bg-white/[0.04] p-[20px] backdrop-blur-md lg:col-span-4">
              <div className="flex items-center justify-between">
                <span className="font-cascadia text-[11px] uppercase tracking-wider text-white/60">
                  Voice Stream
                </span>
                <span className="rounded-md bg-[#45bd4d]/15 px-2 py-0.5 font-inter-tight text-[11px] font-medium text-[#75e87d]">
                  99.2% accuracy
                </span>
              </div>

              {/* Waveform Graphic */}
              <div className="my-5 flex h-[110px] items-center justify-between gap-[5px] rounded-[12px] border border-white/10 bg-[#090814]/80 px-[16px]">
                {waveformBars.map((height, idx) => (
                  <span
                    key={idx}
                    className="w-full rounded-full"
                    style={{
                      height: `${height}%`,
                      background:
                        idx > 6 && idx < 17
                          ? "linear-gradient(180deg, #ae69fd 0%, #f23c61 100%)"
                          : "rgba(255,255,255,0.22)",
                    }}
                  />
                ))}
              </div>

              {/* Speaker Share Bars */}
              <div className="flex flex-col gap-[10px]">
                <span className="font-cascadia text-[11px] uppercase tracking-wider text-white/50">
                  Speaker Breakdown
                </span>
                {showcase.speakers.map((speaker) => (
                  <div
                    key={speaker.name}
                    className="flex items-center justify-between rounded-[10px] bg-white/[0.04] px-[10px] py-[8px]"
                  >
                    <div className="flex items-center gap-[10px]">
                      <img
                        src={speaker.avatar}
                        alt={speaker.name}
                        className="size-[26px] rounded-full object-cover"
                      />
                      <span className="font-inter-tight text-[13px] font-medium text-white">
                        {speaker.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-[8px]">
                      <span
                        className="h-[6px] w-[42px] rounded-full"
                        style={{ backgroundColor: speaker.color }}
                      />
                      <span className="font-cascadia text-[11px] text-white/60">
                        {speaker.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 2 Columns: Summary & Action Items */}
            {showcase.cards.map((card) => (
              <div
                key={card.id}
                className="flex flex-col justify-between rounded-[16px] border border-white/10 bg-white/[0.04] p-[20px] backdrop-blur-md lg:col-span-4"
              >
                <div className="flex flex-col gap-[8px]">
                  <span className="w-fit rounded-full bg-[#f1e4ff]/10 px-[10px] py-[4px] font-cascadia text-[11px] uppercase tracking-wider text-[#cda0ff]">
                    {card.tag}
                  </span>
                  <h4 className="font-serif-display text-[30px] leading-[1.1] text-white">
                    {card.title}
                  </h4>
                </div>

                <div className="mt-4 flex flex-col gap-[10px]">
                  {card.items.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start gap-[12px] rounded-[12px] border border-white/10 bg-[#0b0a17]/75 p-[12px]"
                    >
                      {item.avatar ? (
                        <img
                          src={item.avatar}
                          alt={item.meta}
                          className="mt-0.5 size-[28px] shrink-0 rounded-full border border-white/20 object-cover"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="mt-1 flex size-[20px] shrink-0 items-center justify-center rounded-full bg-[#ae69fd]/25 text-[11px] text-[#d8b4ff]"
                        >
                          ✓
                        </span>
                      )}
                      <div className="flex flex-col gap-[3px]">
                        <p className="font-inter-tight text-[13px] leading-[1.35] text-white/95">
                          {item.label}
                        </p>
                        <span className="font-cascadia text-[11px] text-white/50">
                          {item.meta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Integration Strip */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-[16px]">
            <p className="font-inter-tight text-[13px] text-white/65">
              Auto-synced across Google Meet, Zoom, Microsoft Teams &amp; Slack
            </p>
            <div className="flex items-center gap-[8px]">
              {["Transcript Ready", "Summary Shared", "Tasks Exported"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/15 bg-white/5 px-[10px] py-[4px] font-inter-tight text-[11px] text-white/80"
                  >
                    {chip}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
