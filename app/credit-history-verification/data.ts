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
    headline: "Gain Clarity into Credit History and Financial Background.",
    subheadline:
      "Access relevant credit history information through a structured verification process. Review available financial records and support informed assessments with greater visibility into an individual's credit profile.",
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
    title: "Better Financial Visibility. More Informed Assessments.",
    subtitle:
      "Manage credit history verification requests through a centralised dashboard. Initiate checks, review available credit information and monitor verification progress through an organised screening process.",
    componentsHeading: "Verification Components:",
    items: [
      {
        title: "Credit Profile Review",
        description:
          "Access relevant credit history information to understand an individual's available credit profile.",
      },
      {
        title: "Financial Record Assessment",
        description:
          "Review relevant credit-related records and information to support financial background assessments.",
      },
      {
        title: "Verification Status Tracking",
        description:
          "Monitor the progress of credit history checks and access available verification findings through the dashboard.",
      },
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  endUserSide: {
    title: "A Clear and Guided Credit Verification Experience",
    subtitle:
      "Give individuals a straightforward way to participate in the credit history verification process. Provide the required information and authorisations through a structured journey designed to make each step clear.",
    points: [
      "Guided information submission",
      "Clear authorisation requirements",
      "Structured verification journey",
      "Convenient candidate participation",
    ],
    showcaseImage: "/images/bgv/49dd1.png",
  },
  certification: {
    title: "Responsible Credit Screening. Informed Decisions.",
    subtitle:
      "Support credit history assessments through structured verification processes, responsible information handling and appropriate review of available financial records.",
  },
  whyImportant: {
    title: "Simplify Credit History Verification and Case Management",
    subtitle:
      "Manage credit history checks through one organised platform. Access available credit information, follow verification progress and review relevant findings through a centralised dashboard.",
    centerImage: "/images/bgv/05f01.png",
    features: {
      topLeft: {
        id: "centralised-case-management",
        title: "Centralised Case Management",
        description:
          "Organise and manage multiple credit verification requests.",
      },
      bottomLeft: {
        id: "credit-profile-access",
        title: "Credit Profile Access",
        description: "Review available credit history information.",
        iconSrc: "/images/bgv/16b77.svg",
      },
      topRight: {
        id: "verification-tracking",
        title: "Verification Tracking",
        description:
          "Monitor the progress and status of each verification request.",
        iconSrc: "/images/bgv/53705.svg",
      },
      bottomRight: {
        id: "consolidated-reporting",
        title: "Consolidated Reporting",
        description:
          "Access relevant credit verification findings in an organised format.",
        iconSrc: "/images/bgv/dea7e.svg",
      },
    },
  },
  capabilities: {
    sectionTag: "Verification Components",
    title: "Better Financial Visibility. More Informed Assessments.",
    iconSrc: "/images/bgv/4d8b3.svg",
    capabilities: [
      "Credit Profile Review – Access relevant credit history information to understand an individual's available credit profile.",
      "Financial Record Assessment – Review relevant credit-related records and information to support financial background assessments.",
      "Verification Status Tracking – Monitor the progress of credit history checks and access available verification findings through the dashboard.",
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  stats: {
    heading: "Make Every Credit Check More Meaningful",
    subheading:
      "Measure your credit verification operations through relevant performance and process indicators.",
    stats: [
      {
        value: "91%",
        title: "Verification Completion Rate",
        description: "Structured credit verification completion",
      },
      {
        value: "300",
        title: "Credit Profiles Reviewed",
        description: "Organised credit profile screening",
      },
      {
        value: "12 Hours",
        title: "Average Verification Turnaround",
        description: "Consistent credit check processing",
      },
    ],
  },
  howItWorks: {
    title: "From Credit Check Request to Authorisation. One Clear Process.",
    subtitle:
      "Manage credit history verification through six organised stages, making it easier to initiate and monitor each request.",
    illustrationImage: "/images/bgv/49dd1.png",
    steps: [
      {
        stepNumber: 1,
        title: "Category",
        description: "Select Credit History Verification",
      },
      {
        stepNumber: 2,
        title: "Packages",
        description: "Choose the relevant credit history verification check",
      },
      {
        stepNumber: 3,
        title: "Candidates",
        description:
          "Select the individuals whose credit history needs to be verified.",
      },
      {
        stepNumber: 4,
        title: "Details",
        description:
          "Enter the required candidate information or invite individuals to provide the necessary details and authorisations.",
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
          "Complete the authorisation process, initiate payment and move the credit history verification request into the verification queue.",
      },
    ],
  },
  contactCta: {
    title: "Let’s Talk",
    subtitle:
      "Review individual credit history information through a structured credit verification process. Manage credit checks and access relevant financial insights.",
    imageSrc: "/images/bgv/b305a.png",
    emailPlaceholder: "Enter your work email",
    companyPlaceholder: "Enter your company name",
    buttonText: "Get Started",
  },
};
