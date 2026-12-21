import type { Metadata } from "next";
import { BgvServicePage } from "@/components/bgv";
import { serviceData } from "./data";

export const metadata: Metadata = {
  title: "Credit History Verification Services | Credit Checks",
  description:
    "Review individual credit history information through a structured credit verification process. Manage credit checks and access relevant financial insights.",
  keywords: [
    "Credit History Verification",
    "Credit History Check",
    "Credit Background Verification",
    "Credit Profile Verification",
    "Financial Background Check",
  ],
  alternates: {
    canonical: "/credit-history-verification",
  },
};

export default function CreditHistoryVerificationPage() {
  return <BgvServicePage data={serviceData} />;
}
