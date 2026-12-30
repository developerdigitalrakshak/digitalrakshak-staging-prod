import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UAN Verification API for Businesses | DigitalRakshak",
  description:
    "Verify employee employment history with DigitalRakshak's UAN Verification API. Check previous employer details, joining dates and available PF records.",
  keywords: [
    "UAN Verification API",
    "UAN Verification",
    "UAN Check API",
    "UAN Employment Verification",
    "Employment History Verification",
    "Employee Employment Verification",
    "Previous Employer Verification",
    "Employee Background Verification",
    "UAN Verification API Integration",
  ],
  alternates: {
    canonical: "/uan-validation",
  },
  openGraph: {
    title: "UAN Verification API for Businesses | DigitalRakshak",
    description:
      "Verify employee employment history with DigitalRakshak's UAN Verification API. Check previous employer details, joining dates and available PF records.",
    url: "https://digitalrakshak.com/uan-validation",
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
    title: "UAN Verification API for Businesses | DigitalRakshak",
    description:
      "Verify employee employment history with DigitalRakshak's UAN Verification API. Check previous employer details, joining dates and available PF records.",
  },
};

export default function UANValidationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
