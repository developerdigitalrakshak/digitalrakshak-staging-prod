import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EPFO Establishment Search API – Employer Verification",
  description:
    "Verify employer registration details, EPFO establishment codes, LIN and available PF records through DigitalRakshak's EPFO Establishment Search API.",
  keywords: [
    "EPFO Establishment Search API",
    "EPFO Verification API",
    "EPFO Establishment Code Search",
    "EPFO Employer Verification",
    "EPFO Registration Check",
    "PF Establishment Verification",
    "EPFO API Integration",
  ],
  alternates: {
    canonical: "/epfo-establishment-search",
  },
  openGraph: {
    title: "EPFO Establishment Search API – Employer Verification",
    description:
      "Verify employer registration details, EPFO establishment codes, LIN and available PF records through DigitalRakshak's EPFO Establishment Search API.",
    url: "https://digitalrakshak.com/epfo-establishment-search",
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
    title: "EPFO Establishment Search API – Employer Verification",
    description:
      "Verify employer registration details, EPFO establishment codes, LIN and available PF records through DigitalRakshak's EPFO Establishment Search API.",
  },
};

export default function EPFOEstablishmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
