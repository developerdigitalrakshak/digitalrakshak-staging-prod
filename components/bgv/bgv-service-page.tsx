"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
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
  showcaseImage,
}: BgvClientSideProps) {
  return (
    <section id="client-side" className="relative w-full py-10 sm:py-12 md:py-14 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[44px] font-bold text-white leading-tight mb-5 tracking-tight">
              {title}
            </h2>
            <p className="text-base sm:text-lg lg:text-[18px] font-normal sm:font-medium text-white/80 leading-relaxed mb-8">
              {subtitle}
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#b0daff] mb-5">
              {componentsHeading}
            </h3>
            <div className="flex flex-col gap-5">
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-[18px] bg-white/[0.04] border border-white/10 hover:border-[#b0daff]/40 transition-colors"
                >
                  <h4 className="text-lg sm:text-xl font-semibold text-white mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[705px] aspect-[705/697] rounded-[24px] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.85)] border border-white/20 transition-transform duration-500 hover:scale-[1.01]">
              <Image
                src={showcaseImage}
                alt={title}
                fill
                className="object-cover"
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
    <section id="end-user-side" className="relative w-full py-10 sm:py-12 md:py-14 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 flex justify-center order-2 lg:order-1">
            <div className="relative w-full max-w-[705px] aspect-[705/506] rounded-[24px] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.85)] border border-white/20 transition-transform duration-500 hover:scale-[1.01]">
              <Image
                src={showcaseImage}
                alt={title}
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[44px] font-bold text-white leading-tight mb-5 tracking-tight">
              {title}
            </h2>
            <p className="text-base sm:text-lg lg:text-[18px] font-normal sm:font-medium text-white/80 leading-relaxed mb-8">
              {subtitle}
            </p>
            <ol className="flex flex-col gap-4 sm:gap-5">
              {points.map((point, index) => (
                <li
                  key={index}
                  className="flex items-center gap-4 text-white/90 group transition-all duration-200 hover:translate-x-1.5"
                >
                  <span className="flex items-center justify-center size-8 sm:size-9 rounded-full bg-white/10 border border-white/20 text-white font-semibold text-sm sm:text-base shrink-0 group-hover:bg-[#b0daff] group-hover:text-black transition-colors">
                    {index + 1}
                  </span>
                  <span className="text-base sm:text-lg lg:text-[20px] font-medium leading-snug text-white">
                    {point}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function BgvCertificationSection({ title, subtitle, note }: BgvCertificationProps) {
  return (
    <section id="certification" className="relative w-full py-10 sm:py-12 md:py-14 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="max-w-[1120px] mx-auto text-center p-8 sm:p-10 rounded-[24px] bg-white/[0.03] border border-white/15">
          <div className="inline-flex items-center justify-center size-14 rounded-full bg-[#b0daff]/15 border border-[#b0daff]/30 text-[#b0daff] mb-5">
            <ShieldCheck className="size-7" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-white leading-tight mb-4 tracking-tight">
            {title}
          </h2>
          <p className="text-base sm:text-lg lg:text-[18px] font-normal sm:font-medium text-white/80 leading-relaxed max-w-[880px] mx-auto">
            {subtitle}
          </p>
          {note && (
            <p className="mt-6 text-xs sm:text-sm font-medium text-[#b0daff]/80 tracking-wide uppercase">
              {note}
            </p>
          )}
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
