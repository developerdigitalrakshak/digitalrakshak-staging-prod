import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "ifsc-check",
  seo: {
    name: "IFSC Code Verification API",
    description:
      "Validate 11-character IFSC codes and retrieve bank branch, MICR and payment-mode details with DigitalRakshak’s IFSC Code Verification API.",
    keywords: [
      "IFSC Code Verification API",
      "IFSC check API",
      "IFSC code validation",
      "bank branch verification",
      "MICR code lookup",
      "bank IFSC API",
    ],
  },
  hero: {
    eyebrow: "Bank Branch & Payment Routing Verification",
    h1: "IFSC Code Verification API",
    subheading: "Bank Branch & Routing Details",
    paragraph:
      "Validate Indian bank IFSC codes and retrieve available bank branch details to support accurate payment routing, vendor onboarding and financial operations.",
    highlights: [
      "11-Character IFSC Validation",
      "Bank & Branch Lookup",
      "MICR Code Lookup",
      "NEFT / RTGS / IMPS / UPI Indicators",
    ],
    dashboardAlt: "IFSC Code Verification Dashboard",
  },
  whatCanYouDo: {
    heading: "What Can You Do with IFSC Verification?",
    subheading:
      "Check 11-character IFSC codes, identify bank branches, access MICR codes, check branch status and review supported transfer modes.",
    cards: [
      {
        title: "Validate IFSC Codes",
        desc: "Check the format and availability of an 11-character IFSC code.",
      },
      {
        title: "Identify Bank Branches",
        desc: "Retrieve the bank and branch associated with a code.",
      },
      {
        title: "Access MICR Information",
        desc: "Retrieve the available MICR code.",
      },
      {
        title: "Check Branch Status",
        desc: "View the available branch or clearing status.",
      },
      {
        title: "Review Transfer Modes",
        desc: "Retrieve supported NEFT, RTGS, IMPS and UPI indicators where available.",
      },
    ],
  },
  capabilities: {
    heading: "Key Features & Capabilities",
    subheading:
      "Retrieve bank name, branch address, MICR code, branch status and payment-network indicators from an 11-character IFSC code.",
    leftTitle: "IFSC, Bank & Branch Details",
    leftSubtitle: "Core code validation and registered branch address details.",
    leftItems: [
      "11-Character IFSC Validation: Check the submitted Indian Financial System Code",
      "Bank Name Lookup: Identify the bank associated with the code",
      "Branch Information: Retrieve branch name and location details",
      "Registered Address: Access the available branch address (city, district, state)",
    ],
    rightTitle: "MICR & Payment Network Indicators",
    rightSubtitle: "Clearing identifiers and supported transfer-mode status fields.",
    rightItems: [
      "MICR Code Lookup: Retrieve the associated nine-digit MICR code",
      "Payment Mode Indicators: Check available NEFT, IMPS, RTGS and UPI status fields",
      "Branch Status: Retrieve the supported branch or clearing status",
      "RBI Branch Identifier & Contact: Available where provided by the source",
    ],
  },
  connect: {
    heading: "Integration & Compatibility",
    blueBoxText:
      "An incorrect or outdated IFSC code can interrupt payment processing and create delays in vendor settlements, salary transfers and loan disbursements. DigitalRakshak's IFSC Code Verification API integrates into payout, onboarding and financial platforms.",
    integrateHeading: "Can Be Integrated With:",
    integrationOptions: [
      "Banking and fintech applications",
      "Payment and payout platforms",
      "Vendor management systems",
      "Payroll and HR platforms",
      "Loan origination and disbursement systems",
      "E-commerce and marketplace applications",
      "Accounting and enterprise finance software",
    ],
    workflowsHeading: "Common Use Cases",
    workflows: [
      {
        title: "Vendor Payments & Payroll Processing",
        desc: "Check supplier IFSC information before adding payment details and validate bank branch details submitted by employees.",
      },
      {
        title: "Loan Disbursement & Marketplace Payouts",
        desc: "Check IFSC information during borrower onboarding and validate seller bank branch details before payouts.",
      },
      {
        title: "Payment Apps & Financial Record Management",
        desc: "Support bank information checks during fund transfers and standardise bank branch data across business systems.",
      },
    ],
  },
  howItWorks: {
    heading: "How the IFSC Verification API Works",
    steps: [
      {
        id: 1,
        title: "Submit the IFSC Code",
        desc: "Provide the 11-character code through your application.",
      },
      {
        id: 2,
        title: "Send the API Request",
        desc: "Connect using the supported authentication method.",
      },
      {
        id: 3,
        title: "Validate the Code",
        desc: "The API checks the submitted code against its available bank branch data.",
      },
      {
        id: 4,
        title: "Retrieve Branch Information",
        desc: "Receive the bank, branch, MICR and supported payment-mode details.",
      },
      {
        id: 5,
        title: "Use the Response",
        desc: "Update your application or validate the information before processing a payment.",
      },
    ],
  },
  whyMatters: {
    heading: "Why IFSC Verification Matters",
    paragraphs: [
      "An incorrect or outdated IFSC code can interrupt payment processing and create delays in vendor settlements, salary transfers and loan disbursements.",
      "Businesses handling large volumes of bank details need to check branch information before using it in payment workflows.",
      "An IFSC verification API helps validate the submitted code and retrieve associated bank and branch information, making it easier to identify incorrect entries and maintain accurate payment records.",
    ],
    bullets: [
      "Identify invalid or mismatched 11-character IFSC codes before payment setup",
      "Retrieve bank branch, city, district, state and registered address fields",
      "Check NEFT, IMPS, RTGS and UPI availability indicators",
    ],
    bottomTag: "API Integration Requirements",
    bottomTitle: "Primary Input & Available Response Fields",
    bottomParagraphs: [
      "The primary input is an 11-character IFSC code.",
      "The response may include bank name, branch details, MICR code, RBI branch identifier, NEFT/IMPS/RTGS/UPI indicators and branch status.",
    ],
    comparisonTitle: "Available Output Fields:",
    comparisonItems: [
      "Bank name & 11-character IFSC code",
      "Branch name & registered branch address",
      "City, district and state",
      "Nine-digit MICR code & RBI branch identifier",
      "NEFT, IMPS, RTGS and UPI indicators",
      "Branch status and contact number, where available",
    ],
  },
  keyBenefits: {
    heading: "Benefits for Businesses",
    benefits: [
      {
        title: "Identify Incorrect IFSC Codes",
        desc: "Helps identify incorrectly entered IFSC codes before initiating transfers.",
      },
      {
        title: "Accurate Bank Branch Info",
        desc: "Supports more accurate bank branch information across onboarding and finance forms.",
      },
      {
        title: "Reduced Manual Lookup",
        desc: "Reduces manual branch lookup work for operations and accounting teams.",
      },
      {
        title: "Consistent Beneficiary Records",
        desc: "Helps maintain consistent beneficiary bank branch records.",
      },
      {
        title: "Payment & Payout Preparation",
        desc: "Supports payment and payout preparation across NEFT, RTGS, IMPS and UPI rails.",
      },
      {
        title: "Easy System Integration",
        desc: "Makes bank detail validation easier to integrate into existing systems.",
      },
    ],
  },
  faqs: {
    subtitle: "IFSC Code Verification API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is an IFSC Code Verification API?",
        a: "It is an API that checks an IFSC code and retrieves the associated bank branch information.",
      },
      {
        q: "Q2. How many characters are in an IFSC code?",
        a: "An Indian IFSC code contains 11 characters.",
      },
      {
        q: "Q3. Can the API retrieve the bank branch address?",
        a: "The staging page lists branch name, city, district, state and registered address among the available output fields.",
      },
      {
        q: "Q4. Does IFSC verification confirm that a bank account is active?",
        a: "No. IFSC verification checks bank branch and routing information. It is different from verifying an individual bank account.",
      },
      {
        q: "Q5. Can the API help prevent payment errors?",
        a: "It can help identify invalid or mismatched IFSC information before payment processing, but it cannot guarantee that every payment will succeed.",
      },
    ],
  },
  cta: {
    badge: "Bank Branch & MICR Lookup",
    heading: "Get Started With IFSC Code Verification API",
    description:
      "Validate Indian bank IFSC codes and retrieve available bank branch, MICR and payment-mode details for accurate payment routing.",
    apiOptions: [
      "IFSC Code Verification API",
      "MICR & Branch Lookup",
      "Payment Rail Availability Check",
      "Payroll & Vendor Payout Integration",
    ],
    endpointLabel: "POST /v1/bank/ifsc-verify",
    jsonComment: "Structured IFSC & Bank Branch Response",
    jsonFields: [
      { key: "ifsc", value: "HDFC0000001", type: "string" },
      { key: "bankName", value: "HDFC BANK LTD", type: "string" },
      { key: "branchName", value: "MAIN_BRANCH", type: "string" },
      { key: "micrCode", value: "400240002", type: "string" },
      { key: "neftRtgsImpsUpi", value: "AVAILABLE", type: "success" },
      { key: "branchStatus", value: "ACTIVE", type: "success" },
    ],
    terminalTitle: "DigitalRakshak IFSC Code Verification API",
    footerNote: "Primary input: 11-character IFSC code • Checks branch and routing details",
  },
};

export default function IFSCCheckPage() {
  return <ApiProductPage content={content} />;
}
