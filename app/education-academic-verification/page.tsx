import type { Metadata } from "next";
import { BgvServicePage } from "@/components/bgv";
import { serviceData } from "./data";

export const metadata: Metadata = {
  title: "Education Verification Services | Academic Background Checks",
  description:
    "Verify candidate academic qualifications with structured education verification for 10th, 12th, UG and PG credentials. Manage education checks through one platform.",
  keywords: [
    "Education Verification",
    "Education Background Verification",
    "Academic Verification",
    "Education Background Check",
    "10th Certificate Verification",
    "12th Certificate Verification",
    "Degree Verification",
    "UG Verification",
    "PG Verification",
  ],
  alternates: {
    canonical: "/education-academic-verification",
  },
};

export default function EducationAcademicVerificationPage() {
  return <BgvServicePage data={serviceData} />;
}
