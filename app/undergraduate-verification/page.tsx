import type { Metadata } from "next";
import { BgvServicePage } from "@/components/bgv";
import { serviceData } from "./data";

export const metadata: Metadata = {
  title: "Undergraduate (UG) Verification Services | DigitalRakshak™",
  description:
    "Undergraduate degree and university transcript verification services by DigitalRakshak™.",
};

export default function UndergraduateVerificationPage() {
  return <BgvServicePage data={serviceData} />;
}
