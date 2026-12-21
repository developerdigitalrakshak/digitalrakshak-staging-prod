"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck, CheckCircle2, UserCheck, Activity } from "lucide-react";
import { BgvWhyImportantProps, FeatureItem } from "./types";

interface CardProps {
  feature: FeatureItem;
  icon: React.ReactNode;
}

function FeatureCard({ feature, icon }: CardProps) {
  return (
    <div className="flex flex-col items-center text-center max-w-[360px] mx-auto p-3 sm:p-4 transition-transform hover:-translate-y-1 duration-200">
      {/* Icon with glowing circular badge */}
      <div className="relative size-[56px] mb-4 flex items-center justify-center rounded-full bg-[#b0daff]/15 border border-[#b0daff]/35 shadow-[0_0_24px_rgba(176,218,255,0.2)] text-[#b0daff]">
        {icon}
      </div>

      <h3 className="text-lg sm:text-xl lg:text-[20px] xl:text-[22px] font-semibold text-white leading-snug mb-2.5">
        {feature.title}
      </h3>
      <p className="text-sm sm:text-base xl:text-[16px] font-normal sm:font-medium text-white/80 leading-relaxed max-w-[320px]">
        {feature.description}
      </p>
    </div>
  );
}

export default function BgvWhyImportant({
  title = "Why Is Employee Background Verification Important?",
  subtitle = "Make informed hiring decisions by verifying employee information and protecting your organisation from potential risks.",
  centerImage = "/images/bgv/05f01.png",
  features = {
    topLeft: {
      id: "1",
      title: "Prevent Resume Fraud",
      description: "Identify false qualifications, employment details and misleading information.",
      iconSrc: "",
    },
    bottomLeft: {
      id: "2",
      title: "Verify Employee Credentials",
      description: "Validate identity, address, education and previous employment records.",
      iconSrc: "/images/bgv/16b77.svg",
    },
    topRight: {
      id: "3",
      title: "Reduce Business Risks",
      description: "Minimise financial losses, compliance issues and reputational damage.",
      iconSrc: "/images/bgv/53705.svg",
    },
    bottomRight: {
      id: "4",
      title: "Build Workforce Trust",
      description: "Create a reliable workplace with informed and verified hiring decisions.",
      iconSrc: "/images/bgv/dea7e.svg",
    },
  },
}: BgvWhyImportantProps) {
  return (
    <section className="relative w-full py-10 sm:py-12 md:py-14 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 -translate-y-1/2 right-[-250px] w-[600px] md:w-[848px] h-[600px] md:h-[848px] pointer-events-none opacity-30 mix-blend-screen -z-10">
        <Image
          src="/images/bgv/4ab3d.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-[1120px] mx-auto mb-10 md:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[42px] font-bold text-white leading-tight md:leading-[52px] mb-4 tracking-tight">
            {title}
          </h2>
          <p className="text-base sm:text-lg lg:text-[18px] font-normal sm:font-medium text-white/80 leading-relaxed max-w-[860px] mx-auto">
            {subtitle}
          </p>
        </div>

        {/* 3-Column Desktop Layout (Left 2 cards | Center Image | Right 2 cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 xl:gap-8 items-center">
          {/* Left Column (2 Feature Cards) */}
          <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-8 lg:gap-12 xl:gap-14">
            <FeatureCard
              feature={features.topLeft}
              icon={<ShieldCheck className="size-6" />}
            />
            <FeatureCard
              feature={features.bottomLeft}
              icon={<CheckCircle2 className="size-6" />}
            />
          </div>

          {/* Center Column (Prominent Phone/UI Mockup Card) */}
          <div className="md:col-span-2 lg:col-span-4 xl:col-span-6 flex justify-center order-first lg:order-none">
            <div className="relative w-full max-w-[483px] aspect-[483/528] rounded-[24px] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.85)] border border-white/20 transition-transform duration-500 hover:scale-[1.02]">
              <Image
                src={centerImage}
                alt="Verification Dashboard in action"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column (2 Feature Cards) */}
          <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-8 lg:gap-12 xl:gap-14">
            <FeatureCard
              feature={features.topRight}
              icon={<UserCheck className="size-6" />}
            />
            <FeatureCard
              feature={features.bottomRight}
              icon={<Activity className="size-6" />}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
