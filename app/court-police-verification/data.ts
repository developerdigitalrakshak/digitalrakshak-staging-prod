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
    headline: "Verify Records. Strengthen Hiring Confidence.",
    subheadline:
      "Support informed hiring decisions with structured court record checks and police verification. Review relevant records through an organised verification process and gain better visibility into candidate screening requirements.",
    primaryButton: {
      text: "Get Started",
      href: "#contact",
    },
    secondaryButton: {
      text: "Book a Demo",
      href: "#client-side",
    },
    images: {
      mainMockup: "/images/bgv/4aef0.png",
      leftCard: "/images/bgv/46bb4.png",
      rightCard: "/images/bgv/b69e7.png",
    },
  },
  clientSide: {
    title: "Comprehensive Record Checks. Better Screening Visibility.",
    subtitle:
      "Manage court and police verification requests through a structured workflow designed to help organisations review relevant candidate records.",
    componentsHeading: "Verification Components:",
    items: [
      {
        title: "Court Record Checks",
        description:
          "Review relevant court records associated with a candidate to support background screening and informed assessment.",
      },
      {
        title: "Police Verification",
        description:
          "Manage police verification requests to review relevant information through the applicable verification process.",
      },
      {
        title: "Consolidated Verification Overview",
        description:
          "Keep court record and police verification requests organised for easier review and management.",
      },
      {
        title: "Verification Status Tracking",
        description:
          "Monitor the progress of verification requests and stay informed about their status.",
      },
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  endUserSide: {
    title: "A Clear and Guided Verification Experience.",
    subtitle:
      "Make court and police verification easier for candidates through a structured process with clear information requirements.",
    points: [
      "Understand the Requirements: Know which verification checks are required and what information needs to be provided.",
      "Submit Candidate Details: Provide the relevant personal and address information requested for verification.",
      "Complete Authorisation: Provide applicable consent and authorisation for the requested checks.",
      "Follow Verification Progress: Stay informed about the status of the verification request, where available.",
    ],
    showcaseImage: "/images/bgv/49dd1.png",
  },
  certification: {
    title: "Responsible Verification. Built on Trust and Accountability.",
    subtitle:
      "Court and police verification require a careful and responsible approach to handling sensitive information. Support informed screening decisions through structured verification workflows, appropriate authorisation and responsible handling of relevant records.",
  },
  whyImportant: {
    title: "Manage Court & Police Verification in One Place.",
    subtitle:
      "Bring different record verification requirements into a centralised workflow.",
    centerImage: "/images/bgv/05f01.png",
    features: {
      topLeft: {
        id: "centralised-verification-management",
        title: "Centralised Verification Management",
        description:
          "Manage court record and police verification requests through one organised dashboard.",
      },
      bottomLeft: {
        id: "separate-verification-categories",
        title: "Separate Verification Categories",
        description:
          "Distinguish court record checks from police verification requests.",
        iconSrc: "/images/bgv/16b77.svg",
      },
      topRight: {
        id: "verification-status-tracking",
        title: "Verification Status Tracking",
        description:
          "Monitor individual requests and their progress through the verification workflow.",
        iconSrc: "/images/bgv/53705.svg",
      },
      bottomRight: {
        id: "consolidated-verification-records",
        title: "Consolidated Verification Records",
        description:
          "Keep relevant findings and verification information organised for review and reference.",
        iconSrc: "/images/bgv/dea7e.svg",
      },
    },
  },
  capabilities: {
    sectionTag: "Court & Police Verification",
    title: "Comprehensive Record Checks. Better Screening Visibility.",
    iconSrc: "/images/bgv/4d8b3.svg",
    capabilities: [
      "Court Record Checks – Review relevant court records associated with a candidate to support background screening and informed assessment.",
      "Police Verification – Manage police verification requests to review relevant information through the applicable verification process.",
      "Consolidated Verification Overview – Keep court record and police verification requests organised for easier review and management.",
      "Verification Status Tracking – Monitor the progress of verification requests and stay informed about their status.",
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  stats: {
    heading: "Building Confidence Through Responsible Verification.",
    subheading:
      "Use verified operational data to demonstrate the scale and performance of your verification services.",
    stats: [
      {
        value: "97%",
        title: "Verification Completion Rate",
        description: "Structured record verification completion",
      },
      {
        value: "800+",
        title: "Verification Requests Processed",
        description: "Court record and police verification",
      },
      {
        value: "24 Hours",
        title: "Average Verification Turnaround",
        description: "Consistent verification processing",
      },
    ],
  },
  howItWorks: {
    title: "A Structured Process for Court & Police Verification.",
    illustrationImage: "/images/bgv/49dd1.png",
    steps: [
      {
        stepNumber: 1,
        title: "Category",
        description: "Select Court & Police Verification",
      },
      {
        stepNumber: 2,
        title: "Packages",
        description:
          "Choose the required verification checks: Court Record Checks, Police Verification or both, depending on the available service package.",
      },
      {
        stepNumber: 3,
        title: "Candidates",
        description: "Select the candidate or candidates",
      },
      {
        stepNumber: 4,
        title: "Details",
        description:
          "Enter the required candidate information, or invite candidates to submit their information.",
      },
      {
        stepNumber: 5,
        title: "Review",
        description:
          "Review the selected checks, pricing and relevant request details before proceeding.",
      },
      {
        stepNumber: 6,
        title: "Authorize",
        description:
          "Complete the authorisation process and initiate payment to move the verification request into the verification queue.",
      },
    ],
  },
  contactCta: {
    title: "Let’s Talk",
    subtitle:
      "Support informed hiring decisions with structured court record checks and police verification. Manage candidate verification requests through an organised workflow.",
    imageSrc: "/images/bgv/b305a.png",
    emailPlaceholder: "Enter your work email",
    companyPlaceholder: "Enter your company name",
    buttonText: "Get Started",
  },
};
