import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MSME / Udyam Verification API | DigitalRakshak",
  description:
    "Verify Udyam Registration Numbers with DigitalRakshak's MSME Verification API. Check enterprise category, business activity, NIC codes and registration details.",
  keywords: [
    "MSME Udyam Verification API",
    "Udyam Verification API",
    "MSME Verification API",
    "Udyam Registration Verification",
    "Udyam Number Check",
    "Udyam Registration Number Verification",
    "MSME Registration Check",
    "MSME Certificate Verification",
    "Udyam Number Verification API",
    "MSME Status Check",
    "Micro Small Medium Enterprise Verification",
    "NIC Code Verification",
    "MSME Vendor Verification",
    "Udyam API Integration",
  ],
  alternates: {
    canonical: "/msme-udyam-verification",
  },
  openGraph: {
    title: "MSME / Udyam Verification API | DigitalRakshak",
    description:
      "Verify Udyam Registration Numbers with DigitalRakshak's MSME Verification API. Check enterprise category, business activity, NIC codes and registration details.",
    url: "https://digitalrakshak.com/msme-udyam-verification",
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
    title: "MSME / Udyam Verification API | DigitalRakshak",
    description:
      "Verify Udyam Registration Numbers with DigitalRakshak's MSME Verification API. Check enterprise category, business activity, NIC codes and registration details.",
  },
};

export default function MSMEUdyamLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
