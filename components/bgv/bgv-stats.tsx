"use client";

import React from "react";
import Image from "next/image";
import { BgvStatsProps } from "./types";

export default function BgvStats({
  heading = "Key Verification Statistics",
  subheading = "Proven impact in minimizing organizational risk and hiring discrepancies.",
  stats = [
    {
      value: "95%",
      title: "Completion Rate",
      description: "Structured verification completion",
    },
    {
      value: "500+",
      title: "Records Verified",
      description: "Consistent screening operations",
    },
    {
      value: "12 Hours",
      title: "Average Turnaround",
      description: "Fast verification processing",
    },
  ],
}: BgvStatsProps) {
  return (
    <section className="relative w-full py-10 sm:py-12 md:py-16 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Top Header (2-column on desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start mb-10 md:mb-14">
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-[1.35] sm:leading-[1.35] lg:leading-[1.36]">
              {heading}
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-base sm:text-lg font-normal text-white/85 leading-relaxed">
              {subheading}
            </p>
          </div>
        </div>

        {/* 3 Stats Grid with vertical left divider on each column */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 lg:gap-8">
          {stats.map((item, index) => (
            <div
              key={index}
              className="relative flex flex-col items-center text-center px-6 py-4 md:py-2"
            >
              {/* Left Vertical Divider Line (Figma Line 3) */}
              <div className="hidden md:block absolute left-0 top-0 bottom-0 w-[2px] overflow-hidden opacity-80">
                <Image
                  src="/images/bgv-v2/line-divider.svg"
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
              <div className="md:hidden w-24 h-[1px] bg-white/25 mb-6" />

              {/* Big Impact Metric */}
              <div className="text-5xl sm:text-6xl md:text-[52px] lg:text-[72px] xl:text-[92px] font-bold text-white tracking-tight leading-none mb-3 whitespace-nowrap">
                {item.value}
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl lg:text-[24px] font-normal text-white leading-snug mb-1.5">
                {item.title}
              </h3>

              {/* Subtext */}
              <p className="text-sm sm:text-base font-normal text-white/70 leading-normal max-w-[240px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
