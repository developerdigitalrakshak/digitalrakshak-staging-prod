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
    headline: "Verify Income Details. Make Informed Decisions.",
    subheadline:
      "Validate submitted Income Tax Return information through a structured verification process. Gain better visibility into reported income details and support informed financial and employment-related assessments.",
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
    title: "Clear Financial Insights. Better Verification Decisions.",
    subtitle:
      "Manage ITR verification requests through a centralised dashboard. Initiate checks, review submitted information and monitor the progress of income tax return verification for candidates or individuals.",
    componentsHeading: "Verification Components:",
    items: [
      {
        title: "ITR Document Verification",
        description:
          "Review submitted Income Tax Return documents and relevant details as part of the verification process.",
      },
      {
        title: "Income Details Assessment",
        description:
          "Examine relevant reported income information to support income-related assessments and verification requirements.",
      },
      {
        title: "Verification Status Tracking",
        description:
          "Monitor the progress of verification requests and access the available findings through an organised dashboard.",
      },
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  endUserSide: {
    title: "A Simple Process for Income Verification",
    subtitle:
      "Provide individuals with a structured verification journey to submit the required Income Tax Return information and complete the requested verification steps. A guided experience helps candidates understand the documentation requirements and participate in the process with greater clarity.",
    points: [
      "Guided ITR information submission",
      "Clear documentation requirements",
      "Structured verification journey",
      "Convenient candidate participation",
    ],
    showcaseImage: "/images/bgv/49dd1.png",
  },
  certification: {
    title: "Financial Verification with a Structured Approach",
    subtitle:
      "Support informed assessments through organised document verification, responsible information handling and a consistent approach to reviewing submitted financial information.",
  },
  whyImportant: {
    title: "Simplify ITR Verification and Financial Information Management",
    subtitle:
      "Manage Income Tax Return verification requests through one organised platform. Review submitted information, monitor verification progress and access relevant findings without losing visibility across cases.",
    centerImage: "/images/bgv/05f01.png",
    features: {
      topLeft: {
        id: "centralised-case-management",
        title: "Centralised Case Management",
        description: "Organise and manage multiple ITR verification requests.",
      },
      bottomLeft: {
        id: "document-review",
        title: "Document Review",
        description:
          "Access submitted ITR documents and relevant information.",
        iconSrc: "/images/bgv/16b77.svg",
      },
      topRight: {
        id: "verification-tracking",
        title: "Verification Tracking",
        description: "Monitor the progress and status of each request.",
        iconSrc: "/images/bgv/53705.svg",
      },
      bottomRight: {
        id: "consolidated-reporting",
        title: "Consolidated Reporting",
        description:
          "Review available verification findings through an organised dashboard.",
        iconSrc: "/images/bgv/dea7e.svg",
      },
    },
  },
  capabilities: {
    sectionTag: "Verification Components",
    title: "Clear Financial Insights. Better Verification Decisions.",
    iconSrc: "/images/bgv/4d8b3.svg",
    capabilities: [
      "ITR Document Verification – Review submitted Income Tax Return documents and relevant details as part of the verification process.",
      "Income Details Assessment – Examine relevant reported income information to support income-related assessments and verification requirements.",
      "Verification Status Tracking – Monitor the progress of verification requests and access the available findings through an organised dashboard.",
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  stats: {
    heading: "Turn Financial Information into Meaningful Insights",
    subheading:
      "Measure the effectiveness of your ITR verification process through relevant operational and performance indicators.",
    stats: [
      {
        value: "91%",
        title: "Verification Completion Rate",
        description: "Structured ITR verification completion",
      },
      {
        value: "200",
        title: "ITR Records Verified",
        description: "Income Tax Return document verification",
      },
      {
        value: "12 Hours",
        title: "Average Verification Turnaround",
        description: "Consistent ITR verification processing",
      },
    ],
  },
  howItWorks: {
    title: "From ITR Submission to Verification. A Structured Journey.",
    subtitle:
      "Manage Income Tax Return verification through six organised stages, from selecting the required check to authorising the verification request.",
    illustrationImage: "/images/bgv/49dd1.png",
    steps: [
      {
        stepNumber: 1,
        title: "Category",
        description:
          "Select Income Tax Return (ITR) Verification as the required verification category.",
      },
      {
        stepNumber: 2,
        title: "Packages",
        description: "Choose the appropriate ITR verification check",
      },
      {
        stepNumber: 3,
        title: "Candidates",
        description:
          "Select the candidates or individuals whose ITR information needs to be verified.",
      },
      {
        stepNumber: 4,
        title: "Details",
        description:
          "Enter the required individual information or invite candidates to provide the necessary details and documents.",
      },
      {
        stepNumber: 5,
        title: "Review",
        description:
          "Review the selected verification check, pricing and audit details before proceeding.",
      },
      {
        stepNumber: 6,
        title: "Authorize",
        description:
          "Complete the authorisation process, initiate payment and move the ITR verification request into the verification queue.",
      },
    ],
  },
  contactCta: {
    title: "Let’s Talk",
    subtitle:
      "Verify submitted Income Tax Return information through a structured ITR verification process. Review income details and manage verification requests efficiently.",
    imageSrc: "/images/bgv/b305a.png",
    emailPlaceholder: "Enter your work email",
    companyPlaceholder: "Enter your company name",
    buttonText: "Get Started",
  },
};
