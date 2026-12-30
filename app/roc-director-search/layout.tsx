import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ROC Director Search API – DIN & MCA Director Verification",
  description:
    "Search company directors by DIN, name or PAN with DigitalRakshak's ROC Director Search API. Access directorship records and available MCA compliance details.",
  keywords: [
    "ROC Director Search API",
    "MCA Director Search API",
    "DIN Verification API",
    "Director Identification Number Search",
    "Company Director Search",
    "Director Disqualification Check",
    "MCA Director Verification",
  ],
  alternates: {
    canonical: "/roc-director-search",
  },
  openGraph: {
    title: "ROC Director Search API – DIN & MCA Director Verification",
    description:
      "Search company directors by DIN, name or PAN with DigitalRakshak's ROC Director Search API. Access directorship records and available MCA compliance details.",
    url: "https://digitalrakshak.com/roc-director-search",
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
    title: "ROC Director Search API – DIN & MCA Director Verification",
    description:
      "Search company directors by DIN, name or PAN with DigitalRakshak's ROC Director Search API. Access directorship records and available MCA compliance details.",
  },
};

export default function ROCDirectorSearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
