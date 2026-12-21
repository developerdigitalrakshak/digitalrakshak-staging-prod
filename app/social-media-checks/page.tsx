import type { Metadata } from "next";
import { BgvServicePage } from "@/components/bgv";
import { serviceData } from "./data";

export const metadata: Metadata = {
  title: "Social Media Screening & Checks | DigitalRakshak™",
  description:
    "Public digital presence and social media screening services by DigitalRakshak™.",
};

export default function SocialMediaChecksPage() {
  return <BgvServicePage data={serviceData} />;
}
