import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ITR Fetch API – Income Tax Return Data Retrieval",
  description:
    "Retrieve ITR income details, tax deductions, Form 26AS and AIS information through DigitalRakshak's ITR Fetch API.",
  keywords: [
    "ITR Fetch API",
    "Income Tax Return Fetch API",
    "ITR Data Retrieval API",
    "ITR Financial Data API",
    "AIS Data API",
    "Income Tax Data Extraction API",
  ],
  alternates: {
    canonical: "/itr-fetch",
  },
  openGraph: {
    title: "ITR Fetch API – Income Tax Return Data Retrieval",
    description:
      "Retrieve ITR income details, tax deductions, Form 26AS and AIS information through DigitalRakshak's ITR Fetch API.",
    url: "https://digitalrakshak.com/itr-fetch",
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
    title: "ITR Fetch API – Income Tax Return Data Retrieval",
    description:
      "Retrieve ITR income details, tax deductions, Form 26AS and AIS information through DigitalRakshak's ITR Fetch API.",
  },
};

export default function ITRFetchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
