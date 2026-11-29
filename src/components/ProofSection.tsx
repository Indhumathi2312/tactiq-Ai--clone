/* eslint-disable @next/next/no-img-element */
import { proofData, type FloatingNoteCard } from "@/data/meetingPlatformData";

function CardEmoji({ type }: { type: FloatingNoteCard["emojiType"] }) {
  if (type === "birthday") {
    return (
      <div className="absolute left-[42.56px] top-[147.78px] size-[59.111px] overflow-hidden">
        <div className="absolute inset-[4.69%_7.81%_7.81%_4.69%]">
          <div className="absolute inset-[0_-1.79%_-7.14%_0]">
            <img
              src={proofData.emojiAssets.birthday}
              alt=""
              className="block size-full max-w-none"
            />
          </div>
        </div>
      </div>
    );
  }

  if (type === "star") {
    return (
      <div className="absolute left-[42.56px] top-[147.78px] size-[59.111px] overflow-hidden">
        <div className="absolute inset-[17.19%_7.81%_7.81%_7.81%]">
          <div className="absolute inset-[0_0_-5.21%_0]">
            <img
              src={proofData.emojiAssets.starHead}
              alt=""
              className="block size-full max-w-none"
            />
          </div>
        </div>
        <div className="absolute bottom-1/4 left-1/4 right-1/4 top-1/2">
          <div className="absolute inset-[-3.13%_-4.69%_-9.38%_-1.56%]">
            <img
              src={proofData.emojiAssets.starMouth}
              alt=""
              className="block size-full max-w-none"
            />
          </div>
        </div>
        <div className="absolute inset-[10.85%_15.99%_57.72%_15.99%]">
          <div className="absolute inset-[0_0_-4.74%_0]">
            <img
              src={proofData.emojiAssets.starEyes}
              alt=""
              className="block size-full max-w-none"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute left-[42.56px] top-[147.78px] size-[59.111px] overflow-hidden">
      <div
        className="absolute inset-[1.12%_-5.29%_-8.26%_-5.29%] flex items-center justify-center"
        style={{ containerType: "size" }}
      >
        <div className="h-[hypot(33.9149cqw,60.6237cqh)] w-[hypot(66.0851cqw,-39.3763cqh)] flex-none -rotate-30">
          <div className="relative size-full">
            <div className="absolute inset-[0_0_-5.21%_0]">
              <img
                src={proofData.emojiAssets.tearsHead}
                alt=""
                className="block size-full max-w-none"
              />
            </div>
          </div>
        </div>
      </div>
      <div
        className="absolute inset-[14.8%_10.96%_12.16%_7.56%] flex items-center justify-center"
        style={{ containerType: "size" }}
      >
        <div className="h-[hypot(27.6289cqw,53.3864cqh)] w-[hypot(72.3711cqw,-46.6136cqh)] flex-none -rotate-30">
          <div className="relative size-full">
            <div className="absolute inset-[-1.73%_0_-5.21%_0]">
              <img
                src={proofData.emojiAssets.tearsFace}
                alt=""
                className="block size-full max-w-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProofSection() {
  const { summaryWidget } = proofData;

  return (
    <section
      id="proof"
      className="relative flex w-full flex-col items-center gap-[170px] overflow-hidden bg-white px-[24px] py-[80px] xl:px-[60px]"
    >
      {/* Concentric Rings Background */}
      <div className="pointer-events-none absolute left-1/2 top-[466px] size-[1498px] -translate-x-1/2">
        <div className="absolute inset-[0_0_-0.53%_0]">
          <img
            src={proofData.concentricRingsSvg}
            alt=""
            className="block size-full max-w-none"
          />
        </div>
      </div>

      {/* Section Header */}
      <div className="relative z-10 flex w-full flex-col items-center">
        <div className="flex flex-col items-center gap-[24px]">
          <div className="flex flex-col items-center gap-[24px]">
            <div className="flex items-center gap-[8px] rounded-[100px] bg-[#f1e4ff] px-[12px] py-[8px]">
              <span className="relative size-[4px] shrink-0">
                <img
                  src={proofData.badgeDot}
                  alt=""
                  className="block size-full max-w-none"
                />
              </span>
              <span className="font-cascadia text-[14px] leading-[16.2px] uppercase whitespace-nowrap text-[#9f4cff]">
                {proofData.badge}
              </span>
            </div>

            <h2 className="w-full max-w-[646px] text-center font-serif-display text-[48px] leading-none text-[#0a0a0a] sm:text-[72px]">
              {proofData.headline}
            </h2>
          </div>

          <p className="w-full max-w-[646px] text-center font-inter-tight text-[14px] leading-[1.5] text-[#525252]">
            {proofData.description}
          </p>
        </div>
      </div>

      {/* Layered Meeting Notes Widget + Stats */}
      <div className="relative z-10 flex w-full max-w-[1320px] flex-col items-center gap-[52px]">
        {/* Meeting Notes Folder Widget */}
        <div className="flex h-[350px] w-full justify-center sm:h-[420px] md:h-[466.667px]">
          <div className="relative h-[466.667px] w-[441px] shrink-0 origin-top scale-[0.72] rounded-[35.778px] bg-[#08080e] sm:scale-90 md:scale-100">
          {/* Dot Borders */}
          <div className="pointer-events-none">
            <div className="absolute bottom-[14px] left-[412.22px] flex h-[407.556px] w-[11.667px] items-center justify-center">
              <div className="flex-none rotate-90">
                <div className="relative h-[11.667px] w-[407.556px]">
                  <img
                    src={proofData.dotPatterns.right}
                    alt=""
                    className="block size-full max-w-none"
                  />
                </div>
              </div>
            </div>
            <div className="absolute bottom-[14px] left-[16.33px] flex h-[407.556px] w-[11.667px] items-center justify-center">
              <div className="flex-none rotate-90">
                <div className="relative h-[11.667px] w-[407.556px]">
                  <img
                    src={proofData.dotPatterns.left}
                    alt=""
                    className="block size-full max-w-none"
                  />
                </div>
              </div>
            </div>
            <div className="absolute left-[16.33px] top-[19.44px] h-[11.667px] w-[407.556px]">
              <img
                src={proofData.dotPatterns.top}
                alt=""
                className="block size-full max-w-none"
              />
            </div>
          </div>

          {/* Floating Tilted Note Cards */}
          {proofData.floatingCards.map((card) => (
            <div
              key={card.id}
              className={`absolute flex -translate-x-1/2 items-center justify-center ${card.positionClass} ${card.containerSizeClass}`}
            >
              <div className={`flex-none ${card.rotationClass}`}>
                <div className="relative h-[272.222px] w-[238px] overflow-hidden rounded-[24.889px] border-[0.778px] border-solid border-[#d9dbe1] bg-[#fbfbfb] shadow-[0px_-0.778px_100.644px_0px_rgba(0,0,0,0.1)]">
                  <div className="absolute left-[23.12px] top-[calc(50%-10.11px)] flex w-[190.556px] -translate-y-1/2 flex-col items-start gap-[12.444px]">
                    {Array.from({ length: 6 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="h-[7px] w-full shrink-0 rounded-[32.667px] bg-[#dfe5f0]"
                      />
                    ))}
                  </div>

                  <div className="absolute left-[42.56px] top-[184.33px] h-[223.614px] w-[359.407px]">
                    <div className="absolute inset-[-89.25%_-55.53%_-89.25%_-34.56%]">
                      <img
                        src={card.glow1}
                        alt=""
                        className="block size-full max-w-none"
                      />
                    </div>
                  </div>

                  <div className="absolute left-[-114.55px] top-[122.11px] flex h-[423.168px] w-[384.156px] items-center justify-center">
                    <div className="flex-none rotate-[123.28deg]">
                      <div className="relative h-[223.614px] w-[359.407px]">
                        <div className="absolute inset-[-89.25%_-55.53%_-89.25%_-34.56%]">
                          <img
                            src={card.glow2}
                            alt=""
                            className="block size-full max-w-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="font-trispace absolute left-[23.12px] top-[40px] -translate-y-1/2 text-[17.111px] leading-[23.333px] tracking-[-0.3422px] whitespace-nowrap text-[rgba(29,29,40,0.8)]">
                    {card.title}
                  </p>

                  <p className="font-trispace absolute left-[213.67px] top-[228.28px] -translate-x-full -translate-y-1/2 text-right text-[43.556px] font-medium leading-normal tracking-[-0.8711px] whitespace-nowrap text-[rgba(29,29,40,0.2)]">
                    {card.count}
                  </p>

                  <CardEmoji type={card.emojiType} />
                </div>
              </div>
            </div>
          ))}

          {/* Folder Overlay + Summary */}
          <div className="absolute left-[3.89px] top-[206.11px] h-[256.667px] w-[433.222px] rounded-[54.444px] bg-[#09090e]" />
          <div className="absolute left-1/2 top-[165.67px] h-[290.889px] w-[420.778px] -translate-x-1/2">
            <img
              src={summaryWidget.overlayVector}
              alt=""
              width={420.778}
              height={290.889}
              className="block size-full max-w-none"
            />
          </div>

          <div className="absolute left-[32.89px] top-[189.44px] flex w-[142px] flex-col items-start gap-[3px] leading-[1.5]">
            <p className="w-full font-inter-tight text-[21.778px] font-medium text-white">
              {summaryWidget.title}
            </p>
            <p className="w-full font-inter-tight text-[16px] font-light text-[rgba(255,255,255,0.5)]">
              {summaryWidget.subtitle}
            </p>
          </div>

          <p className="absolute left-[31.89px] top-[412.11px] -translate-y-1/2 font-inter-tight text-[54.444px] font-medium leading-[1.65] whitespace-nowrap text-white">
            {summaryWidget.count}
          </p>
          <p className="absolute left-[112.78px] top-[409.11px] font-inter-tight text-[18.667px] font-light leading-[1.5] whitespace-nowrap text-[rgba(255,255,255,0.5)]">
            {summaryWidget.countLabel}
          </p>

          {/* Glowing AI Star Action Button */}
          <div className="absolute left-[335.22px] top-[358.56px] size-[73.889px]">
            {/* Outer Glow Layers */}
            <div className="pointer-events-none">
              <div className="absolute left-[10.54px] top-[43.95px] h-[20.678px] w-[51.419px] mix-blend-plus-lighter">
                <div className="absolute inset-[-133.33%_-53.62%]">
                  <img
                    src={summaryWidget.aiButton.glow4}
                    alt=""
                    className="block size-full max-w-none"
                  />
                </div>
              </div>
              <div className="absolute left-[-0.76px] top-[21.89px] h-[45.078px] w-[73.889px]">
                <div className="absolute inset-[-91.74%_-55.97%]">
                  <img
                    src={summaryWidget.aiButton.glow3}
                    alt=""
                    className="block size-full max-w-none"
                  />
                </div>
              </div>
              <div className="absolute left-[calc(50%-0.7px)] top-[6.59px] h-[60.379px] w-[83.676px] -translate-x-1/2">
                <div className="absolute inset-[-68.49%_-49.42%]">
                  <img
                    src={summaryWidget.aiButton.glow2}
                    alt=""
                    className="block size-full max-w-none"
                  />
                </div>
              </div>
              <div className="absolute left-[21.84px] top-[47.4px] h-[17.232px] w-[28.949px] mix-blend-plus-lighter">
                <div className="absolute inset-[-112%_-66.67%]">
                  <img
                    src={summaryWidget.aiButton.glow1}
                    alt=""
                    className="block size-full max-w-none"
                  />
                </div>
              </div>
              <div className="absolute left-[calc(50%-0.63px)] top-[63.45px] h-[1.93px] w-[9.65px] -translate-x-1/2 rounded-[137.715px] bg-[#9bc5ed] shadow-[0px_0.551px_2.757px_0px_white,0px_-0.551px_5.514px_0px_rgba(255,255,255,0.3),0px_-0.551px_2.757px_0px_white] blur-[0.276px]" />
            </div>

            {/* Inner Orb */}
            <div className="absolute left-[calc(50%-0.04px)] top-1/2 size-[73.889px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[3.122px] border-solid border-[#252535] bg-[#0c0e0f]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full mix-blend-plus-lighter"
                style={{
                  background:
                    "radial-gradient(circle at 50% 100%, rgba(139,38,255,1) 0%, rgba(139,38,255,0) 70%)",
                }}
              />
              <div className="pointer-events-none">
                <div className="absolute left-[11.17px] top-[48.46px] h-[20.678px] w-[51.419px] mix-blend-plus-lighter">
                  <div className="absolute inset-[-133.33%_-53.62%]">
                    <img
                      src={summaryWidget.aiButton.glow4}
                      alt=""
                      className="block size-full max-w-none"
                    />
                  </div>
                </div>
                <div className="absolute left-[-0.14px] top-[26.4px] h-[45.078px] w-[73.889px]">
                  <div className="absolute inset-[-91.74%_-55.97%]">
                    <img
                      src={summaryWidget.aiButton.glow3}
                      alt=""
                      className="block size-full max-w-none"
                    />
                  </div>
                </div>
                <div className="absolute left-[calc(50%-0.07px)] top-[11.1px] h-[60.379px] w-[83.676px] -translate-x-1/2">
                  <div className="absolute inset-[-68.49%_-49.42%]">
                    <img
                      src={summaryWidget.aiButton.glow5}
                      alt=""
                      className="block size-full max-w-none"
                    />
                  </div>
                </div>
                <div className="absolute left-[22.47px] top-[51.91px] h-[17.232px] w-[28.949px] mix-blend-plus-lighter">
                  <div className="absolute inset-[-112%_-66.67%]">
                    <img
                      src={summaryWidget.aiButton.glow6}
                      alt=""
                      className="block size-full max-w-none"
                    />
                  </div>
                </div>
                <div className="absolute left-1/2 top-[67.96px] h-[1.93px] w-[9.65px] -translate-x-1/2 rounded-[137.715px] bg-[#9bc5ed] shadow-[0px_0.551px_2.757px_0px_white,0px_-0.551px_5.514px_0px_rgba(255,255,255,0.3),0px_-0.551px_2.757px_0px_white] blur-[0.276px]" />
              </div>

              <div className="absolute left-[calc(50%+0.04px)] top-[-15.56px] size-[100.333px] -translate-x-1/2 mix-blend-plus-lighter">
                <img
                  src={summaryWidget.aiButton.dots}
                  alt=""
                  className="block size-full max-w-none"
                />
              </div>

              <div className="absolute left-[10.75px] top-[6.94px] flex h-[8.219px] w-[9.52px] items-center justify-center mix-blend-soft-light">
                <div className="flex-none rotate-[52.16deg]">
                  <div className="relative h-[10.011px] w-[2.632px]">
                    <div className="absolute inset-[-8.26%_-31.43%]">
                      <img
                        src={summaryWidget.aiButton.highlight}
                        alt=""
                        className="block size-full max-w-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute left-[71.27px] top-[6.62px] h-[68.375px] w-[2.068px] rounded-[137.715px] bg-gradient-to-b from-white to-[rgba(255,255,255,0)] mix-blend-soft-light blur-[1.034px]" />

              <div className="absolute left-[calc(50%+0.09px)] top-[calc(50%+0.09px)] size-[29.66px] -translate-x-1/2 -translate-y-1/2">
                <img
                  src={summaryWidget.aiButton.star}
                  alt="AI star"
                  className="block size-full max-w-none"
                />
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* 3 Stats Cards */}
        <div className="grid w-full grid-cols-1 gap-[12px] md:grid-cols-3">
          {proofData.stats.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col items-start gap-[32px] rounded-[16px] bg-white p-[20px] drop-shadow-[2px_0px_15px_rgba(177,174,176,0.25)]"
            >
              <div className="flex h-[32px] shrink-0 items-center justify-center rounded-[8px] bg-[#f1e4ff] px-[16px] py-[8px]">
                <span className="font-cascadia text-[14px] leading-[1.6] uppercase whitespace-nowrap text-[#9f4cff]">
                  {stat.badge}
                </span>
              </div>

              <div className="flex w-full flex-col items-start gap-[16px] leading-[1.2] text-[#2a2a2a]">
                <p className="font-helvetica text-[80px] font-medium leading-[1.1]">
                  {stat.value}
                </p>
                <p className="font-helvetica text-[16px]">{stat.label}</p>
              </div>

              <p className="font-helvetica text-[14px] leading-[1.2] text-[#525252]">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
