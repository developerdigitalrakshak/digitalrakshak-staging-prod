import type { Metadata } from "next";
import { siteRobots } from "@/lib/site";

export const metadata: Metadata = {
  title: "Document Forgery Detection API – Detect Tampered KYC Documents",
  description:
    "Analyse KYC and financial documents for image manipulation, altered text and suspicious metadata with DigitalRakshak’s Document Forgery Detection API.",
  keywords: [
    "Document Forgery Detection API",
    "document tampering detection",
    "fake document detection API",
    "image forgery detection",
    "KYC document fraud detection",
    "document manipulation detection",
  ],
  alternates: {
    canonical: "/document-forgery-detection",
  },
  openGraph: {
    title: "Document Forgery Detection API – Detect Tampered KYC Documents",
    description:
      "Analyse KYC and financial documents for image manipulation, altered text and suspicious metadata with DigitalRakshak’s Document Forgery Detection API.",
    url: "https://digitalrakshak.com/document-forgery-detection",
    siteName: "DigitalRakshak",
    type: "website",
  },
  robots: siteRobots,
  twitter: {
    card: "summary_large_image",
    title: "Document Forgery Detection API – Detect Tampered KYC Documents",
    description:
      "Analyse KYC and financial documents for image manipulation, altered text and suspicious metadata with DigitalRakshak’s Document Forgery Detection API.",
  },
};

export default function DocumentForgeryDetectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
