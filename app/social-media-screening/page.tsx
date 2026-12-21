import type { Metadata } from "next";
import { BgvServicePage } from "@/components/bgv";
import { serviceData } from "./data";

export const metadata: Metadata = {
  title: "Social Media Screening Services | Candidate Background Checks",
  description:
    "Make informed hiring decisions with structured social media screening. Review relevant publicly available candidate information through an organised screening process.",
  keywords: [
    "Social Media Screening",
    "Social Media Background Check",
    "Social Media Verification",
    "Candidate Social Media Screening",
    "Online Presence Screening",
    "Digital Footprint Screening",
    "Employee Social Media Check",
  ],
  alternates: {
    canonical: "/social-media-screening",
  },
};

export default function SocialMediaScreeningPage() {
  return <BgvServicePage data={serviceData} />;
}
