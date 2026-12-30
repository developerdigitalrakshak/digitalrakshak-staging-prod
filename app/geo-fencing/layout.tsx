import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Geo-Fencing BGV API – Workforce Location Verification",
  description:
    "Verify workforce presence and check location-based activity with DigitalRakshak’s Geo-Fencing BGV API. Support consent-based location verification.",
  keywords: [
    "Geo-Fencing BGV API",
    "Geo-Fencing API",
    "location verification API",
    "employee location verification",
    "workforce location tracking",
    "GPS spoofing detection",
  ],
  alternates: {
    canonical: "/geo-fencing",
  },
  openGraph: {
    title: "Geo-Fencing BGV API – Workforce Location Verification",
    description:
      "Verify workforce presence and check location-based activity with DigitalRakshak’s Geo-Fencing BGV API. Support consent-based location verification.",
    url: "https://digitalrakshak.com/geo-fencing",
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
    title: "Geo-Fencing BGV API – Workforce Location Verification",
    description:
      "Verify workforce presence and check location-based activity with DigitalRakshak’s Geo-Fencing BGV API. Support consent-based location verification.",
  },
};

export default function GeoFencingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
