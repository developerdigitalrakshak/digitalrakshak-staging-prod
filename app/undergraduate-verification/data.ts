import { BgvServicePageData } from "@/components/bgv/types";

export const serviceData: BgvServicePageData = {
  hero: {
    headline: "Undergraduate (UG) Verification Services",
    subheadline:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    primaryButton: {
      text: "Get Started",
      href: "#contact",
    },
    secondaryButton: {
      text: "Explore Our Services",
      href: "#capabilities",
    },
    images: {
      mainMockup: "/images/bgv/4aef0.png",
      leftCard: "/images/bgv/46bb4.png",
      rightCard: "/images/bgv/b69e7.png",
    },
  },
  whyImportant: {
    title: "Why Is Undergraduate (UG) Verification Important?",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore.",
    centerImage: "/images/bgv/05f01.png",
    features: {
      topLeft: {
        id: "feature-1",
        title: "Lorem Ipsum Dolor",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
      },
      bottomLeft: {
        id: "feature-2",
        title: "Consectetur Adipiscing",
        description:
          "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
        iconSrc: "/images/bgv/16b77.svg",
      },
      topRight: {
        id: "feature-3",
        title: "Sed Do Eiusmod",
        description:
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
        iconSrc: "/images/bgv/53705.svg",
      },
      bottomRight: {
        id: "feature-4",
        title: "Tempor Incididunt",
        description:
          "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.",
        iconSrc: "/images/bgv/dea7e.svg",
      },
    },
  },
  capabilities: {
    sectionTag: "Benefits",
    title: "Our Undergraduate (UG) Capabilities",
    iconSrc: "/images/bgv/4d8b3.svg",
    capabilities: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco",
      "Duis aute irure dolor in reprehenderit in voluptate velit",
      "Excepteur sint occaecat cupidatat non proident sunt in culpa",
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur",
      "Neque porro quisquam est qui dolorem ipsum quia dolor",
      "Quis autem vel eum iure reprehenderit qui in ea voluptate",
    ],
    showcaseImage: "/images/bgv/f0016.png",
  },
  howItWorks: {
    title: "How It Works?",
    illustrationImage: "/images/bgv/49dd1.png",
    steps: [
      {
        stepNumber: 1,
        title: "Lorem Ipsum Dolor Sit",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
      },
      {
        stepNumber: 2,
        title: "Consectetur Adipiscing Elit",
        description:
          "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.",
      },
      {
        stepNumber: 3,
        title: "Receive Verified Reports",
        description:
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
      },
    ],
  },
  stats: {
    heading: "Lorem Ipsum is simply dummy text of the printing",
    subheading:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    stats: [
      {
        value: "11%",
        title: "Lorem Ipsum",
        description: "Lorem ipsum dolor sit amet",
      },
      {
        value: "03",
        title: "Dolor Sit Amet",
        description: "Consectetur adipiscing elit",
      },
      {
        value: "10+",
        title: "BGV Checks",
        description: "Sed do eiusmod tempor",
      },
    ],
  },
  contactCta: {
    title: "Let’s Talk",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    imageSrc: "/images/bgv/b305a.png",
    emailPlaceholder: "Enter your work email",
    companyPlaceholder: "Enter your company name",
    buttonText: "Get Started",
  },
};
