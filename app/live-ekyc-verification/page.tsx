import type { Metadata } from "next";
import { BgvServicePage } from "@/components/bgv";
import { serviceData } from "./data";

export const metadata: Metadata = {
  title: "Live e-KYC Verification Services | Digital Identity Checks",
  description:
    "Simplify identity checks with live e-KYC verification. Manage digital identity verification requests and monitor verification progress through one platform.",
  keywords: [
    "Live e-KYC Verification",
    "Digital KYC Verification",
    "Online Identity Verification",
    "Live Identity Verification",
    "Electronic Know Your Customer",
    "Digital Identity Verification Services",
  ],
  alternates: {
    canonical: "/live-ekyc-verification",
  },
};

export default function LiveEkycVerificationPage() {
  return <BgvServicePage data={serviceData} />;
}
