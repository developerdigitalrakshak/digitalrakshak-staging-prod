import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Verification Insights & Guides | DigitalRakshak",
  description:
    "Explore expert insights on identity verification, KYC, business verification, background checks and digital verification APIs.",
  keywords: [
    "Digital Verification Blog",
    "KYC insights",
    "identity verification guides",
    "background verification",
    "business verification",
    "verification APIs",
  ],
  alternates: {
    canonical: "/resources/blog",
  },
  openGraph: {
    title: "Digital Verification Insights & Guides | DigitalRakshak",
    description:
      "Explore expert insights on identity verification, KYC, business verification, background checks and digital verification APIs.",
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
    title: "Digital Verification Insights & Guides | DigitalRakshak",
    description:
      "Explore expert insights on identity verification, KYC, business verification, background checks and digital verification APIs.",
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
