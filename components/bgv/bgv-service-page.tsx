"use client";

import React from "react";
import Image from "next/image";
import {
  BgvHero,
  BgvWhyImportant,
  BgvCapabilities,
  BgvHowItWorks,
  BgvStats,
  BgvContactCta,
} from "./index";
import {
  BgvCertificationProps,
  BgvClientSideProps,
  BgvEndUserSideProps,
  BgvSectionKey,
  BgvServicePageData,
} from "./types";

interface BgvServicePageProps {
  data: BgvServicePageData;
}

function BgvClientSideSection({
  title,
  subtitle,
  componentsHeading = "Verification Components:",
  items,
}: BgvClientSideProps) {
  return (
    <section
      id="client-side"
      className="relative w-full py-10 sm:py-12 md:py-16 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Text + Components */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.35] sm:leading-[1.35] lg:leading-[1.36] mb-5">
              {title}
            </h2>
            <p className="text-base sm:text-lg font-medium text-white/85 leading-[1.5] mb-6">
              {subtitle}
            </p>
            {items.length > 0 && (
              <>
                <h3 className="text-lg sm:text-xl font-semibold text-[#b0daff] mb-3.5">
                  {componentsHeading}
                </h3>
                <div className="flex flex-col gap-3">
                  {items.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-[14px] bg-white/[0.04] border border-white/10 hover:border-[#b0daff]/40 transition-colors"
                    >
                      <h4 className="text-base sm:text-lg font-semibold text-white mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-white/80 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Right Dashboard Image */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[726px] aspect-[726/322] rounded-[18px] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.85)] border border-white/15 transition-transform duration-500 hover:scale-[1.01]">
              <Image
                src="/images/bgv-v2/client-dashboard.png"
                alt={title}
                fill
                className="object-cover opacity-95"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BgvEndUserSideSection({
  title,
  subtitle,
  points,
  showcaseImage,
}: BgvEndUserSideProps) {
  return (
    <section
      id="end-user-side"
      className="relative w-full py-10 sm:py-12 md:py-16 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Visual Showcase */}
          <div className="lg:col-span-6 flex justify-center order-2 lg:order-1">
            <div className="relative w-full max-w-[784px] aspect-[784/424] rounded-[18px] overflow-hidden bg-[#d9d9d9]/95 shadow-[0_25px_60px_rgba(0,0,0,0.85)] border border-white/15">
              {showcaseImage ? (
                <Image
                  src={showcaseImage}
                  alt={title}
                  fill
                  className="object-cover"
                />
              ) : null}
            </div>
          </div>

          {/* Right Text + Supporting Points */}
          <div className="lg:col-span-6 flex flex-col justify-center order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.35] sm:leading-[1.35] lg:leading-[1.36] mb-5">
              {title}
            </h2>
            <p className="text-base sm:text-lg font-medium text-white/85 leading-[1.5] mb-6">
              {subtitle}
            </p>
            <ul className="flex flex-col gap-3">
              {points.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-white/90"
                >
                  <span className="mt-2 size-2 rounded-full bg-[#b0daff] shrink-0 shadow-[0_0_8px_#b0daff]" />
                  <span className="text-base sm:text-[17px] font-medium leading-relaxed text-white">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function BgvCertificationSection({ title, subtitle }: BgvCertificationProps) {
  return (
    <section
      id="certification"
      className="relative w-full py-10 sm:py-12 md:py-16 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="max-w-[1080px] mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white leading-[1.35] sm:leading-[1.35] lg:leading-[1.36] mb-4">
            {title}
          </h2>
          <p className="text-base sm:text-lg lg:text-[20px] font-medium text-white/85 leading-[1.5] max-w-[920px] mx-auto">
            {subtitle}
          </p>

          {/* Certification Logos (ISO 27001 & AICPA SOC 2 TYPE II) */}
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 mt-10 sm:mt-12">
            <div className="relative h-[120px] sm:h-[150px] md:h-[181px] w-[116px] sm:w-[145px] md:w-[174px]">
              <Image
                src="/images/bgv-v2/iso-27001.svg"
                alt="ISO 27001 Information Security Certified"
                fill
                className="object-contain"
              />
            </div>
            <div className="relative h-[120px] sm:h-[150px] md:h-[181px] w-[225px] sm:w-[280px] md:w-[339px]">
              <Image
                src="/images/bgv-v2/soc2-certified.svg"
                alt="AICPA SOC 2 Type II Certified"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const DEFAULT_SECTION_ORDER: BgvSectionKey[] = [
  "whyImportant",
  "capabilities",
  "howItWorks",
  "stats",
];

export default function BgvServicePage({ data }: BgvServicePageProps) {
  const order = data.sectionOrder ?? DEFAULT_SECTION_ORDER;

  const renderSection = (key: BgvSectionKey) => {
    switch (key) {
      case "whyImportant":
        return (
          <div key="whyImportant" id="why-important">
            <BgvWhyImportant {...data.whyImportant} />
          </div>
        );
      case "capabilities":
        return (
          <div key="capabilities" id="capabilities">
            <BgvCapabilities {...data.capabilities} />
          </div>
        );
      case "clientSide":
        return data.clientSide ? (
          <BgvClientSideSection key="clientSide" {...data.clientSide} />
        ) : null;
      case "endUserSide":
        return data.endUserSide ? (
          <BgvEndUserSideSection key="endUserSide" {...data.endUserSide} />
        ) : null;
      case "certification":
        return data.certification ? (
          <BgvCertificationSection key="certification" {...data.certification} />
        ) : null;
      case "howItWorks":
        return (
          <div key="howItWorks" id="how-it-works">
            <BgvHowItWorks {...data.howItWorks} />
          </div>
        );
      case "stats":
        return (
          <div key="stats" id="stats">
            <BgvStats {...data.stats} />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden selection:bg-[#b0daff] selection:text-black">
      {/* Ambient Radial Glows (Figma 1:126, 1:127, 1:128) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="hidden lg:block absolute right-[-200px] top-[22%] w-[760px] h-[760px] opacity-25 mix-blend-screen">
          <Image
            src="/images/bgv-v2/ellipse-glow.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>
        <div className="hidden lg:block absolute left-[-220px] top-[52%] w-[760px] h-[760px] opacity-25 mix-blend-screen">
          <Image
            src="/images/bgv-v2/ellipse-glow.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>
      </div>

      <main className="relative z-10 flex flex-col">
        {/* Hero Section */}
        <div id="hero">
          <BgvHero {...data.hero} />
        </div>

        {/* Ordered Content Sections */}
        {order.map(renderSection)}

        {/* Contact CTA Section */}
        <div id="contact">
          <BgvContactCta {...data.contactCta} />
        </div>
      </main>
    </div>
  );
}
