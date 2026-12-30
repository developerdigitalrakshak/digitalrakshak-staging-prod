import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bank Account Verification API – Beneficiary Name & Account Check",
  description:
    "Verify bank account details and beneficiary information with DigitalRakshak’s Bank Account Verification API. Support onboarding and payout checks.",
  keywords: [
    "Bank Account Verification API",
    "bank account validation API",
    "beneficiary name verification",
    "bank account check",
    "bank verification API",
  ],
  alternates: {
    canonical: "/bank-account-verification",
  },
  openGraph: {
    title: "Bank Account Verification API – Beneficiary Name & Account Check",
    description:
      "Verify bank account details and beneficiary information with DigitalRakshak’s Bank Account Verification API. Support onboarding and payout checks.",
    url: "https://digitalrakshak.com/bank-account-verification",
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
    title: "Bank Account Verification API – Beneficiary Name & Account Check",
    description:
      "Verify bank account details and beneficiary information with DigitalRakshak’s Bank Account Verification API. Support onboarding and payout checks.",
  },
};

export default function BankAccountVerificationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
