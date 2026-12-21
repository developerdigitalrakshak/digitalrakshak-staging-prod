import type { Metadata } from "next";
import { BgvServicePage } from "@/components/bgv";
import { serviceData } from "./data";

export const metadata: Metadata = {
  title: "10th Standard Verification Services | DigitalRakshak™",
  description:
    "10th Standard academic marksheet and board certificate verification services by DigitalRakshak™.",
};

export default function TenthStandardVerificationPage() {
  return <BgvServicePage data={serviceData} />;
}
