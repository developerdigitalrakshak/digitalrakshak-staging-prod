import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vehicle Reverse RC API – Search Vehicles by Owner, Mobile & Chassis",
  description:
    "Search available vehicle registration records using owner name, mobile, chassis or engine number with DigitalRakshak’s Vehicle Reverse RC API.",
  keywords: [
    "Vehicle Reverse RC Verification API",
    "reverse RC search",
    "vehicle owner search API",
    "vehicle search by mobile number",
    "chassis number lookup",
    "engine number search",
    "vehicle asset discovery",
  ],
  alternates: {
    canonical: "/vehicle-reverse-rc",
  },
  openGraph: {
    title: "Vehicle Reverse RC API – Search Vehicles by Owner, Mobile & Chassis",
    description:
      "Search available vehicle registration records using owner name, mobile, chassis or engine number with DigitalRakshak’s Vehicle Reverse RC API.",
    url: "https://digitalrakshak.com/vehicle-reverse-rc",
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
    title: "Vehicle Reverse RC API – Search Vehicles by Owner, Mobile & Chassis",
    description:
      "Search available vehicle registration records using owner name, mobile, chassis or engine number with DigitalRakshak’s Vehicle Reverse RC API.",
  },
};

export default function VehicleReverseRCLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
