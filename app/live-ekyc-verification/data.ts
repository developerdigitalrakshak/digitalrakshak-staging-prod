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
    headline: "Verify Identities Digitally. Build Trust with Confidence.",
    subheadline:
      "Simplify identity verification with a structured live e-KYC process. Enable individuals to complete digital identity checks while helping businesses manage verification requests and access relevant identity verification results.",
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
    title: "Digital Identity Verification. Complete Visibility.",
    subtitle:
      "Manage live e-KYC requests through a centralised dashboard. Initiate verification, monitor candidate participation and access available verification results through an organised workflow.",
    componentsHeading: "Verification Components:",
    items: [
      {
        title: "Digital Identity Verification",
        description:
          "Verify relevant identity information through a digital KYC process.",
      },
      {
        title: "Live Verification Process",
        description:
          "Facilitate a guided verification journey for individuals to complete the required identity checks.",
      },
      {
        title: "Verification Status Tracking",
        description:
          "Monitor verification requests and access available status updates and results through the dashboard.",
      },
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  endUserSide: {
    title: "A Convenient Digital Identity Verification Experience",
    subtitle:
      "Complete the identity verification journey through a guided digital experience. Follow the required steps, provide the requested information and complete the necessary verification activities.",
    points: [
      "Guided digital verification journey",
      "Simple information submission",
      "Clear verification instructions",
      "Convenient online participation",
    ],
    showcaseImage: "/images/bgv/49dd1.png",
  },
  certification: {
    title: "Digital Verification with Trust and Accountability",
    subtitle:
      "Support reliable identity verification through structured digital processes, responsible information handling and a consistent approach to identity validation.",
  },
  whyImportant: {
    title: "Manage Digital Identity Verification in One Place",
    subtitle:
      "Bring live e-KYC requests together through a centralised dashboard. Initiate checks, monitor verification progress and access available identity verification information through an organised platform.",
    centerImage: "/images/bgv/05f01.png",
    features: {
      topLeft: {
        id: "centralised-verification-management",
        title: "Centralised Verification Management",
        description:
          "Manage multiple e-KYC requests through one dashboard.",
      },
      bottomLeft: {
        id: "digital-verification-workflow",
        title: "Digital Verification Workflow",
        description:
          "Organise identity verification through a structured digital process.",
        iconSrc: "/images/bgv/16b77.svg",
      },
      topRight: {
        id: "real-time-status-visibility",
        title: "Real-Time Status Visibility",
        description: "Follow the progress of verification requests.",
        iconSrc: "/images/bgv/53705.svg",
      },
      bottomRight: {
        id: "verification-reporting",
        title: "Verification Reporting",
        description:
          "Access available verification results and case information.",
        iconSrc: "/images/bgv/dea7e.svg",
      },
    },
  },
  capabilities: {
    sectionTag: "Verification Components",
    title: "Digital Identity Verification. Complete Visibility.",
    iconSrc: "/images/bgv/4d8b3.svg",
    capabilities: [
      "Digital Identity Verification – Verify relevant identity information through a digital KYC process.",
      "Live Verification Process – Facilitate a guided verification journey for individuals to complete the required identity checks.",
      "Verification Status Tracking – Monitor verification requests and access available status updates and results through the dashboard.",
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  stats: {
    heading: "Digital Verification. Measurable Performance.",
    subheading:
      "Highlight the operational impact of your digital identity verification process through meaningful performance indicators.",
    stats: [
      {
        value: "95%",
        title: "Digital Verification Completion Rate",
        description: "Structured digital e-KYC completion",
      },
      {
        value: "500",
        title: "Identity Verifications Completed",
        description: "Verified digital identity checks",
      },
      {
        value: "30 Minutes",
        title: "Average Verification Turnaround",
        description: "Fast live e-KYC processing",
      },
    ],
  },
  howItWorks: {
    title: "From Verification Request to Authorisation. Six Simple Steps.",
    subtitle:
      "Initiate and manage live e-KYC verification through a structured six-stage workflow.",
    illustrationImage: "/images/bgv/49dd1.png",
    steps: [
      {
        stepNumber: 1,
        title: "Category",
        description: "Select Live e-KYC Verification",
      },
      {
        stepNumber: 2,
        title: "Packages",
        description: "Choose the appropriate e-KYC verification package",
      },
      {
        stepNumber: 3,
        title: "Candidates",
        description:
          "Select the individuals whose identities need to be verified.",
      },
      {
        stepNumber: 4,
        title: "Details",
        description:
          "Enter the required candidate information or invite individuals to complete the digital verification process.",
      },
      {
        stepNumber: 5,
        title: "Review",
        description:
          "Review the selected verification service, pricing and audit details before proceeding.",
      },
      {
        stepNumber: 6,
        title: "Authorize",
        description:
          "Complete the authorisation process, initiate payment and move the e-KYC verification request into the verification queue.",
      },
    ],
  },
  contactCta: {
    title: "Let’s Talk",
    subtitle:
      "Simplify identity checks with live e-KYC verification. Manage digital identity verification requests and monitor verification progress through one platform.",
    imageSrc: "/images/bgv/b305a.png",
    emailPlaceholder: "Enter your work email",
    companyPlaceholder: "Enter your company name",
    buttonText: "Get Started",
  },
};
