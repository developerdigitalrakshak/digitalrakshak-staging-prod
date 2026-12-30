import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FASTag Verification API – Tag Status, Bank & Vehicle Match",
  description:
    "Verify FASTag details, check available account status and match tag information with vehicle registration records using DigitalRakshak’s FASTag Verification API.",
  keywords: [
    "FASTag Verification API",
    "FASTag status check API",
    "FASTag ID verification",
    "FASTag blacklist check",
    "FASTag vehicle number match",
    "FASTag bank verification",
  ],
  alternates: {
    canonical: "/fastag-verification",
  },
  openGraph: {
    title: "FASTag Verification API – Tag Status, Bank & Vehicle Match",
    description:
      "Verify FASTag details, check available account status and match tag information with vehicle registration records using DigitalRakshak’s FASTag Verification API.",
    url: "https://digitalrakshak.com/fastag-verification",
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
    title: "FASTag Verification API – Tag Status, Bank & Vehicle Match",
    description:
      "Verify FASTag details, check available account status and match tag information with vehicle registration records using DigitalRakshak’s FASTag Verification API.",
  },
};

export default function FastagVerificationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
