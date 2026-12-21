import type { Metadata } from "next";
import { BgvServicePage } from "@/components/bgv";
import { serviceData } from "./data";

export const metadata: Metadata = {
  title: "Postgraduate (PG) Verification Services | DigitalRakshak™",
  description:
    "Postgraduate degree and diploma verification services by DigitalRakshak™.",
};

export default function PostgraduateVerificationPage() {
  return <BgvServicePage data={serviceData} />;
}
