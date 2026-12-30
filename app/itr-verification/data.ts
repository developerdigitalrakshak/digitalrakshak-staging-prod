import { BgvServicePageData } from "@/components/bgv/types";

export const serviceData: BgvServicePageData = {
  hero: {
    headline: "Income Tax Return (ITR) Verification API",
    subheadline:
      "Verify ITR filing details, acknowledgment numbers, reported income and return status through a simple API integration.",
    primaryButton: {
      text: "Get API Access",
      href: "#contact",
    },
    secondaryButton: {
      text: "Book a Meeting",
      href: "#contact",
    },
    images: {
      mainMockup: "/images/bgv/4aef0.png",
      leftCard: "/images/bgv/46bb4.png",
      rightCard: "/images/bgv/b69e7.png",
    },
  },
  whyImportant: {
    title: "Verify Reported Income Before Making Financial Decisions",
    subtitle:
      "Businesses need a reliable way to check relevant filing information and review reported financial details before using them in loan underwriting, investment eligibility or financial due diligence.",
    centerImage: "/images/bgv/05f01.png",
    features: {
      topLeft: {
        id: "validate-acknowledgment",
        title: "Validate ITR Acknowledgment Numbers",
        description:
          "Submit the PAN or 15-digit ITR-V acknowledgment number through the supported API request to check available return records.",
      },
      bottomLeft: {
        id: "verify-reported-income",
        title: "Verify Reported Income",
        description:
          "Access available Gross Total Income and Net Taxable Income information associated with the tax return.",
        iconSrc: "/images/bgv/16b77.svg",
      },
      topRight: {
        id: "check-filing-status",
        title: "Check Filing Status",
        description:
          "Review available return filing details, including filing section (139(1)/139(4)), filing date and e-verification status.",
        iconSrc: "/images/bgv/53705.svg",
      },
      bottomRight: {
        id: "review-tax-deductions",
        title: "Review Tax and Deduction Details",
        description:
          "Access available Chapter VI-A deductions, tax paid information and refund or demand status across assessment years.",
        iconSrc: "/images/bgv/dea7e.svg",
      },
    },
  },
  capabilities: {
    sectionTag: "Capabilities & Integration",
    title: "ITR Verification API Capabilities & Use Cases",
    iconSrc: "/images/bgv/4d8b3.svg",
    capabilities: [
      "Taxpayer Name, PAN Number & ITR Form Type (ITR-1, ITR-2, ITR-3, ITR-4)",
      "15-Digit ITR-V Acknowledgment Number & Filing Status Validation",
      "Gross Total Income, Chapter VI-A Deductions & Net Taxable Income",
      "Self-Assessment Tax, Advance Tax, TDS & Refund / Demand Status",
      "Multi-Assessment Year Filing Section & e-Verification History",
      "Integration for Banks, NBFCs, Wealth Management & Lending Platforms",
      "Support for Executive Background Verification & Real Estate Assessments",
      "Corporate Risk, Compliance & Vendor Due Diligence Workflows",
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  howItWorks: {
    title: "How DigitalRakshak's ITR Verification API Works",
    illustrationImage: "/images/bgv/49dd1.png",
    steps: [
      {
        stepNumber: 1,
        title: "Submit PAN or ITR Acknowledgment Number",
        description:
          "Provide the taxpayer's PAN or 15-digit ITR-V acknowledgment number through the supported API request.",
      },
      {
        stepNumber: 2,
        title: "Specify the Assessment Year",
        description:
          "Include the relevant assessment year where required to identify the applicable return.",
      },
      {
        stepNumber: 3,
        title: "Initiate the Verification Request",
        description:
          "Send the authenticated API request to initiate the ITR verification process.",
      },
      {
        stepNumber: 4,
        title: "Retrieve Filing and Income Information",
        description:
          "Receive the available taxpayer details, filing status, acknowledgment information and financial parameters in the API response.",
      },
      {
        stepNumber: 5,
        title: "Use the Information in Your Assessment",
        description:
          "Incorporate the returned information into your credit underwriting, income verification or financial due diligence process.",
      },
    ],
  },
  stats: {
    heading: "Make Income Tax Return Verification Part of Your Existing Workflow",
    subheading:
      "Connect ITR verification functionality with lending, wealth management, HR screening and enterprise compliance systems via REST API or webhooks.",
    stats: [
      {
        value: "REST",
        title: "API / Webhook Protocol",
        description: "JSON response format for system integration",
      },
      {
        value: "PAN / Ack",
        title: "Flexible Inputs",
        description: "Verify by PAN or 15-digit ITR-V acknowledgment",
      },
      {
        value: "ITR 1–4",
        title: "Return Coverage",
        description: "Filing status, income, deductions and tax details",
      },
    ],
  },
  contactCta: {
    title: "Get Started With DigitalRakshak ITR Verification API",
    subtitle:
      "Contact DigitalRakshak to discuss your ITR verification requirements and receive API documentation and access credentials.",
    imageSrc: "/images/bgv/b305a.png",
    emailPlaceholder: "Enter your work email",
    companyPlaceholder: "Enter your company name",
    buttonText: "Get API Access",
  },
};
