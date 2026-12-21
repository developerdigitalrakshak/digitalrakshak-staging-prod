import { BgvServicePageData } from "@/components/bgv/types";

export const serviceData: BgvServicePageData = {
  sectionOrder: [
    "clientSide",
    "endUserSide",
    "certification",
    "whyImportant",
    "stats",
    "howItWorks",
  ],
  hero: {
    headline: "Identify Dual Employment. Strengthen Workforce Transparency.",
    subheadline:
      "Gain better visibility into potential overlapping employment through UAN and Form 26AS-based screening. Make informed workforce decisions with a structured approach to employment verification.",
    primaryButton: {
      text: "Get Started",
      href: "#contact",
    },
    secondaryButton: {
      text: "Explore Verification",
      href: "#client-side",
    },
    images: {
      mainMockup: "/images/bgv/4aef0.png",
      leftCard: "/images/bgv/46bb4.png",
      rightCard: "/images/bgv/b69e7.png",
    },
  },
  clientSide: {
    title: "Greater Workforce Visibility. Informed HR Decisions.",
    subtitle:
      "Get a structured view of employment-related information through a centralised screening dashboard. Initiate checks, manage candidate requests and review relevant verification findings to identify potential dual-employment indicators.",
    componentsHeading: "Screening Components:",
    items: [
      {
        title: "UAN-Based Employment Screening",
        description:
          "Review relevant employment information associated with the candidate's Universal Account Number (UAN) to identify potential employment overlaps.",
      },
      {
        title: "Form 26AS Verification",
        description:
          "Review relevant tax-related information available through Form 26AS to support employment-related screening and identify details requiring further review.",
      },
      {
        title: "Consolidated Screening Insights",
        description:
          "Bring relevant findings together to help HR teams assess potential dual-employment concerns and make informed decisions.",
      },
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  endUserSide: {
    title: "A Transparent Screening Experience for Every Candidate",
    subtitle:
      "Provide candidates with a guided verification journey to submit the required information and participate in the screening process. A clear and structured experience helps candidates understand the information required and complete the necessary verification steps.",
    points: [
      "Guided information submission",
      "Clear verification requirements",
      "Structured screening process",
      "Candidate participation and transparency",
    ],
    showcaseImage: "/images/bgv/49dd1.png",
  },
  certification: {
    title: "Responsible Screening. Informed Employment Decisions.",
    subtitle:
      "Support responsible workforce screening through structured verification processes, appropriate information handling and transparent assessment practices.",
  },
  whyImportant: {
    title: "Bring Employment Screening Insights Together",
    subtitle:
      "Manage moonlighting and dual-employment screening through an organised dashboard. Review relevant employment indicators, track verification requests and access consolidated screening information.",
    centerImage: "/images/bgv/05f01.png",
    features: {
      topLeft: {
        id: "uan-based-screening",
        title: "UAN-Based Screening",
        description:
          "Review relevant employment-related information associated with UAN.",
      },
      bottomLeft: {
        id: "form-26as-review",
        title: "Form 26AS Review",
        description:
          "Access relevant tax-related information for employment screening.",
        iconSrc: "/images/bgv/16b77.svg",
      },
      topRight: {
        id: "centralised-case-management",
        title: "Centralised Case Management",
        description:
          "Manage candidate screening requests through one dashboard.",
        iconSrc: "/images/bgv/53705.svg",
      },
      bottomRight: {
        id: "consolidated-reporting",
        title: "Consolidated Reporting",
        description:
          "Review screening findings and identify information requiring further assessment.",
        iconSrc: "/images/bgv/dea7e.svg",
      },
    },
  },
  capabilities: {
    sectionTag: "Screening Components",
    title: "Greater Workforce Visibility. Informed HR Decisions.",
    iconSrc: "/images/bgv/4d8b3.svg",
    capabilities: [
      "UAN-Based Employment Screening – Review relevant employment information associated with the candidate's Universal Account Number (UAN) to identify potential employment overlaps.",
      "Form 26AS Verification – Review relevant tax-related information available through Form 26AS to support employment-related screening and identify details requiring further review.",
      "Consolidated Screening Insights – Bring relevant findings together to help HR teams assess potential dual-employment concerns and make informed decisions.",
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  stats: {
    heading: "Better Visibility. More Informed Workforce Decisions.",
    subheading:
      "Demonstrate the value of structured employment screening through measurable operational indicators.",
    stats: [
      {
        value: "94%",
        title: "Screening Completion Rate",
        description: "Structured dual-employment screening",
      },
      {
        value: "250+",
        title: "Employment Records Reviewed",
        description: "UAN and Form 26AS screening",
      },
      {
        value: "12 Hours",
        title: "Average Screening Turnaround",
        description: "Consistent verification processing",
      },
    ],
  },
  howItWorks: {
    title: "A Structured Journey from Screening to Authorisation",
    subtitle:
      "Initiate and manage moonlighting and dual-employment screening through six organised stages.",
    illustrationImage: "/images/bgv/49dd1.png",
    steps: [
      {
        stepNumber: 1,
        title: "Category",
        description:
          "Select Moonlighting & Dual Employment Screening as the required verification category.",
      },
      {
        stepNumber: 2,
        title: "Packages",
        description:
          "Choose the relevant screening checks, including UAN and Form 26AS verification.",
      },
      {
        stepNumber: 3,
        title: "Candidates",
        description:
          "Select the candidates whose employment-related information needs to be screened.",
      },
      {
        stepNumber: 4,
        title: "Details",
        description:
          "Enter the required candidate information or invite candidates to provide the necessary details and authorisations.",
      },
      {
        stepNumber: 5,
        title: "Review",
        description:
          "Review the selected screening checks, pricing and audit details before proceeding.",
      },
      {
        stepNumber: 6,
        title: "Authorize",
        description:
          "Complete the authorisation process, initiate payment and move the screening request into the verification queue.",
      },
    ],
  },
  contactCta: {
    title: "Let’s Talk",
    subtitle:
      "Gain better visibility into potential overlapping employment through UAN and Form 26AS-based screening. Make informed workforce decisions with a structured approach to employment verification.",
    imageSrc: "/images/bgv/b305a.png",
    emailPlaceholder: "Enter your work email",
    companyPlaceholder: "Enter your company name",
    buttonText: "Get Started",
  },
};
