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
    headline: "Verify Academic Credentials. Make Informed Hiring Decisions.",
    subheadline:
      "Validate educational qualifications with a structured education verification process. From school certificates to postgraduate degrees, manage academic verification requests and gain better visibility into candidate education records.",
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
    title: "Academic Verification. Complete Visibility.",
    subtitle:
      "Manage candidate education checks across different qualification levels through a structured verification workflow.",
    componentsHeading: "Qualification Levels:",
    items: [
      {
        title: "10th Standard Verification",
        description:
          "Review and validate the candidate's secondary school education details and submitted academic records.",
      },
      {
        title: "12th Standard Verification",
        description:
          "Verify higher secondary education details and supporting academic information.",
      },
      {
        title: "Undergraduate (UG) Verification",
        description:
          "Review undergraduate qualifications, degree details and relevant academic records.",
      },
      {
        title: "Postgraduate (PG) Verification",
        description:
          "Validate postgraduate qualifications and supporting education credentials.",
      },
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  endUserSide: {
    title: "A Simple and Guided Academic Verification Experience.",
    subtitle:
      "Make it easier for candidates to participate in education verification through a clear and structured process.",
    points: [
      "Submit Education Details: Provide academic information for the required qualification levels.",
      "Upload Supporting Documents: Submit relevant certificates or academic records as requested.",
      "Follow Verification Instructions: Understand the information and documents required at each stage.",
      "Track Your Submission: Stay informed about the progress of the verification request, where this functionality is available.",
    ],
    showcaseImage: "/images/bgv/49dd1.png",
  },
  certification: {
    title: "Academic Verification with Trust and Accountability.",
    subtitle:
      "Support informed hiring decisions with a structured approach to reviewing educational qualifications and academic credentials. Our verification process is designed to help organisations review candidate-provided education information and supporting records.",
  },
  whyImportant: {
    title: "Manage Every Academic Verification in One Place.",
    subtitle:
      "Bring different education verification requirements into a centralised workflow.",
    centerImage: "/images/bgv/05f01.png",
    features: {
      topLeft: {
        id: "qualification-based-verification",
        title: "Qualification-Based Verification",
        description:
          "Manage 10th, 12th, UG and PG verification requirements.",
      },
      bottomLeft: {
        id: "centralised-candidate-management",
        title: "Centralised Candidate Management",
        description:
          "Organise candidate information and education verification requests.",
        iconSrc: "/images/bgv/16b77.svg",
      },
      topRight: {
        id: "verification-status-tracking",
        title: "Verification Status Tracking",
        description:
          "Monitor the progress of academic verification requests.",
        iconSrc: "/images/bgv/53705.svg",
      },
      bottomRight: {
        id: "consolidated-verification-records",
        title: "Consolidated Verification Records",
        description:
          "Keep relevant verification information organised for review and reference.",
        iconSrc: "/images/bgv/dea7e.svg",
      },
    },
  },
  capabilities: {
    sectionTag: "Academic Verification",
    title: "Academic Verification. Complete Visibility.",
    iconSrc: "/images/bgv/4d8b3.svg",
    capabilities: [
      "10th Standard Verification – Review and validate the candidate's secondary school education details and submitted academic records.",
      "12th Standard Verification – Verify higher secondary education details and supporting academic information.",
      "Undergraduate (UG) Verification – Review undergraduate qualifications, degree details and relevant academic records.",
      "Postgraduate (PG) Verification – Validate postgraduate qualifications and supporting education credentials.",
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  stats: {
    heading: "Building Confidence Through Verified Information.",
    subheading:
      "Use verified business performance data to demonstrate the scale and effectiveness of your education verification service.",
    stats: [
      {
        value: "95%",
        title: "Education Verification Completion Rate",
        description: "Consistent academic verification completion",
      },
      {
        value: "500+",
        title: "Academic Records Verified",
        description: "10th, 12th, UG and PG credentials",
      },
      {
        value: "24 Hours",
        title: "Average Verification Turnaround",
        description: "Structured academic check processing",
      },
    ],
  },
  howItWorks: {
    title: "A Structured Process for Academic Verification.",
    illustrationImage: "/images/bgv/49dd1.png",
    steps: [
      {
        stepNumber: 1,
        title: "Category",
        description:
          "Select Education & Academic Verification as the required verification category.",
      },
      {
        stepNumber: 2,
        title: "Packages",
        description:
          "Choose the academic verification checks required: 10th, 12th, Undergraduate (UG) or Postgraduate (PG).",
      },
      {
        stepNumber: 3,
        title: "Candidates",
        description:
          "Select the candidate or candidates for whom education verification is required.",
      },
      {
        stepNumber: 4,
        title: "Details",
        description:
          "Enter the required candidate and academic details, or invite candidates to submit their information and supporting documents.",
      },
      {
        stepNumber: 5,
        title: "Review",
        description:
          "Review the selected education checks, pricing and relevant request details before proceeding.",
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
      "Verify candidate academic qualifications with structured education verification for 10th, 12th, UG and PG credentials. Manage education checks through one platform.",
    imageSrc: "/images/bgv/b305a.png",
    emailPlaceholder: "Enter your work email",
    companyPlaceholder: "Enter your company name",
    buttonText: "Get Started",
  },
};
