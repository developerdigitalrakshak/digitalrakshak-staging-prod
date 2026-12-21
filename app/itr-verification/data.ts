import { BgvServicePageData } from "@/components/bgv/types";

export const serviceData: BgvServicePageData = {
  hero: {
    headline: "Income Tax Return (ITR) Verification Services",
    subheadline:
      "Verify employee and applicant Income Tax Return filings, gross total income, acknowledgment numbers, and tax compliance records with DigitalRakshak™. Prevent salary inflation and financial fraud.",
    primaryButton: {
      text: "Verify ITR Now",
      href: "#contact",
    },
    secondaryButton: {
      text: "Explore Capabilities",
      href: "#capabilities",
    },
    images: {
      mainMockup: "/images/bgv/4aef0.png",
      leftCard: "/images/bgv/46bb4.png",
      rightCard: "/images/bgv/b69e7.png",
    },
  },
  whyImportant: {
    title: "Why Is Income Tax Return (ITR) Verification Important?",
    subtitle:
      "Validate declared earnings and tax filing authenticity directly against official Income Tax Department records before onboarding or underwriting.",
    centerImage: "/images/bgv/05f01.png",
    features: {
      topLeft: {
        id: "prevent-salary-inflation",
        title: "Prevent Income Inflation",
        description:
          "Detect tampered ITR-V acknowledgments, forged salary slips, and overstated annual income claims.",
      },
      bottomLeft: {
        id: "itd-registry-match",
        title: "Official ITD Verification",
        description:
          "Cross-check PAN, assessment year, filing date, and e-Verification status with Income Tax registries.",
        iconSrc: "/images/bgv/16b77.svg",
      },
      topRight: {
        id: "reduce-financial-risk",
        title: "Reduce Compliance Risk",
        description:
          "Eliminate financial misrepresentation and ensure complete statutory transparency during screening.",
        iconSrc: "/images/bgv/53705.svg",
      },
      bottomRight: {
        id: "multi-year-audit",
        title: "Multi-Year Continuity",
        description:
          "Assess financial stability and consistent tax compliance across multiple assessment years.",
        iconSrc: "/images/bgv/dea7e.svg",
      },
    },
  },
  capabilities: {
    sectionTag: "Benefits",
    title: "Our ITR Verification Capabilities",
    iconSrc: "/images/bgv/4d8b3.svg",
    capabilities: [
      "ITR-V Acknowledgment Number & Filing Status Validation",
      "Gross Total Income & Net Taxable Income Verification",
      "Multi-Assessment Year (AY) Filing History Checks",
      "PAN-Linked Taxpayer Legal Name & Profile Matching",
      "Form 26AS & TDS Deduction Cross-Verification",
      "ITR Form Type Detection (ITR-1 through ITR-7)",
      "e-Verification Status & Tax Paid Confirmation",
      "Consolidated Audit-Ready ITR Verification Report",
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  howItWorks: {
    title: "How It Works?",
    illustrationImage: "/images/bgv/49dd1.png",
    steps: [
      {
        stepNumber: 1,
        title: "Submit PAN & Filing Details",
        description:
          "Provide the applicant's PAN, acknowledgment number, or consent-based credentials to initiate ITR verification.",
      },
      {
        stepNumber: 2,
        title: "Real-Time ITD Validation",
        description:
          "DigitalRakshak™ securely queries official tax compliance records and cross-checks declared income figures.",
      },
      {
        stepNumber: 3,
        title: "Receive Verified ITR Report",
        description:
          "Access a structured verification report with income breakdown, filing status, and compliance indicators.",
      },
    ],
  },
  stats: {
    heading: "Accurate Income & Tax Compliance Verification",
    subheading:
      "Empower your HR and risk teams with instant, tamper-proof Income Tax Return verification across India.",
    stats: [
      {
        value: "100%",
        title: "ITD Registry Match",
        description: "Direct official tax record validation",
      },
      {
        value: "3+ Yrs",
        title: "Assessment History",
        description: "Multi-year filing & income checks",
      },
      {
        value: "< 3s",
        title: "Instant Turnaround",
        description: "Automated real-time verification",
      },
    ],
  },
  contactCta: {
    title: "Let’s Talk",
    subtitle:
      "Get in touch with our verification specialists to enable automated ITR verification in your screening workflow.",
    imageSrc: "/images/bgv/b305a.png",
    emailPlaceholder: "Enter your work email",
    companyPlaceholder: "Enter your company name",
    buttonText: "Get Started",
  },
};
