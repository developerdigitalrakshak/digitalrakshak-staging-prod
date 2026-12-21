import type { Metadata } from "next";
import { BgvServicePage } from "@/components/bgv";
import { serviceData } from "./data";

export const metadata: Metadata = {
  title: "ITR Verification Services | Income Tax Return Verification",
  description:
    "Verify submitted Income Tax Return information through a structured ITR verification process. Review income details and manage verification requests efficiently.",
  keywords: [
    "ITR Verification",
    "Income Tax Return Verification",
    "ITR Document Verification",
    "Income Verification",
    "Financial Background Verification",
  ],
  alternates: {
    canonical: "/income-tax-return-verification",
  },
};

export default function IncomeTaxReturnVerificationPage() {
  return <BgvServicePage data={serviceData} />;
}
