"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BgvHeroProps } from "./types";

const HIGHLIGHT_KEYWORDS = new Set([
  "Verification",
  "Credit",
  "Identity",
  "Identities",
  "Academic",
  "Employment",
  "Screening",
  "Records",
  "Income",
  "Hiring",
]);

function renderHighlightedHeadline(headline: string) {
  const words = headline.split(" ");
  let highlightIndex = words.findIndex((w) =>
    HIGHLIGHT_KEYWORDS.has(w.replace(/[.,!?]/g, ""))
  );
  if (highlightIndex === -1 && words.length > 2) {
    highlightIndex = 2;
  }

  return words.map((word, idx) => {
    if (idx === highlightIndex) {
      return (
        <React.Fragment key={idx}>
          <span className="inline-block bg-white text-[#111] rounded-[24px] sm:rounded-[30px] px-4 sm:px-7 py-0.5 mx-1 shadow-[inset_5px_-2px_8.7px_0px_rgba(0,132,255,0.42),2px_2px_11.4px_0px_rgba(0,0,0,0.25)] leading-[1.2]">
            {word}
          </span>{" "}
        </React.Fragment>
      );
    }
    return <React.Fragment key={idx}>{word} </React.Fragment>;
  });
}

export default function BgvHero({
  headline = "Employee Background Verification Services You Can Rely On",
  subheadline = "Verify employee identities, employment history, educational qualifications and other critical credentials with DigitalRakshak™.",
  primaryButton = {
    text: "Get Started",
    href: "#contact",
  },
  secondaryButton = {
    text: "Explore Verification",
    href: "#client-side",
  },
}: BgvHeroProps) {
  return (
    <section className="relative w-full overflow-hidden pt-24 sm:pt-28 md:pt-32 lg:pt-36 pb-10 sm:pb-12 md:pb-14">
      {/* Background Video with instant poster and gradient overlay */}
      <div className="absolute inset-x-0 top-0 h-[560px] sm:h-[680px] md:h-[820px] lg:h-[960px] z-0 pointer-events-none overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/bg-frame-poster.jpg"
          className="w-full h-full object-cover object-bottom"
        >
          <source src="/bg-frame.webm" type="video/webm" />
          <source src="/bg-frame.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/80 lg:to-transparent" />
        <div className="hidden lg:block absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14">
        {/* Centered Headline, Subtitle & CTAs */}
        <div className="flex flex-col items-center text-center max-w-[1100px] mx-auto mb-10 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-[46px] lg:text-[52px] xl:text-[56px] font-black text-white leading-[1.3] sm:leading-[1.35] lg:leading-[1.42]">
            {renderHighlightedHeadline(headline)}
          </h1>

          <p className="text-sm sm:text-base md:text-[18px] font-medium text-white/90 leading-[1.5] max-w-[820px] mt-5 sm:mt-6 mb-7 sm:mb-8">
            {subheadline}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {primaryButton.onClick ? (
              <button
                type="button"
                onClick={primaryButton.onClick}
                className="inline-flex items-center justify-center h-[48px] px-7 sm:px-8 rounded-[18px] bg-[#b0daff] text-[#1e1e1e] font-medium text-[15px] sm:text-[18px] whitespace-nowrap transition-all hover:brightness-105 hover:scale-[1.02] active:scale-95 shadow-[inset_5px_-2px_8.7px_0px_rgba(0,132,255,0.42),2px_2px_5.7px_rgba(0,0,0,0.25)] cursor-pointer"
              >
                {primaryButton.text}
              </button>
            ) : (
              <Link
                href={primaryButton.href || "#"}
                className="inline-flex items-center justify-center h-[48px] px-7 sm:px-8 rounded-[18px] bg-[#b0daff] text-[#1e1e1e] font-medium text-[15px] sm:text-[18px] whitespace-nowrap transition-all hover:brightness-105 hover:scale-[1.02] active:scale-95 shadow-[inset_5px_-2px_8.7px_0px_rgba(0,132,255,0.42),2px_2px_5.7px_rgba(0,0,0,0.25)]"
              >
                {primaryButton.text}
              </Link>
            )}

            {secondaryButton.onClick ? (
              <button
                type="button"
                onClick={secondaryButton.onClick}
                className="inline-flex items-center justify-center h-[48px] px-7 sm:px-8 rounded-[18px] bg-white text-[#1e1e1e] font-medium text-[15px] sm:text-[18px] whitespace-nowrap transition-all hover:bg-slate-100 hover:scale-[1.02] active:scale-95 shadow-[inset_5px_-2px_8.7px_0px_rgba(0,132,255,0.42),2px_2px_5.7px_rgba(0,0,0,0.25)] cursor-pointer"
              >
                {secondaryButton.text}
              </button>
            ) : (
              <Link
                href={secondaryButton.href || "#"}
                className="inline-flex items-center justify-center h-[48px] px-7 sm:px-8 rounded-[18px] bg-white text-[#1e1e1e] font-medium text-[15px] sm:text-[18px] whitespace-nowrap transition-all hover:bg-slate-100 hover:scale-[1.02] active:scale-95 shadow-[inset_5px_-2px_8.7px_0px_rgba(0,132,255,0.42),2px_2px_5.7px_rgba(0,0,0,0.25)]"
              >
                {secondaryButton.text}
              </Link>
            )}
          </div>
        </div>

        {/* Centered Hero Mockup Composition (Laptop + Left & Right Floating Cards) */}
        <div className="relative w-full max-w-[1313px] mx-auto">
          {/* Center Laptop Showcase */}
          <div className="relative w-full md:w-[79.4%] mx-auto aspect-[1042/506] rounded-[14px] sm:rounded-[18px] overflow-hidden shadow-2xl border border-white/10 z-10 transition-transform duration-500 hover:scale-[1.01]">
            <Image
              src="/images/bgv-v2/hero-laptop.png"
              alt="DigitalRakshak BGV Platform Interface"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Left Floating Card */}
          <div className="hidden md:block absolute left-0 top-[12.6%] w-[22.4%] aspect-[294/266] rounded-[18px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.75)] border border-white/15 z-20 transition-transform duration-300 hover:-translate-y-2">
            <Image
              src="/images/bgv-v2/hero-left-card.png"
              alt="Verification Menu Card"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Floating Card */}
          <div className="hidden md:block absolute right-0 top-[34.2%] w-[20%] aspect-[262/254] rounded-[18px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.75)] border border-white/15 z-20 transition-transform duration-300 hover:-translate-y-2">
            <Image
              src="/images/bgv-v2/hero-right-card.png"
              alt="Verification Status Card"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Mobile preview cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4 md:hidden">
          <div className="relative w-full aspect-[294/266] rounded-[14px] overflow-hidden border border-white/15 shadow-lg">
            <Image
              src="/images/bgv-v2/hero-left-card.png"
              alt="Verification Menu Card"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative w-full aspect-[262/254] rounded-[14px] overflow-hidden border border-white/15 shadow-lg">
            <Image
              src="/images/bgv-v2/hero-right-card.png"
              alt="Verification Status Card"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
