import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "experian-credit-bureau",
  seo: {
    name: "Experian Credit Bureau API",
    description:
      "Integrate Experian credit information into your lending workflow. Retrieve available credit scores, repayment history and loan account details with DigitalRakshak.",
    keywords: [
      "Experian Credit Bureau API",
      "Experian credit score API",
      "credit report API",
      "credit bureau integration",
      "credit history check",
      "DPD history check",
      "commercial credit risk",
    ],
  },
  hero: {
    eyebrow: "Credit Information & Risk Assessment",
    h1: "Experian Credit Bureau API",
    subheading: "Credit Score & Report Verification",
    paragraph:
      "Access available credit score and credit history information through an API integration to support lending decisions, borrower assessment and financial risk reviews.",
    highlights: [
      "Consumer Credit Score",
      "Commercial Risk Information",
      "Trade Line & DPD History",
      "Consent-Based Bureau Access",
    ],
    dashboardAlt: "Experian Credit Bureau API Dashboard",
  },
  whatCanYouDo: {
    heading: "What Can You Do with Experian Credit Bureau API?",
    subheading:
      "Retrieve credit scores, review credit accounts, check DPD repayment history, examine balances and support commercial risk reviews.",
    cards: [
      {
        title: "Retrieve Credit Scores",
        desc: "Access the available Experian credit score or commercial risk information.",
      },
      {
        title: "Review Credit Accounts",
        desc: "View reported loan and credit account information.",
      },
      {
        title: "Check Repayment History",
        desc: "Assess available Days Past Due (DPD) records.",
      },
      {
        title: "Review Outstanding Balances",
        desc: "Examine reported outstanding credit balances and limits.",
      },
      {
        title: "Assess Credit Utilisation",
        desc: "Use available credit utilisation information during borrower assessment.",
      },
      {
        title: "Support Commercial Risk Reviews",
        desc: "Access commercial credit risk information where enabled.",
      },
    ],
  },
  capabilities: {
    heading: "Key Features & Capabilities",
    subheading:
      "Retrieve consumer and commercial credit scores, trade lines, DPD delays, utilisation ratios and inquiry audit timestamps.",
    leftTitle: "Scores & Risk Indicators",
    leftSubtitle: "Consumer score, commercial risk and credit utilisation.",
    leftItems: [
      "Consumer Credit Score: Retrieve the available Experian consumer credit score",
      "Commercial Risk Information: Access commercial risk rank information where supported",
      "Credit Utilisation: Review available credit utilisation information",
    ],
    rightTitle: "Trade Lines, DPD & Audit Details",
    rightSubtitle: "Account history, repayment delays and inquiry reference details.",
    rightItems: [
      "Trade Line Details: Review reported loan and credit card accounts",
      "DPD History: Check reported repayment delays, including 30, 60 and 90+ day categories where present",
      "Borrower Identifiers: Access the supported borrower and inquiry reference details",
      "Report Timestamp: Retain the available report generation or inquiry timestamp",
    ],
  },
  connect: {
    heading: "Integration & Compatibility",
    blueBoxText:
      "An Experian Credit Bureau API integration helps businesses retrieve available credit information and incorporate it into underwriting and borrower assessment processes, subject to required consent and bureau access permissions.",
    integrateHeading: "Considered for Integration With:",
    integrationOptions: [
      "Banks and NBFCs",
      "Digital lending platforms",
      "Fintech and credit platforms",
      "Buy Now, Pay Later (BNPL) providers",
      "Loan origination systems",
      "Commercial credit assessment platforms",
      "Enterprise risk and underwriting systems",
    ],
    workflowsHeading: "Common Use Cases",
    workflows: [
      {
        title: "Personal Loan & Consumer Lending",
        desc: "Review available credit information during borrower evaluation and support creditworthiness assessment for retail lending.",
      },
      {
        title: "BNPL Risk Checks & Business Lending",
        desc: "Add credit information to eligible BNPL workflows and review commercial credit risk information where available.",
      },
      {
        title: "Loan Portfolio Review & Credit Policy",
        desc: "Support internal credit-risk monitoring processes and use bureau information as one input in lending decisions.",
      },
    ],
  },
  howItWorks: {
    heading: "How the Experian Credit Bureau API Works",
    steps: [
      {
        id: 1,
        title: "Collect Applicant Details",
        desc: "Gather the required borrower identifiers and consent.",
      },
      {
        id: 2,
        title: "Submit the Request",
        desc: "Send the supported information through the API.",
      },
      {
        id: 3,
        title: "Process the Bureau Inquiry",
        desc: "The request is processed through the configured bureau access workflow.",
      },
      {
        id: 4,
        title: "Retrieve Credit Information",
        desc: "Receive the available score, trade line and repayment information.",
      },
      {
        id: 5,
        title: "Use the Report",
        desc: "Integrate the returned information into your underwriting or risk assessment process.",
      },
    ],
  },
  whyMatters: {
    heading: "Why Credit Bureau Verification Matters",
    paragraphs: [
      "Before approving a loan or extending credit, lenders need to understand an applicant’s existing credit obligations and repayment history.",
      "Reviewing this information helps financial institutions assess repayment behaviour, outstanding liabilities and potential credit risk.",
      "An Experian Credit Bureau API integration can help businesses retrieve available credit information and incorporate it into their underwriting and borrower assessment processes, subject to the required consent and bureau access permissions.",
    ],
    bullets: [
      "Assess existing credit obligations and repayment behaviour",
      "Review Days Past Due (DPD) delays and outstanding balances",
      "Follow applicable consent and permissible-purpose requirements",
    ],
    bottomTag: "API Integration Requirements",
    bottomTitle: "What Integration May Require",
    bottomParagraphs: [
      "The exact request fields depend on the bureau product and access arrangement.",
      "Credit bureau inquiries must follow applicable consent and permissible-purpose requirements.",
    ],
    comparisonTitle: "Integration Requirements:",
    comparisonItems: [
      "Applicant identity information, such as PAN",
      "Required applicant consent",
      "Supported mobile or demographic details",
      "Business identifiers for commercial inquiries, where applicable",
      "API credentials and inquiry reference",
      "Appropriate bureau access permissions",
    ],
  },
  keyBenefits: {
    heading: "Benefits for Businesses",
    benefits: [
      {
        title: "Informed Borrower Assessments",
        desc: "Supports more informed borrower assessments across retail and commercial lending.",
      },
      {
        title: "Review Credit Obligations",
        desc: "Helps review existing loan and credit card obligations before credit approval.",
      },
      {
        title: "Visibility Into Repayment Patterns",
        desc: "Provides visibility into reported repayment patterns and DPD records.",
      },
      {
        title: "Reduced Manual Retrieval Steps",
        desc: "Reduces manual steps in credit information retrieval for underwriting teams.",
      },
      {
        title: "Consistent Underwriting Workflows",
        desc: "Supports consistent underwriting workflows across loan origination systems.",
      },
      {
        title: "Lending System Integration",
        desc: "Helps bring credit information directly into existing lending systems.",
      },
    ],
  },
  faqs: {
    subtitle: "Experian Credit Bureau API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is an Experian Credit Bureau API?",
        a: "It is an API integration that allows eligible businesses to request available credit bureau information for authorised credit assessment workflows.",
      },
      {
        q: "Q2. What information can be retrieved?",
        a: "The staging page lists credit score, loan accounts, outstanding balances, repayment history, DPD records and credit utilisation.",
      },
      {
        q: "Q3. Does the API support commercial credit checks?",
        a: "The staging page describes commercial credit risk information. Confirm the supported commercial report types and identifiers with the API team.",
      },
      {
        q: "Q4. Is customer consent required?",
        a: "Credit bureau inquiries must follow applicable consent and permissible-purpose requirements.",
      },
      {
        q: "Q5. Can lenders use this API in loan underwriting?",
        a: "Yes. It can be integrated into lending and underwriting systems as one source of credit information. The final lending decision should consider other relevant factors as well.",
      },
    ],
  },
  cta: {
    badge: "Credit Score & Report Access",
    heading: "Get Started With Experian Credit Bureau API",
    description:
      "Access available credit score and credit history information through an API integration to support lending decisions and financial risk reviews.",
    apiOptions: [
      "Experian Consumer Credit Report API",
      "Commercial Credit Risk API",
      "DPD & Trade Line Assessment",
      "Loan Origination Integration",
    ],
    endpointLabel: "POST /v1/credit/experian-report",
    jsonComment: "Structured Experian Credit Bureau Response",
    jsonFields: [
      { key: "creditScore", value: "765", type: "number" },
      { key: "activeAccounts", value: "4", type: "number" },
      { key: "dpdStatus", value: "000_CURRENT", type: "success" },
      { key: "creditUtilisation", value: "24%", type: "string" },
      { key: "consentVerified", value: "TRUE", type: "success" },
    ],
    terminalTitle: "DigitalRakshak Experian Credit Bureau API",
    footerNote: "Subject to applicant consent and bureau access permissions",
  },
};

export default function ExperianCreditBureauPage() {
  return <ApiProductPage content={content} />;
}
