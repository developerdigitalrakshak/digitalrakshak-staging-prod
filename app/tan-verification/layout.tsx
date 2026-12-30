import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TAN Verification API for Businesses | DigitalRakshak",
  description:
    "Verify TAN numbers with DigitalRakshak's TAN Verification API. Check deductor details, registration status and AO jurisdiction information.",
  keywords: [
    "TAN Verification API",
    "TAN Verification",
    "TAN Number Verification",
    "TAN Check API",
    "Tax Deduction and Collection Account Number Verification",
    "TAN Number Check",
    "TAN Status Check",
    "Deductor Verification",
    "AO Code Verification",
    "TAN API Integration",
    "Business TAN Verification",
  ],
  alternates: {
    canonical: "/tan-verification",
  },
  openGraph: {
    title: "TAN Verification API for Businesses | DigitalRakshak",
    description:
      "Verify TAN numbers with DigitalRakshak's TAN Verification API. Check deductor details, registration status and AO jurisdiction information.",
    url: "https://digitalrakshak.com/tan-verification",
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
    title: "TAN Verification API for Businesses | DigitalRakshak",
    description:
      "Verify TAN numbers with DigitalRakshak's TAN Verification API. Check deductor details, registration status and AO jurisdiction information.",
  },
};

export default function TANVerificationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
