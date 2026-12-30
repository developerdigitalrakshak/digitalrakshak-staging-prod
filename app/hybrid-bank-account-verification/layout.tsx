import type { Metadata } from "next";
import { siteRobots } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hybrid Bank Account Verification API | DigitalRakshak",
  description:
    "Combine Penny Drop, Penny-Less, and instant UPI failover verification into a single intelligent API engine so more checks complete and fewer payouts bounce.",
  keywords: [
    "Hybrid Bank Account Verification API",
    "Multi Mode Bank Verification",
    "Penny Drop Failover API",
    "Penny Less Bank Verification",
    "Beneficiary Name Match API",
    "Bank Account Validation API",
    "NPCI IMPS Bank Verification",
    "Zero Payout Bounces API",
    "DigitalRakshak Bank API",
  ],
  alternates: {
    canonical: "/hybrid-bank-account-verification",
  },
  openGraph: {
    title: "Hybrid Bank Account Verification API | DigitalRakshak",
    description:
      "Combine Penny Drop, Penny-Less, and instant UPI failover verification into a single intelligent API engine so more checks complete and fewer payouts bounce.",
    url: "https://digitalrakshak.com/hybrid-bank-account-verification",
    siteName: "DigitalRakshak",
    type: "website",
  },
  robots: siteRobots,
  twitter: {
    card: "summary_large_image",
    title: "Hybrid Bank Account Verification API | DigitalRakshak",
    description:
      "Combine Penny Drop, Penny-Less, and instant UPI failover verification into a single intelligent API engine so more checks complete and fewer payouts bounce.",
  },
};

export default function HybridBankAccountVerificationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
