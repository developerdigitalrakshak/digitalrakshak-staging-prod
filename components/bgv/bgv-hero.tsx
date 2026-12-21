"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { BgvHeroProps } from "./types";

export default function BgvHero({
  headline = "Employee Background Verification Services You Can Rely On",
  subheadline = "Verify employee identities, employment history, educational qualifications and other critical credentials with DigitalRakshak™. Our comprehensive BGV solutions help organisations minimise hiring risks, prevent fraud and build a reliable workforce.",
  primaryButton = {
    text: "Get Started",
    href: "#contact",
  },
  secondaryButton = {
    text: "Explore Our Services",
    href: "#services",
  },
  images = {
    mainMockup: "/images/bgv/4aef0.png",
    leftCard: "/images/bgv/46bb4.png",
    rightCard: "/images/bgv/b69e7.png",
  },
}: BgvHeroProps) {
  return (
    <section className="relative w-full overflow-hidden pt-24 sm:pt-28 md:pt-32 lg:pt-36 pb-10 sm:pb-12 md:pb-14">
      {/* Background Video with instant poster and gradient overlay (identical to mobile-silent-verification-api) */}
      <div className="absolute inset-x-0 top-0 h-[560px] sm:h-[680px] md:h-[780px] lg:h-[923px] z-0 pointer-events-none overflow-hidden">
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
        <div className="hidden lg:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16">
        {/* Top Text & CTAs Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start mb-10 sm:mb-14 md:mb-16 lg:mb-20">
          {/* Main Headline */}
          <div className="lg:col-span-6 xl:col-span-7">
            <h1 className="text-3xl sm:text-4xl md:text-[42px] lg:text-[46px] xl:text-[56px] font-black text-white leading-[1.2] lg:leading-[1.32] tracking-tight">
              {headline}
            </h1>
          </div>

          {/* Subtitle & Buttons */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between pt-1">
            <p className="text-base sm:text-lg lg:text-[19px] xl:text-[22px] font-medium text-white leading-[1.35] mb-6 sm:mb-8">
              {subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {primaryButton.onClick ? (
                <button
                  type="button"
                  onClick={primaryButton.onClick}
                  className="inline-flex items-center justify-center h-[48px] px-6 sm:px-7 rounded-[18px] bg-[#b0daff] text-[#1e1e1e] font-medium text-[15px] sm:text-[17px] whitespace-nowrap transition-all hover:brightness-105 hover:scale-[1.02] active:scale-95 shadow-[inset_5px_-2px_8.7px_0px_rgba(0,132,255,0.42),2px_2px_5.7px_rgba(0,0,0,0.25)] cursor-pointer"
                >
                  {primaryButton.text}
                </button>
              ) : (
                <Link
                  href={primaryButton.href || "#"}
                  className="inline-flex items-center justify-center h-[48px] px-6 sm:px-7 rounded-[18px] bg-[#b0daff] text-[#1e1e1e] font-medium text-[15px] sm:text-[17px] whitespace-nowrap transition-all hover:brightness-105 hover:scale-[1.02] active:scale-95 shadow-[inset_5px_-2px_8.7px_0px_rgba(0,132,255,0.42),2px_2px_5.7px_rgba(0,0,0,0.25)]"
                >
                  {primaryButton.text}
                </Link>
              )}

              {secondaryButton.onClick ? (
                <button
                  type="button"
                  onClick={secondaryButton.onClick}
                  className="inline-flex items-center justify-center h-[48px] px-6 sm:px-7 rounded-[18px] bg-white text-[#1e1e1e] font-medium text-[15px] sm:text-[17px] whitespace-nowrap transition-all hover:bg-slate-100 hover:scale-[1.02] active:scale-95 shadow-[inset_5px_-2px_8.7px_0px_rgba(0,132,255,0.42),2px_2px_5.7px_rgba(0,0,0,0.25)] cursor-pointer"
                >
                  {secondaryButton.text}
                </button>
              ) : (
                <Link
                  href={secondaryButton.href || "#"}
                  className="inline-flex items-center justify-center h-[48px] px-6 sm:px-7 rounded-[18px] bg-white text-[#1e1e1e] font-medium text-[15px] sm:text-[17px] whitespace-nowrap transition-all hover:bg-slate-100 hover:scale-[1.02] active:scale-95 shadow-[inset_5px_-2px_8.7px_0px_rgba(0,132,255,0.42),2px_2px_5.7px_rgba(0,0,0,0.25)]"
                >
                  {secondaryButton.text}
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Visual Mockups Composition (Exact Proportional Figma Layout: 1042x678 center, 378x588 bottom-left, 392x344 top-right) */}
        <div className="relative w-full max-w-[1306px] mx-auto md:mb-[8%]">
          {/* Main Showcase / Background Dashboard */}
          <div className="relative w-full md:w-[79.8%] mx-auto aspect-[1042/678] rounded-[14px] sm:rounded-[18px] overflow-hidden shadow-2xl border border-white/10 z-10 transition-transform duration-500 hover:scale-[1.01]">
            <Image
              src={images.mainMockup}
              alt="DigitalRakshak BGV Platform Interface"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Left Floating Card Frame (overlaps bottom-left of main card & extends below) */}
          <div className="hidden md:block absolute left-0 bottom-[-24.5%] w-[28.9%] aspect-[378/588] rounded-[18px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/20 z-20 backdrop-blur-md transition-transform duration-300 hover:-translate-y-2">
            <Image
              src={images.leftCard}
              alt="Verification Process Card"
              fill
              className="object-cover opacity-95"
            />
          </div>

          {/* Right Floating Card Frame (sits 53px / 7.8% below top-right of main card) */}
          <div className="hidden md:block absolute right-0 top-[7.8%] w-[30%] aspect-[392/344] rounded-[18px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/20 z-20 backdrop-blur-md transition-transform duration-300 hover:-translate-y-2">
            <Image
              src={images.rightCard}
              alt="Verification Metric Summary"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Mobile preview cards list */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4 md:hidden">
          <div className="relative w-full aspect-[378/420] rounded-[14px] sm:rounded-[18px] overflow-hidden border border-white/10 shadow-lg">
            <Image
              src={images.leftCard}
              alt="Verification Process Card"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative w-full aspect-[392/320] rounded-[14px] sm:rounded-[18px] overflow-hidden border border-white/10 shadow-lg self-center">
            <Image
              src={images.rightCard}
              alt="Verification Metric Summary"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
