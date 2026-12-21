import type { Metadata } from "next";
import { BgvServicePage } from "@/components/bgv";
import { serviceData } from "./data";

export const metadata: Metadata = {
  title: "Moonlighting & Dual Employment Screening | DigitalRakshak",
  description:
    "Gain better visibility into potential overlapping employment through UAN and Form 26AS-based screening. Make informed workforce decisions with a structured approach to employment verification.",
  keywords: [
    "Moonlighting Screening",
    "Dual Employment Screening",
    "UAN Based Employment Screening",
    "Form 26AS Verification",
    "Employee Background Verification",
  ],
  alternates: {
    canonical: "/moonlighting-itr-verification",
  },
};

export default function MoonlightingItrVerificationPage() {
  return <BgvServicePage data={serviceData} />;
}
