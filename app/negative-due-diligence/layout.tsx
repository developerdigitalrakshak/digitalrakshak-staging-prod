import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Negative Due Diligence API – Adverse Media, PEP & Sanctions Check",
  description:
    "Screen individuals and businesses for adverse media, PEP indicators, sanctions and available litigation records with DigitalRakshak’s Negative Due Diligence API.",
  keywords: [
    "Negative Due Diligence API",
    "adverse media screening API",
    "PEP screening API",
    "sanctions screening API",
    "litigation search API",
    "risk screening API",
    "negative news check",
  ],
  alternates: {
    canonical: "/negative-due-diligence",
  },
  openGraph: {
    title: "Negative Due Diligence API – Adverse Media, PEP & Sanctions Check",
    description:
      "Screen individuals and businesses for adverse media, PEP indicators, sanctions and available litigation records with DigitalRakshak’s Negative Due Diligence API.",
    url: "https://digitalrakshak.com/negative-due-diligence",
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
    title: "Negative Due Diligence API – Adverse Media, PEP & Sanctions Check",
    description:
      "Screen individuals and businesses for adverse media, PEP indicators, sanctions and available litigation records with DigitalRakshak’s Negative Due Diligence API.",
  },
};

export default function NegativeDueDiligenceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
