import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IFSC Code Verification API – Bank Branch & MICR Lookup",
  description:
    "Validate 11-character IFSC codes and retrieve bank branch, MICR and payment-mode details with DigitalRakshak’s IFSC Code Verification API.",
  keywords: [
    "IFSC Code Verification API",
    "IFSC check API",
    "IFSC code validation",
    "bank branch verification",
    "MICR code lookup",
    "bank IFSC API",
  ],
  alternates: {
    canonical: "/ifsc-check",
  },
  openGraph: {
    title: "IFSC Code Verification API – Bank Branch & MICR Lookup",
    description:
      "Validate 11-character IFSC codes and retrieve bank branch, MICR and payment-mode details with DigitalRakshak’s IFSC Code Verification API.",
    url: "https://digitalrakshak.com/ifsc-check",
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
    title: "IFSC Code Verification API – Bank Branch & MICR Lookup",
    description:
      "Validate 11-character IFSC codes and retrieve bank branch, MICR and payment-mode details with DigitalRakshak’s IFSC Code Verification API.",
  },
};

export default function IFSCCheckLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
