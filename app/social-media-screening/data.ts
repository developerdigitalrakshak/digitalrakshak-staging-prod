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
    headline: "Understand Online Presence. Make Informed Decisions.",
    subheadline:
      "Build a broader understanding of candidate profiles through structured social media screening. Review relevant publicly available online information and support informed hiring decisions with a consistent screening process.",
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
    title: "Online Profile Insights. Better Screening Visibility.",
    subtitle:
      "Manage social media screening requests through a structured workflow and review relevant findings in an organised format.",
    componentsHeading: "Screening Components:",
    items: [
      {
        title: "Public Profile Review",
        description:
          "Review relevant information available through publicly accessible social media profiles.",
      },
      {
        title: "Online Presence Assessment",
        description:
          "Understand a candidate's publicly visible digital presence across relevant platforms.",
      },
      {
        title: "Content & Activity Review",
        description:
          "Assess publicly available content and activity against defined, job-relevant screening criteria.",
      },
      {
        title: "Consolidated Screening Insights",
        description:
          "Bring relevant observations together to support consistent review and decision-making.",
      },
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  endUserSide: {
    title: "A Clear and Transparent Screening Experience.",
    subtitle:
      "Help candidates understand the social media screening process and the information that may be considered.",
    points: [
      "Screening Information: Understand the purpose and scope of the screening request.",
      "Profile Details: Provide relevant profile information when requested.",
      "Participation & Authorisation: Complete applicable consent or authorisation requirements.",
      "Process Updates: Stay informed about the progress of the screening request, where available.",
    ],
    showcaseImage: "/images/bgv/49dd1.png",
  },
  certification: {
    title: "Responsible Screening. Built on Trust and Accountability.",
    subtitle:
      "Social media screening should follow a consistent, transparent and responsible approach to reviewing publicly available information. Focus on relevant, job-related information while respecting candidate privacy and applicable data protection requirements.",
  },
  whyImportant: {
    title: "Bring Social Media Screening into One Workflow.",
    subtitle:
      "Organise candidate screening requests and relevant findings through a centralised dashboard.",
    centerImage: "/images/bgv/05f01.png",
    features: {
      topLeft: {
        id: "centralised-screening-management",
        title: "Centralised Screening Management",
        description:
          "Manage social media screening requests and candidate information in one place.",
      },
      bottomLeft: {
        id: "profile-based-review",
        title: "Profile-Based Review",
        description:
          "Organise relevant publicly available profile information for screening.",
        iconSrc: "/images/bgv/16b77.svg",
      },
      topRight: {
        id: "screening-status-tracking",
        title: "Screening Status Tracking",
        description:
          "Monitor the progress of individual screening requests.",
        iconSrc: "/images/bgv/53705.svg",
      },
      bottomRight: {
        id: "consolidated-reporting",
        title: "Consolidated Reporting",
        description:
          "Present relevant screening observations in an organised format to support review and decision-making.",
        iconSrc: "/images/bgv/dea7e.svg",
      },
    },
  },
  capabilities: {
    sectionTag: "Social Media Screening",
    title: "Online Profile Insights. Better Screening Visibility.",
    iconSrc: "/images/bgv/4d8b3.svg",
    capabilities: [
      "Public Profile Review – Review relevant information available through publicly accessible social media profiles.",
      "Online Presence Assessment – Understand a candidate's publicly visible digital presence across relevant platforms.",
      "Content & Activity Review – Assess publicly available content and activity against defined, job-relevant screening criteria.",
      "Consolidated Screening Insights – Bring relevant observations together to support consistent review and decision-making.",
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  stats: {
    heading: "Bringing Greater Visibility to Candidate Screening.",
    subheading:
      "Demonstrate the scale and operational performance of your social media screening service using verified business data.",
    stats: [
      {
        value: "93%",
        title: "Screening Completion Rate",
        description: "Structured social media screening completion",
      },
      {
        value: "300+",
        title: "Candidate Profiles Screened",
        description: "Public digital presence assessment",
      },
      {
        value: "12 Hours",
        title: "Average Screening Turnaround",
        description: "Consistent screening turnaround",
      },
    ],
  },
  howItWorks: {
    title: "A Structured Process for Social Media Screening.",
    illustrationImage: "/images/bgv/49dd1.png",
    steps: [
      {
        stepNumber: 1,
        title: "Category",
        description:
          "Select Social Media Screening as the required verification category.",
      },
      {
        stepNumber: 2,
        title: "Packages",
        description:
          "Choose the required social media screening checks or available screening package.",
      },
      {
        stepNumber: 3,
        title: "Candidates",
        description:
          "Select the candidate or candidates for whom screening is required.",
      },
      {
        stepNumber: 4,
        title: "Details",
        description:
          "Enter the required candidate information or invite candidates to provide relevant profile details and complete applicable authorisations.",
      },
      {
        stepNumber: 5,
        title: "Review",
        description:
          "Review the selected screening checks, pricing and relevant request details before proceeding.",
      },
      {
        stepNumber: 6,
        title: "Authorize",
        description:
          "Complete the authorisation process and initiate payment to move the screening request into the verification queue.",
      },
    ],
  },
  contactCta: {
    title: "Let’s Talk",
    subtitle:
      "Make informed hiring decisions with structured social media screening. Review relevant publicly available candidate information through an organised screening process.",
    imageSrc: "/images/bgv/b305a.png",
    emailPlaceholder: "Enter your work email",
    companyPlaceholder: "Enter your company name",
    buttonText: "Get Started",
  },
};
