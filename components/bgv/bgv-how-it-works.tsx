"use client";

import React from "react";
import Image from "next/image";
import { BgvHowItWorksProps } from "./types";

export default function BgvHowItWorks({
  title = "How It Works?",
  subtitle,
  steps = [
    {
      stepNumber: 1,
      title: "Information Collection",
      description: "Submit employee details to initiate verification.",
    },
    {
      stepNumber: 2,
      title: "Verification",
      description: "Background checks are conducted with applicant consent.",
    },
    {
      stepNumber: 3,
      title: "Review",
      description: "Review verification findings and status updates.",
    },
    {
      stepNumber: 4,
      title: "Report",
      description: "Access consolidated verification reports.",
    },
  ],
}: BgvHowItWorksProps) {
  const gridColsClass =
    steps.length === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section className="relative w-full py-10 sm:py-12 md:py-16 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-8">
        {/* Centered Header */}
        <div className="flex flex-col items-center text-center max-w-[980px] mx-auto mb-10 sm:mb-14">
          <span className="text-sm sm:text-[18px] font-medium uppercase tracking-wider text-white/80 mb-3">
            HOW WE WORK
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white leading-[1.35] sm:leading-[1.35] lg:leading-[1.36] mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-base sm:text-lg lg:text-[20px] font-medium text-white/85 leading-relaxed max-w-[860px]">
              {subtitle}
            </p>
          )}
        </div>

        {/* Steps Grid with Glowing Circular Badges + Arrows */}
        <div className={`grid ${gridColsClass} gap-x-6 gap-y-12 items-start`}>
          {steps.map((step, idx) => {
            const isLastInRow =
              steps.length === 4 ? (idx + 1) % 4 === 0 : (idx + 1) % 3 === 0;
            const showArrow = idx < steps.length - 1 && !isLastInRow;

            return (
              <div
                key={idx}
                className="relative flex flex-col items-center text-center px-2 group"
              >
                {/* Glowing Circle + Icon (exact Figma inset-[-10.42%_-17.92%_-15.42%_-7.92%]) */}
                <div className="relative size-[104px] sm:size-[120px] flex items-center justify-center mb-6">
                  <div className="absolute inset-0 rounded-full bg-blue-500/25 blur-2xl pointer-events-none transition-opacity duration-300 group-hover:opacity-100 opacity-80" />
                  <div className="absolute inset-[-10.42%_-17.92%_-15.42%_-7.92%] pointer-events-none">
                    <Image
                      src="/images/bgv-v2/step-circle-glow.svg"
                      alt=""
                      fill
                      className="object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="relative z-10 size-[44px] sm:size-[52.8px]">
                    <Image
                      src="/images/bgv-v2/step-icon.svg"
                      alt=""
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* Horizontal Arrow Connector on Desktop */}
                {showArrow && (
                  <div className="hidden lg:block absolute top-[58px] -right-[14%] w-[24%] h-[12px] pointer-events-none z-20">
                    <Image
                      src="/images/bgv-v2/step-arrow.svg"
                      alt=""
                      fill
                      className="object-contain"
                    />
                  </div>
                )}

                <h3 className="text-xl sm:text-2xl lg:text-[26px] font-semibold text-white leading-snug mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base lg:text-[17px] font-medium text-white/80 leading-relaxed max-w-[340px]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
