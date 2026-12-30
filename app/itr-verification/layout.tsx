import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ITR Verification API – Income Tax Return & Income Check",
  description:
    "Verify ITR filing status, acknowledgment numbers, reported income and tax details with DigitalRakshak's ITR Verification API.",
  keywords: [
    "ITR Verification API",
    "Income Tax Return Verification API",
    "ITR Verification Online API",
    "ITR Acknowledgment Verification",
    "PAN-Based ITR Verification",
    "Income Verification API",
    "ITR Filing Status Check",
  ],
  alternates: {
    canonical: "/itr-verification",
  },
  openGraph: {
    title: "ITR Verification API – Income Tax Return & Income Check",
    description:
      "Verify ITR filing status, acknowledgment numbers, reported income and tax details with DigitalRakshak's ITR Verification API.",
    url: "https://digitalrakshak.com/itr-verification",
    siteName: "DigitalRakshak",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: "ITR Verification API – Income Tax Return & Income Check",
    description:
      "Verify ITR filing status, acknowledgment numbers, reported income and tax details with DigitalRakshak's ITR Verification API.",
  },
};

export default function ITRVerificationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
