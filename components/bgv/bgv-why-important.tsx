"use client";

import React from "react";
import Image from "next/image";
import { BgvWhyImportantProps } from "./types";

export default function BgvWhyImportant({
  title = "Automated Software",
  subtitle = "Manage verification requests through one organised platform.",
  features,
}: BgvWhyImportantProps) {
  const featureList = [
    features.topLeft,
    features.bottomLeft,
    features.topRight,
    features.bottomRight,
  ];

  return (
    <section className="relative w-full py-10 sm:py-12 md:py-16 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Tablet Mockup Image */}
          <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[420px] lg:min-h-[520px] rounded-[18px] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.85)] border border-white/15">
            <Image
              src="/images/bgv-v2/automated-tablet.png"
              alt={title}
              fill
              className="object-cover opacity-95"
            />
          </div>

          {/* Right Column: White Rounded Card */}
          <div className="lg:col-span-6 relative rounded-[28px] sm:rounded-[30px] bg-white p-6 sm:p-8 lg:p-10 flex flex-col justify-center shadow-[inset_5px_-2px_8.7px_0px_rgba(0,132,255,0.42),2px_2px_5.7px_0px_rgba(0,0,0,0.25)]">
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] xl:text-[42px] font-bold text-black leading-[1.35] sm:leading-[1.35] lg:leading-[1.36] mb-4">
              {title}
            </h2>
            <p className="text-base sm:text-lg lg:text-[19px] font-medium text-black/85 leading-[1.4] mb-6 sm:mb-7">
              {subtitle}
            </p>

            <ul className="flex flex-col gap-4 sm:gap-5">
              {featureList.map((item) => (
                <li key={item.id} className="flex items-start gap-3.5">
                  <div className="relative size-7 sm:size-8 shrink-0 mt-0.5">
                    <Image
                      src="/images/bgv-v2/icon-checklist.svg"
                      alt=""
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-[18px] font-semibold text-black leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] font-normal text-black/75 leading-snug mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
