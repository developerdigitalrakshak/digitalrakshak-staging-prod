export interface NavLinkItem {
  label: string;
  href: string;
}

export interface BgvNavbarProps {
  logo?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  brandName?: string;
  navLinks: NavLinkItem[];
  demoButtonText?: string;
  onDemoClick?: () => void;
  demoHref?: string;
}

export interface BgvHeroProps {
  headline: string;
  subheadline: string;
  primaryButton: {
    text: string;
    href?: string;
    onClick?: () => void;
  };
  secondaryButton: {
    text: string;
    href?: string;
    onClick?: () => void;
  };
  images: {
    mainMockup: string;
    leftCard: string;
    rightCard: string;
  };
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconSrc?: string;
}

export interface BgvWhyImportantProps {
  title: string;
  subtitle: string;
  centerImage: string;
  features: {
    topLeft: FeatureItem;
    bottomLeft: FeatureItem;
    topRight: FeatureItem;
    bottomRight: FeatureItem;
  };
}

export interface BgvCapabilitiesProps {
  sectionTag: string;
  title: string;
  iconSrc?: string;
  capabilities: string[];
  showcaseImage: string;
}

export interface StepItem {
  stepNumber?: number;
  title: string;
  description: string;
}

export interface BgvHowItWorksProps {
  title: string;
  subtitle?: string;
  illustrationImage: string;
  steps: StepItem[];
}

export interface StatItem {
  value: string;
  title: string;
  description: string;
}

export interface BgvStatsProps {
  heading: string;
  subheading: string;
  stats: StatItem[];
  /** Where the figures come from. The section is shown only when this is filled in. */
  source?: string;
}

export interface BgvContactCtaProps {
  title: string;
  subtitle: string;
  imageSrc: string;
  emailPlaceholder?: string;
  companyPlaceholder?: string;
  buttonText?: string;
  onSubmit?: (data: { email: string; company: string }) => void;
}

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

export interface SocialLinkItem {
  iconSrc: string;
  href: string;
  ariaLabel: string;
}

export interface BgvFooterProps {
  brandName: string;
  trademark?: string;
  tagline: string;
  logoSrc: string;
  socialLinks: SocialLinkItem[];
  columns: FooterColumn[];
  copyrightText: string;
}

export interface BgvClientSideProps {
  title: string;
  subtitle: string;
  componentsHeading?: string;
  items: { title: string; description: string }[];
  showcaseImage: string;
}

export interface BgvEndUserSideProps {
  title: string;
  subtitle: string;
  points: string[];
  showcaseImage: string;
}

export interface BgvCertificationProps {
  title: string;
  subtitle: string;
  note?: string;
}

export type BgvSectionKey =
  | "whyImportant"
  | "capabilities"
  | "clientSide"
  | "endUserSide"
  | "certification"
  | "howItWorks"
  | "stats";

export interface BgvServicePageData {
  hero: BgvHeroProps;
  whyImportant: BgvWhyImportantProps;
  capabilities: BgvCapabilitiesProps;
  howItWorks: BgvHowItWorksProps;
  stats: BgvStatsProps;
  contactCta: BgvContactCtaProps;
  clientSide?: BgvClientSideProps;
  endUserSide?: BgvEndUserSideProps;
  certification?: BgvCertificationProps;
  sectionOrder?: BgvSectionKey[];
}
