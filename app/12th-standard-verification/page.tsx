import type { Metadata } from "next";
import { BgvServicePage } from "@/components/bgv";
import { serviceData } from "./data";

export const metadata: Metadata = {
  title: "12th Standard Verification Services | DigitalRakshak™",
  description:
    "12th Standard senior secondary marksheet and board verification services by DigitalRakshak™.",
};

export default function TwelfthStandardVerificationPage() {
  return <BgvServicePage data={serviceData} />;
}
