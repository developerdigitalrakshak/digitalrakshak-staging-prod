import type { Metadata } from "next";
import { BgvServicePage } from "@/components/bgv";
import { serviceData } from "./data";

export const metadata: Metadata = {
  title: "Court & Police Verification Services | Background Checks",
  description:
    "Support informed hiring decisions with structured court record checks and police verification. Manage candidate verification requests through an organised workflow.",
  keywords: [
    "Court & Police Verification",
    "Court Record Check",
    "Police Verification",
    "Court Record Verification",
    "Criminal Record Check India",
    "Police Background Verification",
    "Employee Police Verification",
  ],
  alternates: {
    canonical: "/court-police-verification",
  },
};

export default function CourtPoliceVerificationPage() {
  return <BgvServicePage data={serviceData} />;
}
