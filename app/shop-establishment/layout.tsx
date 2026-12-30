import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop & Establishment Verification API | DigitalRakshak",
  description:
    "Verify shop and commercial establishment registration details with DigitalRakshak's API. Check business names, registration status and available owner information.",
  keywords: [
    "Shop & Establishment Verification API",
    "Shop and Establishment License Verification API",
    "Gumasta License Verification API",
    "Commercial Establishment Verification API",
    "Business Registration Check API",
    "Employment Verification API India",
    "State Labor Department Registry API",
  ],
  alternates: {
    canonical: "/shop-establishment",
  },
  openGraph: {
    title: "Shop & Establishment Verification API | DigitalRakshak",
    description:
      "Verify shop and commercial establishment registration details with DigitalRakshak's API. Check business names, registration status and available owner information.",
    url: "https://digitalrakshak.com/shop-establishment",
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
    title: "Shop & Establishment Verification API | DigitalRakshak",
    description:
      "Verify shop and commercial establishment registration details with DigitalRakshak's API. Check business names, registration status and available owner information.",
  },
};

export default function ShopEstablishmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
