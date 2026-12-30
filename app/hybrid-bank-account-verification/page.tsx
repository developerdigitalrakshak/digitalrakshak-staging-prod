import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "hybrid-bank-account-verification",
  seo: {
    name: "Hybrid Bank Account Verification API",
    description:
      "Verify beneficiary bank accounts using supported Penny Drop, Penny-Less and UPI-based methods with DigitalRakshak’s Hybrid Bank Account Verification API.",
    keywords: [
      "Hybrid Bank Account Verification API",
      "hybrid bank verification",
      "penny drop API",
      "penny-less bank verification",
      "UPI bank verification",
      "multi-mode bank verification",
    ],
  },
  hero: {
    eyebrow: "Intelligent Bank Account Verification",
    h1: "Hybrid Bank Account Verification API",
    subheading: "Multi-Mode Account Validation",
    paragraph:
      "Bring multiple bank account verification methods into one integration. Use supported Penny Drop, Penny-Less and UPI-based verification options to simplify beneficiary checks and payout workflows.",
    highlights: [
      "Penny Drop Verification",
      "Penny-Less Verification",
      "UPI-Based Verification",
      "Multi-Mode Fallback",
    ],
    dashboardAlt: "Hybrid Bank Account Verification Dashboard",
  },
  whatCanYouDo: {
    heading: "What Can You Do with Hybrid Bank Account Verification?",
    subheading:
      "Use multiple supported verification methods, apply fallbacks, check beneficiary names and track verification outcomes.",
    cards: [
      {
        title: "Use Multiple Verification Methods",
        desc: "Support Penny Drop, Penny-Less and UPI-based verification options where enabled.",
      },
      {
        title: "Apply Verification Fallbacks",
        desc: "Use an alternative supported method when the primary method cannot complete the check.",
      },
      {
        title: "Check Beneficiary Names",
        desc: "Compare the returned account-holder name with the submitted name.",
      },
      {
        title: "Retrieve Account Information",
        desc: "Access available bank, branch and account details.",
      },
      {
        title: "Track Verification Outcomes",
        desc: "Identify the verification method used and its result.",
      },
    ],
  },
  capabilities: {
    heading: "Key Features & Capabilities",
    subheading:
      "Combine Penny Drop, Penny-Less and UPI-based verification with multi-mode fallback and beneficiary name matching.",
    leftTitle: "Verification Modes & Fallbacks",
    leftSubtitle: "Multi-mode bank verification and configured fallback handling.",
    leftItems: [
      "Penny Drop Verification: Support micro-deposit-based bank account checks",
      "Penny-Less Verification: Use supported verification options without a penny-drop transaction",
      "UPI-Based Verification: Support the UPI-linked verification method described by the service",
      "Multi-Mode Fallback: Switch between enabled verification methods based on configured rules",
    ],
    rightTitle: "Beneficiary & Account Details",
    rightSubtitle: "Name-match scoring, account attributes and mode tracking.",
    rightItems: [
      "Beneficiary Name Matching: Retrieve a name-match score where supported",
      "Account Details: Access available account number, IFSC, bank and branch information",
      "Verification Mode Tracking: Identify the method used for a particular verification request",
    ],
  },
  connect: {
    heading: "Integration & Compatibility",
    blueBoxText:
      "A single bank verification method may not work in every situation. A hybrid verification approach brings multiple supported methods into one workflow—helping businesses select or switch between options depending on availability and configured integration.",
    integrateHeading: "Supports Integration With:",
    integrationOptions: [
      "Fintech and digital lending platforms",
      "Banks and NBFCs",
      "Employee and vendor onboarding systems",
      "Marketplace and merchant platforms",
      "Payroll applications",
      "Payment and payout systems",
      "Enterprise finance applications",
    ],
    workflowsHeading: "Common Use Cases",
    workflows: [
      {
        title: "Digital Customer Onboarding & Loan Disbursement",
        desc: "Verify bank account details during registration and check beneficiary accounts before releasing loan funds.",
      },
      {
        title: "Vendor Verification & Employee Payroll",
        desc: "Validate supplier account details before payment setup and support bank verification during employee onboarding.",
      },
      {
        title: "Merchant Settlements & Marketplace Payments",
        desc: "Check beneficiary details before payout activation and add account checks to seller registration workflows.",
      },
    ],
  },
  howItWorks: {
    heading: "How the Hybrid Verification API Works",
    steps: [
      {
        id: 1,
        title: "Submit Beneficiary Details",
        desc: "Provide the required account and beneficiary information.",
      },
      {
        id: 2,
        title: "Choose or Configure Verification",
        desc: "Set the supported verification methods and fallback rules.",
      },
      {
        id: 3,
        title: "Run the Primary Check",
        desc: "The system attempts the configured verification method.",
      },
      {
        id: 4,
        title: "Apply a Fallback, If Available",
        desc: "If the primary method cannot complete, an enabled alternative may be used.",
      },
      {
        id: 5,
        title: "Receive the Result",
        desc: "Retrieve the beneficiary information, verification status and method used.",
      },
    ],
  },
  whyMatters: {
    heading: "Why Hybrid Bank Verification Matters",
    paragraphs: [
      "A single bank verification method may not work in every situation. Bank availability, transaction processing and verification requirements can vary, which can interrupt onboarding or delay payout preparation.",
      "A hybrid verification approach brings multiple supported methods into one workflow.",
      "It can help businesses select or switch between verification options, depending on availability and the configured integration.",
    ],
    bullets: [
      "Combine Penny Drop, Penny-Less and UPI-based verification in one integration",
      "Use fallback rules if the primary verification method cannot complete",
      "Track the exact verification method used and fallback status per request",
    ],
    bottomTag: "API Integration Requirements",
    bottomTitle: "Required Inputs & Response Fields",
    bottomParagraphs: [
      "Submit bank account number, IFSC code, beneficiary name, configured fallback preference and transaction reference.",
      "Confirm the currently available verification methods with the DigitalRakshak API team.",
    ],
    comparisonTitle: "Expected Response Fields:",
    comparisonItems: [
      "Beneficiary name, account number & IFSC code",
      "Account status, bank, branch & account type",
      "Verification method used & fallback status",
      "Name-match score, where available",
      "UPI VPA linkage, where supported",
      "NPCI or transaction reference, where applicable",
    ],
  },
  keyBenefits: {
    heading: "Benefits for Businesses",
    benefits: [
      {
        title: "Multiple Methods in One Integration",
        desc: "Combines multiple supported bank verification methods in a single integration.",
      },
      {
        title: "Manage Verification Interruptions",
        desc: "Helps manage verification interruptions through configured fallback rules.",
      },
      {
        title: "Beneficiary-Name Checks",
        desc: "Supports beneficiary-name checks and name-match scoring where supported.",
      },
      {
        title: "Fewer Separate Workflows",
        desc: "Reduces the need to integrate and maintain separate verification workflows.",
      },
      {
        title: "Streamlined Onboarding & Payouts",
        desc: "Helps streamline customer onboarding and payout preparation.",
      },
      {
        title: "Method Visibility",
        desc: "Provides visibility into the exact method used for each verification check.",
      },
    ],
  },
  faqs: {
    subtitle: "Hybrid Bank Account Verification API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is Hybrid Bank Account Verification?",
        a: "It combines multiple supported bank verification methods into a single integration.",
      },
      {
        q: "Q2. Which verification methods are supported?",
        a: "The staging page describes Penny Drop, Penny-Less and UPI-based verification. Confirm the currently available methods with the API team.",
      },
      {
        q: "Q3. What is the benefit of a fallback method?",
        a: "A fallback can allow a verification workflow to try another enabled method when the primary method is unavailable or unsuccessful.",
      },
      {
        q: "Q4. Does the API provide beneficiary-name matching?",
        a: "Yes, the staging page lists beneficiary name matching and a name-match score among its capabilities.",
      },
      {
        q: "Q5. How is this different from standard Bank Account Verification?",
        a: "Standard verification focuses on checking bank account and beneficiary details. Hybrid verification adds multiple verification methods and a fallback workflow.",
      },
    ],
  },
  cta: {
    badge: "Penny Drop & Penny-Less",
    heading: "Get Started With Hybrid Bank Account Verification API",
    description:
      "Verify beneficiary bank accounts using supported Penny Drop, Penny-Less and UPI-based methods in one integration.",
    apiOptions: [
      "Hybrid Bank Account Verification API",
      "Penny-Less + Penny Drop Fallback",
      "UPI-Based Account Check",
      "Beneficiary Name Match Scoring",
    ],
    endpointLabel: "POST /v1/bank/hybrid-verify",
    jsonComment: "Structured Hybrid Bank Verification Response",
    jsonFields: [
      { key: "accountStatus", value: "ACTIVE", type: "success" },
      { key: "beneficiaryName", value: "REGISTERED_ACCOUNT_HOLDER", type: "string" },
      { key: "verificationMethodUsed", value: "PENNY_LESS / PENNY_DROP", type: "string" },
      { key: "fallbackStatus", value: "NOT_REQUIRED", type: "string" },
      { key: "nameMatchScore", value: "98", type: "number" },
    ],
    terminalTitle: "DigitalRakshak Hybrid Bank Verification API",
    footerNote: "Confirm available verification methods with the DigitalRakshak API team",
  },
};

export default function HybridBankAccountVerificationPage() {
  return <ApiProductPage content={content} />;
}
