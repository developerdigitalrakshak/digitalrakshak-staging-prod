import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Driving Licence Verification API – DL & RTO Check",
  description:
    "Verify driving licence details, validity, vehicle class and RTO information with DigitalRakshak's Driving Licence Verification API.",
  keywords: [
    "Driving Licence Verification API",
    "Driving License Verification API",
    "DL Verification API",
    "Driving Licence Check API",
    "DL Number Verification",
    "Driving Licence Status Check",
    "RTO Verification API",
    "Vehicle Class Verification",
  ],
  alternates: {
    canonical: "/driving-licence-verification",
  },
  openGraph: {
    title: "Driving Licence Verification API – DL & RTO Check",
    description:
      "Verify driving licence details, validity, vehicle class and RTO information with DigitalRakshak's Driving Licence Verification API.",
    url: "https://digitalrakshak.com/driving-licence-verification",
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
    title: "Driving Licence Verification API – DL & RTO Check",
    description:
      "Verify driving licence details, validity, vehicle class and RTO information with DigitalRakshak's Driving Licence Verification API.",
  },
};

export default function DrivingLicenceVerificationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
