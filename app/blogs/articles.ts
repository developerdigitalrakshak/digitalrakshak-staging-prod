export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  subsections?: {
    heading: string;
    paragraphs: string[];
  }[];
  bullets?: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  category:
    | "Identity & KYC"
    | "Business Verification"
    | "Screening"
    | "Fraud Prevention"
    | "Compliance"
    | "APIs & Technology";
  displayCategory: string;
  serviceTab: "api" | "bgv" | "identity";
  serviceTags: string[];
  excerpt: string;
  intro: string;
  author: string;
  publishedDate: string;
  updatedDate: string;
  image: string;
  imageAlt: string;
  isLatest?: boolean;
  isPopular?: boolean;
  sections: BlogSection[];
  internalLinks: { label: string; href: string }[];
  closingCtaTitle: string;
  closingCtaDescription: string;
}

export const BLOG_CATEGORIES = [
  {
    id: "All",
    label: "All",
    description:
      "Explore practical information, verification explainers and business-focused guidance across all digital trust topics.",
  },
  {
    id: "Identity & KYC",
    label: "Identity & KYC",
    description:
      "Identity checks, e-KYC workflows, document verification and customer onboarding.",
  },
  {
    id: "Business Verification",
    label: "Business Verification",
    description:
      "Company information, GSTIN, MSME, business records and KYB processes.",
  },
  {
    id: "Screening",
    label: "Screening",
    description:
      "Employee background checks, employment and education verification, and due diligence.",
  },
  {
    id: "Fraud Prevention",
    label: "Fraud Prevention",
    description:
      "Document review, identity risk signals and practical ways to strengthen verification workflows.",
  },
  {
    id: "Compliance",
    label: "Compliance",
    description:
      "Verification responsibilities, data handling, permissions and process considerations.",
  },
  {
    id: "APIs & Technology",
    label: "APIs & Technology",
    description:
      "API integration, automation, verification workflows and digital onboarding technology.",
  },
] as const;

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "employee-background-verification-process-india",
    title: "Employee Background Verification Process in India: Step-by-Step Guide",
    category: "Screening",
    displayCategory: "Background Verification",
    serviceTab: "bgv",
    serviceTags: ["All Topics", "Identity", "Employment", "Education", "Address"],
    excerpt:
      "Understand the key stages of employee background verification in India, from candidate details and identity checks to employment, education and address verification. Learn how employers can organise a consistent screening process.",
    intro:
      "Hiring across distributed teams and high-growth functions requires a structured, transparent way to validate candidate information. This guide breaks down the typical stages of employee background verification in India so HR and compliance teams can build a consistent screening workflow.",
    author: "DigitalRakshak Editorial",
    publishedDate: "2026-12-10",
    updatedDate: "2026-12-20",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1000&q=80",
    imageAlt: "HR specialist reviewing employee background verification checklist",
    isLatest: true,
    sections: [
      {
        id: "candidate-consent-and-details",
        heading: "1. Candidate Details Collection and Consent",
        paragraphs: [
          "Every structured screening workflow begins with collecting accurate candidate information alongside explicit candidate consent.",
        ],
        bullets: [
          "Full legal name, date of birth, and contact details",
          "Government-issued identity details such as PAN or Aadhaar (where applicable)",
          "Previous employment tenure, designations, and HR/reporting contacts",
          "Academic credentials and current/permanent residential addresses",
        ],
      },
      {
        id: "core-verification-checks",
        heading: "2. Core Background Verification Checks",
        paragraphs: [
          "Depending on the role and risk profile, employers combine multiple verification checks into one coordinated workflow.",
        ],
        subsections: [
          {
            heading: "Identity & Address Verification",
            paragraphs: [
              "Validates government ID details and confirms residential address through digital geolocation or physical verification.",
            ],
          },
          {
            heading: "Employment & Education Verification",
            paragraphs: [
              "Confirms prior work experience, tenure, and exit status alongside 10th, 12th, undergraduate, or postgraduate academic credentials.",
            ],
          },
        ],
      },
      {
        id: "consolidated-reporting",
        heading: "3. Consolidated Reporting and Hiring Decisions",
        paragraphs: [
          "Once checks are completed, findings are compiled into a structured verification report so hiring teams can review discrepancies, document status, and audit trails before final onboarding.",
        ],
      },
    ],
    internalLinks: [
      { label: "Employee Background Verification", href: "/employee-background-verification" },
      { label: "Identity Verification", href: "/identity-verification" },
      { label: "Employment History Verification", href: "/employment-history-verification" },
    ],
    closingCtaTitle: "Organise Your Employee Screening Workflow",
    closingCtaDescription:
      "Connect with DigitalRakshak to structure identity, address, employment, and education checks for your hiring teams.",
  },
  {
    slug: "why-every-company-needs-employee-background-verification",
    title: "Why Every Company Needs Employee Background Verification Before Hiring",
    category: "Screening",
    displayCategory: "Background Verification",
    serviceTab: "bgv",
    serviceTags: ["All Topics", "Employment", "Risk & Due Diligence", "Business & Compliance"],
    excerpt:
      "Learn why validating candidate information is an important part of responsible hiring and how a structured screening process can support better recruitment decisions.",
    intro:
      "Resumes and interviews provide a snapshot of a candidate's experience, but they rarely verify accuracy on their own. Employee background verification helps organisations validate key credentials and reduce hiring risk before onboarding.",
    author: "DigitalRakshak Editorial",
    publishedDate: "2026-12-05",
    updatedDate: "2026-12-18",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1000&q=80",
    imageAlt: "Recruitment team discussing candidate background verification",
    isPopular: true,
    sections: [
      {
        id: "preventing-hiring-discrepancies",
        heading: "Reducing Resume and Credential Discrepancies",
        paragraphs: [
          "Inflated job titles, overlapping employment dates, and unverified academic qualifications can introduce operational and compliance risks. Pre-employment screening helps surface discrepancies early.",
        ],
      },
      {
        id: "protecting-workplace-trust",
        heading: "Strengthening Workplace and Client Trust",
        paragraphs: [
          "For organisations handling sensitive customer data, financial workflows, or regulated operations, consistent background checks demonstrate due diligence to clients, auditors, and partners.",
        ],
      },
      {
        id: "supporting-moonlighting-checks",
        heading: "Addressing Dual Employment and Financial Signals",
        paragraphs: [
          "Modern screening workflows can also include UAN & Form 26AS checks, court record screening, and credit history checks where relevant to the role.",
        ],
      },
    ],
    internalLinks: [
      { label: "Employee Background Verification", href: "/employee-background-verification" },
      { label: "Moonlighting & Dual Employment Screening", href: "/moonlighting-itr-verification" },
      { label: "Court Record Checks", href: "/court-record-checks" },
    ],
    closingCtaTitle: "Build a Reliable Pre-Hiring Screening Process",
    closingCtaDescription:
      "Explore DigitalRakshak's structured background verification suite tailored for growing teams and enterprises.",
  },
  {
    slug: "what-is-kyc-verification-practical-guide",
    title: "What Is KYC Verification? A Practical Guide for Businesses",
    category: "Identity & KYC",
    displayCategory: "Identity & KYC",
    serviceTab: "identity",
    serviceTags: ["All Topics", "Aadhaar e-KYC", "PAN", "DigiLocker", "Face Match & Liveness"],
    excerpt:
      "An introductory guide to KYC, the information commonly involved and how identity checks support customer onboarding.",
    intro:
      "Know Your Customer (KYC) verification is the foundation of digital customer onboarding across banking, fintech, insurance, and online marketplaces. Understanding what KYC involves helps businesses balance compliance with smooth user journeys.",
    author: "DigitalRakshak Editorial",
    publishedDate: "2026-12-02",
    updatedDate: "2026-12-15",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1000&q=80",
    imageAlt: "Digital KYC identity verification workflow on screen",
    isPopular: true,
    sections: [
      {
        id: "what-kyc-covers",
        heading: "What Information Is Commonly Involved in KYC?",
        paragraphs: [
          "KYC workflows typically combine identity proof, address proof, and tax or biometric signals depending on regulatory and risk requirements.",
        ],
        bullets: [
          "Government-issued ID numbers (PAN, Passport, Voter ID, Driving Licence)",
          "e-KYC and DigiLocker document retrieval",
          "OCR extraction for automated form pre-fill",
          "Face match and liveness checks for remote onboarding",
        ],
      },
      {
        id: "digital-kyc-benefits",
        heading: "How Digital KYC Supports Customer Onboarding",
        paragraphs: [
          "Replacing manual paper reviews with structured e-KYC and OCR workflows reduces onboarding drop-offs and improves verification accuracy.",
        ],
      },
    ],
    internalLinks: [
      { label: "Identity & e-KYC", href: "/identity-ekyc" },
      { label: "Live e-KYC Verification", href: "/live-ekyc-verification" },
      { label: "KYC OCR Plus API", href: "/kyc-ocr-plus-api" },
    ],
    closingCtaTitle: "Streamline Digital Customer Onboarding",
    closingCtaDescription:
      "Talk to DigitalRakshak about modular identity, e-KYC, and OCR verification workflows.",
  },
  {
    slug: "business-verification-and-kyb-guide",
    title: "Business Verification and KYB: A Guide for Business Onboarding",
    category: "Business Verification",
    displayCategory: "Business Verification",
    serviceTab: "api",
    serviceTags: ["All APIs", "Company Records", "Tax Verification", "Due Diligence"],
    excerpt:
      "Explore business validation, company information checks and due diligence considerations before starting a business relationship.",
    intro:
      "Before onboarding vendors, merchants, B2B clients, or channel partners, organisations need reliable visibility into business registration, tax status, and authorised signatories. Know Your Business (KYB) provides that structured check.",
    author: "DigitalRakshak Editorial",
    publishedDate: "2026-11-28",
    updatedDate: "2026-12-12",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&q=80",
    imageAlt: "Modern corporate office buildings representing B2B business verification",
    isPopular: true,
    sections: [
      {
        id: "what-companies-should-check",
        heading: "What Companies Should Check Before Onboarding",
        paragraphs: [
          "A practical KYB checklist validates both legal existence and active tax/operational standing.",
        ],
        bullets: [
          "GSTIN validation and filing status",
          "ROC company & director search",
          "MSME Udyam registration details",
          "Shop & Establishment and TAN verification",
        ],
      },
      {
        id: "due-diligence-value",
        heading: "Reducing Counterparty and Compliance Risk",
        paragraphs: [
          "Verifying business credentials upfront helps prevent shell-entity fraud, invoicing errors, and regulatory non-compliance.",
        ],
      },
    ],
    internalLinks: [
      { label: "GST Verification API", href: "/gst-verification-api" },
      { label: "ROC Director Search", href: "/roc-director-search" },
      { label: "Business Verification", href: "/business-verification" },
    ],
    closingCtaTitle: "Automate Vendor & Merchant KYB",
    closingCtaDescription:
      "Explore DigitalRakshak's business verification APIs for GSTIN, ROC, MSME Udyam, and due diligence.",
  },
  {
    slug: "how-verification-apis-simplify-digital-onboarding",
    title: "How Verification APIs Support Digital Customer Onboarding",
    category: "APIs & Technology",
    displayCategory: "Verification APIs",
    serviceTab: "api",
    serviceTags: ["All APIs", "Identity Verification", "KYC Verification", "Mobile Verification"],
    excerpt:
      "Understand how API-based verification can connect selected checks with digital applications and business workflows.",
    intro:
      "Modern digital platforms need verification checks to happen inside their own onboarding flows rather than across disconnected portals. Verification APIs connect identity, banking, tax, and document checks directly to your application.",
    author: "DigitalRakshak Editorial",
    publishedDate: "2026-11-24",
    updatedDate: "2026-12-10",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1000&q=80",
    imageAlt: "API integration code and digital verification infrastructure",
    isPopular: true,
    sections: [
      {
        id: "modular-api-architecture",
        heading: "Connecting Modular Checks to Existing Workflows",
        paragraphs: [
          "Instead of building separate integrations for every data source, a unified API marketplace lets engineering teams plug in only the checks their product needs.",
        ],
      },
      {
        id: "faster-onboarding-experience",
        heading: "Improving Onboarding Speed and Data Accuracy",
        paragraphs: [
          "Structured JSON responses eliminate manual transcription errors and give product teams consistent signals to approve or review applications.",
        ],
      },
    ],
    internalLinks: [
      { label: "Explore All APIs", href: "/services" },
      { label: "Mobile Silent Verification API", href: "/mobile-silent-verification-api" },
      { label: "Bank Account Verification API", href: "/bank-account-verification" },
    ],
    closingCtaTitle: "Integrate Verification APIs Into Your Stack",
    closingCtaDescription:
      "Speak with DigitalRakshak to access sandbox credentials and integration documentation.",
  },
  {
    slug: "pan-verification-what-businesses-need-to-know",
    title: "PAN Verification: What Businesses Need to Know",
    category: "Identity & KYC",
    displayCategory: "Identity & KYC",
    serviceTab: "identity",
    serviceTags: ["All Topics", "PAN", "Document Verification"],
    excerpt:
      "Learn how PAN verification supports tax compliance, customer onboarding, and identity validation across Indian businesses.",
    intro:
      "The Permanent Account Number (PAN) is one of the most widely used identifiers for financial transactions, vendor onboarding, and KYC in India. Validating PAN details helps confirm identity and tax status accurately.",
    author: "DigitalRakshak Editorial",
    publishedDate: "2026-11-18",
    updatedDate: "2026-12-08",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1000&q=80",
    imageAlt: "Financial compliance and PAN verification review",
    sections: [
      {
        id: "why-pan-checks-matter",
        heading: "Why Businesses Validate PAN Records",
        paragraphs: [
          "PAN verification confirms whether a PAN is active and whether the registered holder name matches the individual or entity being onboarded.",
        ],
      },
      {
        id: "common-use-cases",
        heading: "Common Business Use Cases",
        paragraphs: [
          "Used across fintech account opening, vendor payouts, employee tax onboarding, and marketplace seller verification.",
        ],
      },
    ],
    internalLinks: [
      { label: "Identity Verification", href: "/identity-verification" },
      { label: "ITR Verification API", href: "/itr-verification" },
    ],
    closingCtaTitle: "Validate PAN & Tax Records Accurately",
    closingCtaDescription:
      "Discover how DigitalRakshak integrates PAN and tax verification into your onboarding workflows.",
  },
  {
    slug: "bank-account-verification-process-and-use-cases",
    title: "Bank Account Verification: Process and Business Use Cases",
    category: "Fraud Prevention",
    displayCategory: "Fraud Prevention",
    serviceTab: "api",
    serviceTags: ["All APIs", "Banking & Finance"],
    excerpt:
      "Understand how penny-drop and hybrid bank account verification prevent payout failures and confirm beneficiary ownership.",
    intro:
      "Incorrect bank account numbers or mismatched beneficiary names lead to failed payouts, reconciliation delays, and fraud exposure. Bank account verification resolves this before funds are transferred.",
    author: "DigitalRakshak Editorial",
    publishedDate: "2026-11-12",
    updatedDate: "2026-12-04",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000&q=80",
    imageAlt: "Digital banking and beneficiary account verification",
    sections: [
      {
        id: "how-penny-drop-works",
        heading: "How Bank Account Verification Works",
        paragraphs: [
          "Using account number and IFSC details, verification APIs confirm account validity and return the registered account holder name for name-match checks.",
        ],
      },
      {
        id: "key-use-cases",
        heading: "Key Business Use Cases",
        paragraphs: [
          "Essential for payroll disbursements, vendor payouts, loan disbursals, insurance claim settlements, and marketplace seller settlements.",
        ],
      },
    ],
    internalLinks: [
      { label: "Bank Account Verification API", href: "/bank-account-verification" },
      { label: "Hybrid Bank Account Verification", href: "/hybrid-bank-account-verification" },
      { label: "IFSC Check API", href: "/ifsc-check" },
    ],
    closingCtaTitle: "Eliminate Payout Bounces with Instant Verification",
    closingCtaDescription:
      "Connect DigitalRakshak's bank account and IFSC verification APIs to your payout systems.",
  },
  {
    slug: "understanding-msme-udyam-verification",
    title: "Understanding MSME Udyam Verification for Business Validation",
    category: "Compliance",
    displayCategory: "Compliance",
    serviceTab: "api",
    serviceTags: ["All APIs", "Company Records", "Due Diligence"],
    excerpt:
      "Explore how MSME Udyam verification helps enterprises validate supplier classifications, compliance records, and business authenticity.",
    intro:
      "With millions of Indian enterprises registered under the Udyam framework, verifying MSME status has become a standard step in procurement, lending, and supply-chain compliance.",
    author: "DigitalRakshak Editorial",
    publishedDate: "2026-11-05",
    updatedDate: "2026-12-01",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000&q=80",
    imageAlt: "Business compliance specialist reviewing MSME Udyam records",
    sections: [
      {
        id: "what-udyam-verification-confirms",
        heading: "What Udyam Verification Confirms",
        paragraphs: [
          "Checking the Udyam Registration Number validates the enterprise's legal name, classification (Micro, Small, or Medium), NIC activity codes, and registration status.",
        ],
      },
      {
        id: "compliance-benefits",
        heading: "Supporting Procurement and Statutory Compliance",
        paragraphs: [
          "Accurate MSME classification supports timely payment compliance, priority sector lending assessments, and vendor due diligence.",
        ],
      },
    ],
    internalLinks: [
      { label: "MSME Udyam Verification API", href: "/msme-udyam-verification" },
      { label: "Shop & Establishment API", href: "/shop-establishment" },
    ],
    closingCtaTitle: "Verify MSME Suppliers Effortlessly",
    closingCtaDescription:
      "Automate Udyam registration checks in your procurement and vendor onboarding workflows.",
  },
];

export const SERVICE_TABS_DATA = [
  {
    id: "api" as const,
    label: "API Services",
    title: "Explore Our Verification APIs",
    description:
      "Browse articles and explainers about API-based identity, business, financial and document verification services.",
    chips: [
      "All APIs",
      "Identity Verification",
      "Mobile Verification",
      "KYC Verification",
      "Banking & Finance",
      "Company Records",
      "Tax Verification",
      "Due Diligence",
      "Document Verification",
      "Location",
    ],
  },
  {
    id: "bgv" as const,
    label: "Background Verification",
    title: "Explore Background Verification Topics",
    description:
      "Find practical information about candidate screening and the checks businesses may use during recruitment and workforce verification.",
    chips: [
      "All Topics",
      "Identity",
      "Financial",
      "Employment",
      "Education",
      "Address",
      "Business & Compliance",
      "Document Checks",
      "Risk & Due Diligence",
    ],
  },
  {
    id: "identity" as const,
    label: "Identity & Digital Verification",
    title: "Explore Identity & Digital Verification",
    description:
      "Learn about identity proofing, e-KYC, document extraction, biometric checks and digital verification workflows.",
    chips: [
      "All Topics",
      "Aadhaar e-KYC",
      "PAN",
      "DigiLocker",
      "Face Match & Liveness",
      "KYC OCR",
      "Email & Mobile",
      "Document Verification",
    ],
  },
];
