import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EPFO Employee Name Search API – Employee Verification",
  description:
    "Search employee-related EPFO records using DigitalRakshak's Employee Name Search API. Integrate employee searches into your background verification workflows.",
  keywords: [
    "EPFO Employee Name Search API",
    "EPFO Employee Search API",
    "EPFO Employee Verification",
    "Employee PF Record Search",
    "EPFO Name Search",
    "EPFO Employment Verification",
    "Employee Background Verification API",
  ],
  alternates: {
    canonical: "/apis/epfo-employee-name-search",
  },
  openGraph: {
    title: "EPFO Employee Name Search API – Employee Verification",
    description:
      "Search employee-related EPFO records using DigitalRakshak's Employee Name Search API. Integrate employee searches into your background verification workflows.",
    url: "https://digitalrakshak.com/apis/epfo-employee-name-search",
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
    title: "EPFO Employee Name Search API – Employee Verification",
    description:
      "Search employee-related EPFO records using DigitalRakshak's Employee Name Search API. Integrate employee searches into your background verification workflows.",
  },
};

export default function EPFOEmployeeNameSearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
