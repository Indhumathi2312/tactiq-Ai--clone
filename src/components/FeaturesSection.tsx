/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  featuresData,
  meetingParticipants,
  meetingToolbarActions,
  safariChromeAssets,
  type FeatureTab,
} from "@/data/meetingPlatformData";

function ChevronCluster({
  icons,
  mirrored = false,
}: {
  icons: string[];
  mirrored?: boolean;
}) {
  return (
    <div
      className={`flex shrink-0 items-center ${mirrored ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      {icons.map((src, idx) => (
        <div
          key={src}
          className={`relative size-[17.934px] shrink-0 ${
            idx < icons.length - 1 ? "mr-[-11.209px]" : ""
          }`}
        >
          <img src={src} alt="" className="block size-full max-w-none" />
        </div>
      ))}
    </div>
  );
}

function AudioWaveformMini() {
  return (
    <svg
      width="16"
      height="12"
      viewBox="0 0 16 12"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="0" y="4" width="2.2" height="4" rx="1.1" fill="#ffffff" />
      <rect x="4.5" y="1" width="2.2" height="10" rx="1.1" fill="#ffffff" />
      <rect x="9" y="2.5" width="2.2" height="7" rx="1.1" fill="#ffffff" />
      <rect x="13.5" y="4.5" width="2.2" height="3" rx="1.1" fill="#ffffff" />
    </svg>
  );
}

export default function FeaturesSection() {
  const [activeTabId, setActiveTabId] = useState<FeatureTab["id"]>("transcript");
  const [selectedLanguage, setSelectedLanguage] = useState<string>(
    featuresData.languageOptions[0]
  );
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [toggledTools, setToggledTools] = useState<Record<string, boolean>>({});

  const activeTab =
    featuresData.tabs.find((tab) => tab.id === activeTabId) ??
    featuresData.tabs[0];

  const isCameraOff = Boolean(toggledTools["video"]);
  const isMicMuted = Boolean(toggledTools["mic"]);

  const handleToolbarToggle = (id: string) => {
    setToggledTools((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="features" className="relative z-10 w-full bg-white pb-[101px]">
      <div className="mx-auto -mt-[220px] w-full max-w-[1340px] px-[24px]">
        <div className="mx-auto flex w-full max-w-[1292px] flex-col items-start gap-[45px] rounded-[24px] bg-white p-[24px] drop-shadow-[3.588px_0px_125px_rgba(112,109,111,0.6)]">
          {/* Tab Switcher */}
          <div className="flex w-full items-center justify-center">
            <div
              role="tablist"
              aria-label="Platform capabilities"
              className="flex flex-wrap items-center justify-center gap-[6px] rounded-[100px] bg-[#f4f4f4] p-[4px]"
            >
              {featuresData.tabs.map((tab) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    suppressHydrationWarning
                    aria-selected={isActive}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`flex h-[40px] cursor-pointer items-center justify-center rounded-[100px] transition-all ${
                      isActive
                        ? "gap-[8px] bg-white py-[10px] pl-[12px] pr-[16px] shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                        : "px-[12px] py-[10px] hover:bg-white/60"
                    }`}
                  >
                    {tab.icon && (
                      <span className="relative size-[20px] shrink-0">
                        <img
                          src={tab.icon}
                          alt=""
                          className="block size-full max-w-none"
                        />
                      </span>
                    )}
                    <span className="font-inter-tight text-[14px] font-medium leading-[1.5] whitespace-nowrap text-[#0a0a0a]">
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feature Header + Browser Mockup */}
          <div className="flex w-full flex-col items-start gap-[32px]">
            <div className="flex w-full flex-col items-center gap-[24px]">
              <div className="flex flex-col items-center gap-[12px] text-center">
                <h2 className="w-full max-w-[618px] font-serif-display text-[48px] leading-none text-[#0a0a0a] sm:text-[72px]">
                  {activeTab.heading}
                </h2>
                <p className="w-full max-w-[406px] font-inter-tight text-[16px] leading-[1.5] text-[#5d5a5a]">
                  {activeTab.description}
                </p>
              </div>

              <Link
                href="#benefit"
                className="flex h-[48px] shrink-0 items-center justify-center gap-[8px] rounded-[100px] bg-[#f23c61] py-[10px] pl-[20px] pr-[16px] transition-opacity hover:opacity-95"
              >
                <ChevronCluster icons={featuresData.chevronLeftIcons} />
                <span className="font-inter-tight text-[14px] font-medium leading-[1.5] whitespace-nowrap text-white">
                  {featuresData.ctaLabel}
                </span>
                <ChevronCluster
                  icons={featuresData.chevronLeftIcons}
                  mirrored
                />
              </Link>
            </div>

            {/* Gradient Browser Preview Frame */}
            <div
              className="flex w-full flex-col items-start overflow-hidden rounded-[16px] p-[16px] sm:p-[24px] lg:h-[754px]"
              style={{
                backgroundImage:
                  "linear-gradient(222.85306507572886deg, rgb(253, 226, 226) 30.242%, rgb(143, 65, 252) 100%)",
              }}
            >
              <div className="flex min-h-px w-full flex-1 flex-col items-center gap-[12px] rounded-[12px] bg-white px-[16px] pb-[16px]">
                {/* Safari Top Chrome */}
                <div className="relative h-[44px] w-full shrink-0">
                  <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_-0.419px_0px_0px_rgba(0,0,0,0.05)]" />

                  <div className="absolute left-[17.59px] top-[16.75px] h-[10.05px] w-[43.55px]">
                    <img
                      src={safariChromeAssets.trafficLights}
                      alt=""
                      className="block size-full max-w-none"
                    />
                  </div>
                  <div className="absolute left-[77.05px] top-[10.05px] hidden h-[23.45px] w-[27.637px] sm:block">
                    <img
                      src={safariChromeAssets.sidebar}
                      alt=""
                      className="block size-full max-w-none"
                    />
                  </div>
                  <div className="absolute left-[112.22px] top-[10.05px] hidden items-center overflow-hidden sm:flex">
                    <div className="relative h-[23.45px] w-[27.637px] shrink-0">
                      <img
                        src={safariChromeAssets.back}
                        alt=""
                        className="block size-full max-w-none"
                      />
                    </div>
                    <div className="relative h-[23.45px] w-[27.637px] shrink-0">
                      <img
                        src={safariChromeAssets.forward}
                        alt=""
                        className="block size-full max-w-none"
                      />
                    </div>
                  </div>
                  <div className="absolute left-[284.75px] top-[10.05px] hidden h-[23.45px] w-[27.637px] lg:block">
                    <img
                      src={safariChromeAssets.shield}
                      alt=""
                      className="block size-full max-w-none"
                    />
                  </div>

                  {/* Centered Address Bar */}
                  <div className="absolute left-1/2 top-[10.05px] h-[23.45px] w-[190px] -translate-x-1/2 rounded-[5.025px] bg-[rgba(0,0,0,0.05)] sm:w-[320px] lg:left-[319.92px] lg:right-[319.92px] lg:w-auto lg:translate-x-0">
                    <div className="absolute left-1/2 top-[calc(50%+0.28px)] flex -translate-x-1/2 -translate-y-1/2 items-center gap-[5.025px] overflow-hidden">
                      <span className="font-sf-pro text-[10.887px] leading-normal tracking-[-0.0435px] whitespace-nowrap text-[#4c4c4c]">
                        {activeTab.url}
                      </span>
                    </div>
                    <div className="absolute right-[5.45px] top-[calc(50%+0.33px)] h-[10.565px] w-[8.671px] -translate-y-1/2">
                      <img
                        src={safariChromeAssets.lock}
                        alt=""
                        className="block size-full max-w-none"
                      />
                    </div>
                  </div>

                  <div className="absolute right-[10.05px] top-[10.05px] hidden items-center gap-[6.7px] overflow-hidden md:flex">
                    {safariChromeAssets.toolbarItems.map((icon, idx) => (
                      <div
                        key={icon}
                        className="relative h-[23.45px] w-[27.637px] shrink-0"
                      >
                        <img
                          src={icon}
                          alt={`Browser action ${idx + 1}`}
                          className="block size-full max-w-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Meeting Window Content */}
                <div className="flex w-full flex-1 flex-col items-center gap-[24px]">
                  <div className="flex w-full flex-1 flex-col items-start gap-[24px] lg:flex-row">
                    {/* 2x2 Participant Video Grid */}
                    <div className="grid w-full grid-cols-1 gap-[8px] sm:grid-cols-2 lg:h-[566px] lg:w-[765px] lg:shrink-0">
                      {meetingParticipants.map((participant) => (
                        <div
                          key={participant.id}
                          className={`relative min-h-[210px] w-full overflow-hidden rounded-[12px] lg:min-h-[279px] ${
                            participant.isSpeaking && !isMicMuted
                              ? "ring-2 ring-[#ae69fd] ring-offset-1"
                              : ""
                          }`}
                          style={{ backgroundColor: participant.bgColor }}
                        >
                          {!isCameraOff ? (
                            <>
                              <img
                                src={participant.photo}
                                alt={participant.name}
                                className="absolute inset-0 size-full object-cover object-top"
                              />
                              <div
                                aria-hidden="true"
                                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
                              />
                            </>
                          ) : (
                            <div
                              className="absolute left-[calc(50%-0.75px)] top-1/2 size-[75px] -translate-x-1/2 -translate-y-1/2 rounded-[267.857px]"
                              style={{ backgroundColor: participant.avatarBg }}
                            >
                              <span
                                className="absolute left-[calc(50%+0.5px)] top-[calc(50%-22.27px)] w-[75px] -translate-x-1/2 text-center font-work-sans text-[32.143px] font-semibold leading-[1.4]"
                                style={{ color: participant.textColor }}
                              >
                                {participant.initials}
                              </span>
                            </div>
                          )}

                          {/* Live Name & Role Badge */}
                          <div className="absolute bottom-[10px] left-[10px] flex items-center gap-[8px] rounded-full bg-black/55 px-[10px] py-[4px] backdrop-blur-md">
                            <span
                              className="size-[8px] rounded-full"
                              style={{ backgroundColor: participant.textColor }}
                            />
                            <span className="font-inter-tight text-[12px] font-medium text-white">
                              {participant.name}
                            </span>
                            <span className="font-inter-tight text-[11px] text-white/70">
                              {participant.role}
                            </span>
                          </div>

                          {/* Active Speaker Waveform Indicator */}
                          {participant.isSpeaking && !isMicMuted && (
                            <div className="absolute right-[10px] top-[10px] flex items-center gap-[6px] rounded-full bg-[#ae69fd]/90 px-[9px] py-[4px] shadow-sm backdrop-blur-sm">
                              <AudioWaveformMini />
                              <span className="font-inter-tight text-[11px] font-medium text-white">
                                Speaking
                              </span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Right Sidebar: Language + Chat / Transcript */}
                    <div className="flex w-full min-w-px flex-1 flex-col items-start gap-[32px]">
                      <div className="flex w-full items-center justify-between">
                        <div className="relative">
                          <button
                            type="button"
                            suppressHydrationWarning
                            onClick={() => setLanguageMenuOpen((o) => !o)}
                            className="flex w-[162px] cursor-pointer items-center justify-between rounded-[100px] border border-[#e8e8e8] bg-white px-[10px] py-[6px] transition-colors hover:bg-[#fafafa]"
                          >
                            <span className="flex min-w-px flex-1 items-center gap-[6px]">
                              <span className="relative size-[20px] shrink-0">
                                <img
                                  src={featuresData.controlIcons.globe}
                                  alt=""
                                  className="block size-full max-w-none"
                                />
                              </span>
                              <span className="flex-1 text-left font-inter-tight text-[14px] font-medium leading-[1.5] text-[#100f0f]">
                                {selectedLanguage}
                              </span>
                            </span>
                            <span className="relative size-[20px] shrink-0">
                              <img
                                src={featuresData.controlIcons.chevronDown}
                                alt=""
                                className={`block size-full max-w-none transition-transform ${
                                  languageMenuOpen ? "rotate-180" : ""
                                }`}
                              />
                            </span>
                          </button>

                          {languageMenuOpen && (
                            <div className="absolute left-0 top-[38px] z-20 w-[162px] rounded-[12px] border border-[#e8e8e8] bg-white p-1 shadow-lg">
                              {featuresData.languageOptions.map((lang) => (
                                <button
                                  key={lang}
                                  type="button"
                                  onClick={() => {
                                    setSelectedLanguage(lang);
                                    setLanguageMenuOpen(false);
                                  }}
                                  className={`block w-full cursor-pointer rounded-[8px] px-3 py-1.5 text-left font-inter-tight text-[13px] transition-colors ${
                                    selectedLanguage === lang
                                      ? "bg-[#f4f4f4] font-medium text-[#0a0a0a]"
                                      : "text-[#5d5a5a] hover:bg-[#fafafa]"
                                  }`}
                                >
                                  {lang}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-[12px] rounded-[100px] bg-white px-[10px] py-[6px]">
                          <button
                            type="button"
                            suppressHydrationWarning
                            aria-label="Transcript settings"
                            className="relative size-[20px] shrink-0 cursor-pointer opacity-80 transition-opacity hover:opacity-100"
                          >
                            <img
                              src={featuresData.controlIcons.settings}
                              alt=""
                              className="block size-full max-w-none"
                            />
                          </button>
                          <button
                            type="button"
                            suppressHydrationWarning
                            aria-label="Text formatting"
                            className="relative size-[20px] shrink-0 cursor-pointer opacity-80 transition-opacity hover:opacity-100"
                          >
                            <img
                              src={featuresData.controlIcons.type}
                              alt=""
                              className="block size-full max-w-none"
                            />
                          </button>
                          <button
                            type="button"
                            suppressHydrationWarning
                            aria-label="Annotate notes"
                            className="relative size-[20px] shrink-0 cursor-pointer opacity-80 transition-opacity hover:opacity-100"
                          >
                            <img
                              src={featuresData.controlIcons.penTool}
                              alt=""
                              className="block size-full max-w-none"
                            />
                          </button>
                        </div>
                      </div>

                      {/* Messages List */}
                      <div className="flex w-full flex-col items-start rounded-[12px] bg-white">
                        {activeTab.messages.map((msg) =>
                          msg.isReply ? (
                            <div
                              key={msg.id}
                              className="flex w-full flex-col items-end gap-[10px]"
                            >
                              <div className="flex w-full items-center justify-end px-[8px]">
                                <p className="truncate font-inter-tight text-[14px] leading-[1.4] text-[#757575]">
                                  {msg.sender}
                                </p>
                              </div>
                              <div className="flex w-[220px] items-start rounded-bl-[12px] rounded-br-[2px] rounded-tl-[12px] rounded-tr-[12px] bg-[#f23c61] px-[12px] py-[6px]">
                                <p className="flex-1 text-right font-inter-tight text-[14px] leading-[1.4] text-[#f3f3f3]">
                                  {msg.text}
                                </p>
                              </div>
                            </div>
                          ) : (
                            <div
                              key={msg.id}
                              className="flex w-full flex-col items-start"
                            >
                              <div className="flex w-[220px] flex-col items-start gap-[8px]">
                                <div className="flex w-full items-center px-[8px]">
                                  <p className="truncate font-inter-tight text-[14px] leading-[1.4] text-[#757575]">
                                    {msg.sender}
                                  </p>
                                </div>
                                <div className="flex w-full items-start rounded-bl-[2px] rounded-br-[12px] rounded-tl-[12px] rounded-tr-[12px] bg-[#ae69fd] px-[8px] py-[6px]">
                                  <p className="flex-1 font-inter-tight text-[14px] leading-[1.4] text-white">
                                    {msg.text}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Meeting Toolbar */}
                  <div className="flex w-full max-w-[436px] flex-wrap items-center justify-center gap-[12px] overflow-hidden rounded-[100px] bg-[#333537]">
                    {meetingToolbarActions.map((action) => {
                      const isActive = Boolean(toggledTools[action.id]);
                      return (
                        <button
                          key={action.id}
                          type="button"
                          suppressHydrationWarning
                          aria-label={action.label}
                          aria-pressed={isActive}
                          onClick={() => handleToolbarToggle(action.id)}
                          className="relative size-[44px] shrink-0 cursor-pointer rounded-[100px] transition-opacity hover:opacity-90"
                          style={
                            action.isDanger
                              ? {
                                  backgroundImage:
                                    "linear-gradient(90deg, rgb(255, 87, 76) 0%, rgb(255, 87, 76) 100%), linear-gradient(90deg, rgba(255, 255, 255, 0.07) 0%, rgba(255, 255, 255, 0.07) 100%)",
                                }
                              : undefined
                          }
                        >
                          {!action.isDanger && (
                            <span
                              aria-hidden="true"
                              className={`pointer-events-none absolute inset-0 rounded-[100px] mix-blend-color-dodge ${
                                isActive ? "bg-[#4a4a4a]" : "bg-[#1a1a1a]"
                              }`}
                            />
                          )}
                          <span
                            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden"
                            style={{
                              width: `${action.width}px`,
                              height: `${action.height}px`,
                            }}
                          >
                            {action.insetClass ? (
                              <span className={`absolute ${action.insetClass}`}>
                                <img
                                  src={action.icon}
                                  alt=""
                                  className="block size-full max-w-none"
                                />
                              </span>
                            ) : (
                              <img
                                src={action.icon}
                                alt=""
                                className="block size-full max-w-none"
                              />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
