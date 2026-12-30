import type { Metadata } from "next";
import { siteRobots } from "@/lib/site";

export const metadata: Metadata = {
  title: "Experian Credit Bureau API – Credit Score & Report Access",
  description:
    "Integrate Experian credit information into your lending workflow. Retrieve available credit scores, repayment history and loan account details with DigitalRakshak.",
  keywords: [
    "Experian Credit Bureau API",
    "Experian credit score API",
    "credit report API",
    "credit bureau integration",
    "credit history check",
    "DPD history check",
    "commercial credit risk",
  ],
  alternates: {
    canonical: "/experian-credit-bureau",
  },
  openGraph: {
    title: "Experian Credit Bureau API – Credit Score & Report Access",
    description:
      "Integrate Experian credit information into your lending workflow. Retrieve available credit scores, repayment history and loan account details with DigitalRakshak.",
    url: "https://digitalrakshak.com/experian-credit-bureau",
    siteName: "DigitalRakshak",
    type: "website",
  },
  robots: siteRobots,
  twitter: {
    card: "summary_large_image",
    title: "Experian Credit Bureau API – Credit Score & Report Access",
    description:
      "Integrate Experian credit information into your lending workflow. Retrieve available credit scores, repayment history and loan account details with DigitalRakshak.",
  },
};

export default function ExperianCreditBureauLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
