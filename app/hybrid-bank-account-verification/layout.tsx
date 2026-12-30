import type { Metadata } from "next";
import { siteRobots } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hybrid Bank Account Verification API – Penny Drop & Penny-Less",
  description:
    "Verify beneficiary bank accounts using supported Penny Drop, Penny-Less and UPI-based methods with DigitalRakshak’s Hybrid Bank Account Verification API.",
  keywords: [
    "Hybrid Bank Account Verification API",
    "hybrid bank verification",
    "penny drop API",
    "penny-less bank verification",
    "UPI bank verification",
    "multi-mode bank verification",
  ],
  alternates: {
    canonical: "/hybrid-bank-account-verification",
  },
  openGraph: {
    title: "Hybrid Bank Account Verification API – Penny Drop & Penny-Less",
    description:
      "Verify beneficiary bank accounts using supported Penny Drop, Penny-Less and UPI-based methods with DigitalRakshak’s Hybrid Bank Account Verification API.",
    url: "https://digitalrakshak.com/hybrid-bank-account-verification",
    siteName: "DigitalRakshak",
    type: "website",
  },
  robots: siteRobots,
  twitter: {
    card: "summary_large_image",
    title: "Hybrid Bank Account Verification API – Penny Drop & Penny-Less",
    description:
      "Verify beneficiary bank accounts using supported Penny Drop, Penny-Less and UPI-based methods with DigitalRakshak’s Hybrid Bank Account Verification API.",
  },
};

export default function HybridBankAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
