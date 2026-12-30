import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Voter ID Verification API – EPIC & Electoral Record Check",
  description:
    "Verify EPIC numbers and retrieve available voter details, demographic information and constituency records with DigitalRakshak's Voter ID Verification API.",
  keywords: [
    "Voter ID Verification API",
    "EPIC Verification API",
    "Voter ID API India",
    "EPIC Number Verification",
    "Electoral Roll Verification API",
    "Voter Details API",
    "Voter Identity Verification",
  ],
  alternates: {
    canonical: "/voter-id-verification",
  },
  openGraph: {
    title: "Voter ID Verification API – EPIC & Electoral Record Check",
    description:
      "Verify EPIC numbers and retrieve available voter details, demographic information and constituency records with DigitalRakshak's Voter ID Verification API.",
    url: "https://digitalrakshak.com/voter-id-verification",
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
    title: "Voter ID Verification API – EPIC & Electoral Record Check",
    description:
      "Verify EPIC numbers and retrieve available voter details, demographic information and constituency records with DigitalRakshak's Voter ID Verification API.",
  },
};

export default function VoterIDVerificationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
