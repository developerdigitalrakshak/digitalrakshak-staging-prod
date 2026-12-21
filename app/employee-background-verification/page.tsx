import type { Metadata } from "next";
import { BgvServicePage } from "@/components/bgv";
import { serviceData } from "./data";

export const metadata: Metadata = {
  title: "Employee Background Verification Services | DigitalRakshak",
  description:
    "Simplify employee background verification with ID, address and employment checks. Manage candidate screening through a structured verification workflow.",
  keywords: [
    "Employee Background Verification",
    "Employee Verification",
    "Employee ID Verification",
    "Address Verification",
    "Employment Verification",
  ],
  alternates: {
    canonical: "/employee-background-verification",
  },
};

export default function EmployeeBackgroundVerificationPage() {
  return <BgvServicePage data={serviceData} />;
}
