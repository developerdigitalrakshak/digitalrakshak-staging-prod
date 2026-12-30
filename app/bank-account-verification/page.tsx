import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "bank-account-verification",
  seo: {
    name: "Bank Account Verification API",
    description:
      "Verify bank account details and beneficiary information with DigitalRakshak’s Bank Account Verification API. Support onboarding and payout checks.",
    keywords: [
      "Bank Account Verification API",
      "bank account validation API",
      "beneficiary name verification",
      "bank account check",
      "bank verification API",
    ],
  },
  hero: {
    eyebrow: "Banking & Financial Verification",
    h1: "Bank Account Verification API",
    subheading: "Account & Beneficiary Validation",
    paragraph:
      "Verify bank account details, check beneficiary information and support reliable payout processing with DigitalRakshak’s Bank Account Verification API.",
    highlights: [
      "Validate Bank Accounts",
      "Beneficiary Name Verification",
      "Account Status Indicator",
      "Penny Drop Verification",
    ],
    dashboardAlt: "Bank Account Verification Dashboard",
  },
  whatCanYouDo: {
    heading: "What Can You Do with Bank Account Verification?",
    subheading:
      "Validate submitted account details, verify beneficiary names, check account status and validate payment details before initiating payouts.",
    cards: [
      {
        title: "Validate Bank Accounts",
        desc: "Check submitted account details through the supported verification method.",
      },
      {
        title: "Verify Beneficiary Names",
        desc: "Compare the returned account-holder name with the applicant or beneficiary information.",
      },
      {
        title: "Check Account Status",
        desc: "Retrieve an account status indicator where available.",
      },
      {
        title: "Support Penny Drop Verification",
        desc: "Use a small-value bank transfer as a verification method, where supported.",
      },
      {
        title: "Validate Payment Details",
        desc: "Use available IFSC, branch and payment-mode information during onboarding or payout preparation.",
      },
    ],
  },
  capabilities: {
    heading: "Key Features & Capabilities",
    subheading:
      "Check account numbers, beneficiary names, name-match assessments, bank/branch info and payment-mode indicators.",
    leftTitle: "Account & Beneficiary Checks",
    leftSubtitle: "Core account validation and beneficiary name-match features.",
    leftItems: [
      "Account Number Verification: Submit bank account details for verification",
      "Beneficiary Name Check: Retrieve the available account-holder name",
      "Name Match Assessment: Compare the beneficiary name with the submitted KYC name",
      "Account Status Information: Return supported account status indicators",
    ],
    rightTitle: "Method, Bank & Routing Details",
    rightSubtitle: "Micro-deposit method, branch details and transfer indicators.",
    rightItems: [
      "Penny Drop: Support micro-deposit-based verification, subject to the selected method",
      "Bank and Branch Details: Retrieve available IFSC, bank and branch information",
      "Payment Mode Information: Return supported transfer-mode indicators where available",
    ],
  },
  connect: {
    heading: "Integration & Compatibility",
    blueBoxText:
      "Businesses that process vendor payments, customer refunds, employee salaries or merchant settlements need a reliable way to check account information before initiating transactions. DigitalRakshak's Bank Account Verification API integrates directly into onboarding and payout workflows.",
    integrateHeading: "Supported Workflows:",
    integrationOptions: [
      "Banking and financial services",
      "Fintech and digital lending platforms",
      "NBFCs and loan applications",
      "Payroll and employee onboarding systems",
      "Vendor and supplier management platforms",
      "E-commerce and marketplace payouts",
      "Merchant onboarding and KYB workflows",
    ],
    workflowsHeading: "Common Use Cases",
    workflows: [
      {
        title: "Vendor Payouts & Merchant Onboarding",
        desc: "Check supplier and merchant beneficiary details before payment processing or activating payouts.",
      },
      {
        title: "Employee Payroll & Digital Lending",
        desc: "Validate employee bank information during onboarding and verify borrower bank details before loan disbursement.",
      },
      {
        title: "Marketplace Settlements & Refund Processing",
        desc: "Support account verification for sellers, service providers and eligible customer refunds.",
      },
    ],
  },
  howItWorks: {
    heading: "How the Bank Account Verification API Works",
    steps: [
      {
        id: 1,
        title: "Submit Account Details",
        desc: "Provide the bank account number and IFSC code, along with the required reference information.",
      },
      {
        id: 2,
        title: "Authenticate the Request",
        desc: "Connect using the API credentials and supported request format.",
      },
      {
        id: 3,
        title: "Run the Verification",
        desc: "The selected verification method checks the submitted account details.",
      },
      {
        id: 4,
        title: "Retrieve the Result",
        desc: "Receive the available beneficiary name, account status and verification information.",
      },
      {
        id: 5,
        title: "Use the Result",
        desc: "Apply the response to your onboarding, payout or review workflow.",
      },
    ],
  },
  whyMatters: {
    heading: "Why Bank Account Verification Matters",
    paragraphs: [
      "Incorrect bank account details can lead to failed payouts, delayed settlements and additional operational work.",
      "Businesses that process vendor payments, customer refunds, employee salaries or merchant settlements need a reliable way to check account information before initiating transactions.",
      "Bank account verification helps validate submitted account details and, where supported, compare the beneficiary name with the name provided during onboarding—adding an important check to payment and merchant verification workflows.",
    ],
    bullets: [
      "Validate submitted account details before initiating payouts",
      "Compare beneficiary name against onboarding KYC name where supported",
      "Reduce failed payouts and delayed settlements",
    ],
    bottomTag: "API Integration Requirements",
    bottomTitle: "Typical Integration Information",
    bottomParagraphs: [
      "Submit bank account number, IFSC code, beneficiary name and a unique transaction reference using your API credentials.",
      "Confirm the exact response fields and verification method options with the DigitalRakshak API team.",
    ],
    comparisonTitle: "Typical Integration Requirements:",
    comparisonItems: [
      "Bank account number",
      "IFSC code",
      "Applicant or beneficiary name",
      "Unique customer or transaction reference",
      "API authentication credentials",
      "Verification method, where applicable",
    ],
  },
  keyBenefits: {
    heading: "Benefits for Businesses",
    benefits: [
      {
        title: "Identify Incorrect Details Early",
        desc: "Helps identify incorrect bank details before initiating payouts or settlements.",
      },
      {
        title: "Beneficiary-Name Checks",
        desc: "Supports beneficiary-name checks during customer, vendor and merchant onboarding.",
      },
      {
        title: "Reduce Manual Verification Effort",
        desc: "Reduces manual effort in payment verification across finance and operations teams.",
      },
      {
        title: "Vendor & Merchant Onboarding",
        desc: "Adds a structured verification step to vendor and merchant onboarding workflows.",
      },
      {
        title: "Improve Payout Data Quality",
        desc: "Helps improve the quality of payout information stored in your systems.",
      },
      {
        title: "Consistent Verification Records",
        desc: "Supports consistent verification records for internal review and audit purposes.",
      },
    ],
  },
  faqs: {
    subtitle: "Bank Account Verification API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is a Bank Account Verification API?",
        a: "It is an API that helps businesses check submitted bank account details and retrieve available beneficiary information.",
      },
      {
        q: "Q2. Can the API verify the account holder's name?",
        a: "The staging page describes beneficiary-name retrieval and name matching. The exact response fields should be confirmed with the API team.",
      },
      {
        q: "Q3. What is penny drop verification?",
        a: "Penny drop is a verification method in which a small-value transaction is initiated to help validate bank account details.",
      },
      {
        q: "Q4. Can businesses use it before vendor payouts?",
        a: "Yes. It can be integrated into vendor onboarding and payout workflows to check account information before payment processing.",
      },
      {
        q: "Q5. Is Bank Account Verification the same as IFSC verification?",
        a: "No. Bank account verification focuses on account and beneficiary details. IFSC verification focuses on bank branch and routing-code information.",
      },
    ],
  },
  cta: {
    badge: "Account & Beneficiary Validation",
    heading: "Get Started With Bank Account Verification API",
    description:
      "Verify bank account details, check beneficiary information and support reliable payout processing with DigitalRakshak.",
    apiOptions: [
      "Bank Account Verification API (Penny Drop)",
      "Verify Amount (Penny Drop Confirmation)",
      "Beneficiary Name Match",
      "Vendor & Merchant Payout Checks",
    ],
    endpointLabel: "POST /v1/bank/account-verify",
    jsonComment: "Structured Bank Account Verification Response",
    jsonFields: [
      { key: "accountStatus", value: "ACTIVE", type: "success" },
      { key: "beneficiaryName", value: "REGISTERED_ACCOUNT_HOLDER", type: "string" },
      { key: "ifsc", value: "HDFC0000001", type: "string" },
      { key: "bankName", value: "BANK_NAME", type: "string" },
      { key: "nameMatchStatus", value: "MATCHED", type: "success" },
    ],
    terminalTitle: "DigitalRakshak Bank Account Verification API",
    footerNote: "Confirm exact response fields and verification methods with the API team",
  },
};

export default function BankAccountVerificationPage() {
  return <ApiProductPage content={content} />;
}
