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
    headline: "Make Every Hiring Decision a Confident One",
    subheadline:
      "Verify employee identities, address details and employment history through a structured background verification process. Simplify screening, gain visibility into verification progress and make informed hiring decisions.",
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
    title: "Complete Visibility. Better Hiring Decisions.",
    subtitle:
      "Manage employee background checks through a centralised dashboard. Select verification services, initiate candidate checks and monitor the progress of each verification request.",
    componentsHeading: "Verification Services Available:",
    items: [
      {
        title: "ID Verification",
        description:
          "Validate candidate identity details to establish confidence in the information provided.",
      },
      {
        title: "Address Verification",
        description:
          "Choose digital or physical address verification based on your screening requirements.",
      },
      {
        title: "Employment Verification",
        description:
          "Verify previous employment details, covering the last employer or up to three employers.",
      },
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  endUserSide: {
    title: "A Clear and Convenient Verification Experience",
    subtitle:
      "Candidates can participate in the verification process through a guided experience. Provide the required employment and personal details and complete the requested verification steps with clarity at every stage.",
    points: [
      "Simple verification journey",
      "Guided information submission",
      "Clear verification requirements",
      "Convenient candidate participation",
    ],
    showcaseImage: "/images/bgv/49dd1.png",
  },
  certification: {
    title: "Built Around Verification Standards and Accountability",
    subtitle:
      "A structured approach to employee screening, with an emphasis on verification accuracy, responsible processes and transparent reporting.",
  },
  whyImportant: {
    title: "Everything You Need to Manage Employee Verification",
    subtitle:
      "Bring multiple employee verification requirements into one organised workflow. Manage requests, follow verification progress and access relevant screening information through your dashboard.",
    centerImage: "/images/bgv/05f01.png",
    features: {
      topLeft: {
        id: "centralised-verification-management",
        title: "Centralised Verification Management",
        description: "Manage different employee checks from one place.",
      },
      bottomLeft: {
        id: "flexible-check-selection",
        title: "Flexible Check Selection",
        description:
          "Choose ID, address and employment verification as required.",
        iconSrc: "/images/bgv/16b77.svg",
      },
      topRight: {
        id: "candidate-management",
        title: "Candidate Management",
        description:
          "Organise candidate profiles and verification requests.",
        iconSrc: "/images/bgv/53705.svg",
      },
      bottomRight: {
        id: "progress-visibility",
        title: "Progress Visibility",
        description:
          "Follow the verification journey from initiation to completion.",
        iconSrc: "/images/bgv/dea7e.svg",
      },
    },
  },
  capabilities: {
    sectionTag: "Verification Services Available",
    title: "Complete Visibility. Better Hiring Decisions.",
    iconSrc: "/images/bgv/4d8b3.svg",
    capabilities: [
      "ID Verification – Validate candidate identity details to establish confidence in the information provided.",
      "Address Verification – Choose digital or physical address verification based on your screening requirements.",
      "Employment Verification – Verify previous employment details, covering the last employer or up to three employers.",
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  stats: {
    heading: "Make Your Verification Process Count",
    subheading:
      "Use measurable performance indicators to demonstrate the value of your background verification process.",
    stats: [
      {
        value: "95%",
        title: "Verification Completion Rate",
        description: "Structured background verification completion",
      },
      {
        value: "90%",
        title: "Digital Verification Share",
        description: "Automated digital screening coverage",
      },
      {
        value: "12 Hours",
        title: "Average Verification Turnaround",
        description: "Fast and consistent processing",
      },
    ],
  },
  howItWorks: {
    title: "From Verification Request to Authorisation. One Structured Workflow.",
    subtitle:
      "A guided six-stage process makes employee background verification easier to initiate, manage and authorise.",
    illustrationImage: "/images/bgv/49dd1.png",
    steps: [
      {
        stepNumber: 1,
        title: "Category",
        description:
          "Select the verification checks, including ID, address and employment verification.",
      },
      {
        stepNumber: 2,
        title: "Packages",
        description: "Choose the appropriate verification checks and packages",
      },
      {
        stepNumber: 3,
        title: "Candidates",
        description:
          "Select the candidates or target profiles for whom verification needs to be initiated.",
      },
      {
        stepNumber: 4,
        title: "Details",
        description:
          "Enter the required employment information or invite candidates to participate",
      },
      {
        stepNumber: 5,
        title: "Review",
        description:
          "Review the selected verification checks, pricing and audit details",
      },
      {
        stepNumber: 6,
        title: "Authorize",
        description:
          "Complete the authorisation process, initiate payment and move the verification request into the queue.",
      },
    ],
  },
  contactCta: {
    title: "Let’s Talk",
    subtitle:
      "Simplify employee background verification with ID, address and employment checks. Manage candidate screening through a structured verification workflow.",
    imageSrc: "/images/bgv/b305a.png",
    emailPlaceholder: "Enter your work email",
    companyPlaceholder: "Enter your company name",
    buttonText: "Get Started",
  },
};
