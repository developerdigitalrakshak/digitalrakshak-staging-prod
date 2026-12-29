import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DigitalRakshak Blog | Identity, KYC & Verification Insights",
  description:
    "Read DigitalRakshak insights on identity verification, KYC, business validation, background screening, fraud prevention and verification APIs.",
  keywords: [
    "DigitalRakshak Blog",
    "Identity Verification",
    "KYC Verification",
    "Business Validation",
    "Background Screening",
    "Fraud Prevention",
    "Verification APIs",
  ],
  alternates: {
    canonical: "/resources/blog",
  },
  openGraph: {
    title: "DigitalRakshak Blog | Identity, KYC & Verification Insights",
    description:
      "Read DigitalRakshak insights on identity verification, KYC, business validation, background screening, fraud prevention and verification APIs.",
    url: "https://digitalrakshak.com/resources/blog",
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
    title: "DigitalRakshak Blog | Identity, KYC & Verification Insights",
    description:
      "Read DigitalRakshak insights on identity verification, KYC, business validation, background screening, fraud prevention and verification APIs.",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://digitalrakshak.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Resources & Blog",
      item: "https://digitalrakshak.com/resources/blog",
    },
  ],
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
