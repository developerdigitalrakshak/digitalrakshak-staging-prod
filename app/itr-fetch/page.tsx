import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "itr-fetch",
  seo: {
    name: "ITR Fetch API",
    description:
      "Retrieve ITR income details, tax deductions, Form 26AS and AIS information through DigitalRakshak's ITR Fetch API.",
    keywords: [
      "ITR Fetch API",
      "Income Tax Return Fetch API",
      "ITR Data Retrieval API",
      "ITR Financial Data API",
      "AIS Data API",
      "Income Tax Data Extraction API",
    ],
  },
  hero: {
    eyebrow: "Financial Data Retrieval API",
    h1: "ITR Fetch API",
    subheading:
      "Retrieve Income Tax Return details, including income, deductions and tax information through a single API.",
    paragraph:
      "Designed for banks, NBFCs and financial institutions to simplify income assessment, credit underwriting and financial verification.",
    highlights: [
      "ITR Data Fetch",
      "Income Tax Return Retrieval",
      "Financial Data Extraction",
      "Form 26AS & AIS",
      "Income Assessment",
      "API Integration",
    ],
    dashboardAlt: "ITR Fetch API Financial Dashboard",
  },
  whatCanYouDo: {
    heading: "Retrieve Income Tax Return Information Through One API",
    subheading:
      "Access income breakdowns, tax computations, Form 26AS, AIS, Chapter VI-A deductions and multi-year filing records.",
    cards: [
      {
        title: "Retrieve Income Details",
        desc: "Access available income information across salary, business or profession, house property and capital gains.",
      },
      {
        title: "Fetch Tax Computation Details",
        desc: "Retrieve gross total income, net taxable income and available tax computation information.",
      },
      {
        title: "Access Form 26AS and AIS Information",
        desc: "Retrieve available tax credit information, including TDS, TCS and advance tax details.",
      },
      {
        title: "Review Chapter VI-A Deductions",
        desc: "Access available deductions reported under sections such as 80C, 80D and 80G.",
      },
      {
        title: "Retrieve ITR Filing Information",
        desc: "Access taxpayer details, ITR form type, assessment year, acknowledgment number and filing status.",
      },
      {
        title: "Support Multi-Year Financial Assessment",
        desc: "Use available assessment year information to support financial reviews across different tax periods.",
      },
    ],
  },
  capabilities: {
    heading: "Retrieve Detailed Tax Return and Financial Information",
    subheading:
      "DigitalRakshak's ITR Fetch API retrieves available Income Tax Return information to support financial assessment, income analysis and tax-related verification workflows.",
    leftTitle: "Taxpayer, Filing & Form 26AS / AIS",
    leftSubtitle: "Taxpayer identification, filing details and tax credit summaries.",
    leftItems: [
      "Taxpayer Name & PAN Number: Registered name and 10-character PAN",
      "Assessment Year & ITR Form Type: Relevant AY and form (ITR-1, ITR-2, ITR-3, ITR-4)",
      "Acknowledgment Number & Filing Status: ITR-V acknowledgment ID, filing section and e-verification status",
      "Form 26AS & AIS: TDS credit info, TCS info, advance tax details, high-value transaction summaries",
    ],
    rightTitle: "Income & Tax Computation Details",
    rightSubtitle: "Available financial breakdown reported in the tax return.",
    rightItems: [
      "Gross Total Income: Total gross income reported in the return",
      "Income Head Breakdown: Salary, business, house property and capital gains details",
      "Chapter VI-A Deductions: Eligible deductions under applicable sections",
      "Net Taxable Income: Taxable income after applicable deductions",
      "Tax Paid & TDS Credits: Self-assessment tax, advance tax, TDS and TCS information",
      "Refund / Demand Status: Available refund processing or tax demand information",
    ],
    requestInfo: [
      { label: "API Protocol", value: "REST (API / Webhook capabilities)" },
      { label: "Primary & Additional Input", value: "PAN Number + User Consent" },
      { label: "Optional Parameter", value: "Assessment Year" },
      { label: "Response Format", value: "JSON / XML, as documented" },
    ],
  },
  connect: {
    heading: "Bring Tax Return Data Retrieval Into Your Financial Applications",
    blueBoxText:
      "Integrate Income Tax Return data retrieval into your existing business applications through DigitalRakshak's API infrastructure. Whether you assess borrower income, review investment eligibility or conduct financial due diligence, structured ITR information supports your assessment processes.",
    integrateHeading: "Integration Options:",
    integrationOptions: [
      "Banking and Digital Lending Platforms",
      "NBFC Loan Origination Systems",
      "Wealth Management and Investment Platforms",
      "Financial Assessment Applications",
      "HR and Executive Background Verification Systems",
      "Real Estate and Property Finance Platforms",
      "Corporate Risk and Compliance Applications",
    ],
    workflowsHeading: "Where Can Businesses Use ITR Fetch API?",
    workflows: [
      {
        title: "Banking, NBFCs & Wealth Management",
        desc: "Retrieve income and tax information for borrower assessment, loan underwriting and investor financial planning.",
      },
      {
        title: "HR Executive BGV & Real Estate Finance",
        desc: "Review available income information for senior-level compensation verification and high-value property buyer capacity.",
      },
      {
        title: "Corporate Risk, Compliance & Vendor Assessment",
        desc: "Incorporate tax-related information into financial due diligence, supplier evaluation and internal assessments.",
      },
    ],
  },
  howItWorks: {
    heading: "How DigitalRakshak's ITR Fetch API Works",
    steps: [
      {
        id: 1,
        title: "Step 1. Submit PAN and Consent",
        desc: "Provide the taxpayer's PAN and the required consent information through the supported API request.",
      },
      {
        id: 2,
        title: "Step 2. Specify the Assessment Year",
        desc: "Submit the relevant assessment year where required to retrieve the applicable return information.",
      },
      {
        id: 3,
        title: "Step 3. Initiate the Data Retrieval Request",
        desc: "Send the authenticated API request to initiate the ITR data retrieval process.",
      },
      {
        id: 4,
        title: "Step 4. Retrieve Financial Information",
        desc: "Receive the available taxpayer details, income breakdown, deductions, tax information and filing records in the API response.",
      },
      {
        id: 5,
        title: "Step 5. Integrate the Retrieved Data",
        desc: "Use the returned information in your credit underwriting, financial assessment and compliance workflows.",
      },
    ],
  },
  whyMatters: {
    heading: "Access Financial Information Without Relying Entirely on Manual Document Reviews",
    paragraphs: [
      "Income Tax Returns contain useful financial information that businesses may need when assessing loan applications, reviewing financial capacity or carrying out due diligence.",
      "Traditionally, applicants submit ITR documents in PDF format, which then need to be reviewed and checked by the relevant team. Extracting income figures, deductions and tax information manually can add several steps to the process.",
      "DigitalRakshak's ITR Fetch API provides an API-based approach to retrieving available tax return information and incorporating structured financial data into existing assessment systems.",
    ],
    bullets: [
      "Work with structured financial information instead of manual PDF extraction",
      "Retrieve income heads, Chapter VI-A deductions and tax credit details",
      "Support multi-year assessments across assessment years",
    ],
    bottomTag: "Get Started With DigitalRakshak ITR Fetch API",
    bottomTitle: "API Integration Requirements & Process",
    bottomParagraphs: [
      "Integrate tax return data retrieval into your business applications through DigitalRakshak's API infrastructure.",
      "The staging documentation describes PAN-based requests, consent information and optional assessment year filters.",
    ],
    comparisonTitle: "Integration Process:",
    comparisonItems: [
      "1. Contact DigitalRakshak to discuss ITR data retrieval requirements",
      "2. Obtain API documentation and access credentials",
      "3. Configure authentication and user consent parameters",
      "4. Submit the PAN and applicable assessment year",
      "5. Retrieve available tax return, Form 26AS & AIS information",
      "6. Process returned JSON / XML data within your financial application",
    ],
  },
  keyBenefits: {
    heading: "Simplify Financial Data Retrieval Through API Integration",
    benefits: [
      {
        title: "Detailed Income Information",
        desc: "Access available income details across different income heads for financial assessment.",
      },
      {
        title: "Structured Tax Return Data",
        desc: "Work with organised financial information instead of extracting every figure manually from documents.",
      },
      {
        title: "Access to Tax Credit Information",
        desc: "Review available TDS, TCS and advance tax details as part of financial assessment.",
      },
      {
        title: "Multi-Year Assessment Support",
        desc: "Use available assessment year records for broader income reviews.",
      },
      {
        title: "Reduced Manual Data Handling",
        desc: "Incorporate API-based retrieval into existing systems to reduce repetitive document handling and data entry.",
      },
      {
        title: "Integration With Financial Platforms",
        desc: "Connect ITR data retrieval with lending, wealth management, underwriting and compliance applications.",
      },
    ],
  },
  faqs: {
    subtitle: "ITR Fetch API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is an ITR Fetch API?",
        a: "It helps businesses retrieve available Income Tax Return details, including income, deductions and tax information through API integration.",
      },
      {
        q: "Q2. How is ITR Fetch different from ITR Verification?",
        a: "ITR Fetch retrieves detailed financial information, while ITR Verification focuses on validating filing and acknowledgment details.",
      },
      {
        q: "Q3. What details does the API return?",
        a: "Available details include taxpayer name, PAN, income breakdown, deductions, taxable income, tax paid, TDS credits and refund status.",
      },
      {
        q: "Q4. Can the API retrieve Form 26AS and AIS information?",
        a: "Yes. It supports retrieval of available Form 26AS and AIS summary information, subject to API capabilities.",
      },
      {
        q: "Q5. How can I integrate the ITR Fetch API?",
        a: "Contact DigitalRakshak to get API documentation, access details and integration support.",
      },
    ],
  },
  cta: {
    badge: "Integration Requirements",
    heading: "Get Started With DigitalRakshak ITR Fetch API",
    description:
      "Integrate tax return data retrieval into your business applications through DigitalRakshak's API infrastructure.",
    apiOptions: [
      "ITR Fetch API",
      "Form 26AS & AIS Retrieval",
      "Multi-Year Income Underwriting",
      "Loan Origination Integration",
    ],
    endpointLabel: "REST /v1/tax/itr-fetch",
    jsonComment: "Structured ITR Fetch Financial Data Response",
    jsonFields: [
      { key: "panNumber", value: "ABCDE1234F", type: "string" },
      { key: "assessmentYear", value: "2025-26", type: "string" },
      { key: "itrFormType", value: "ITR-3", type: "string" },
      { key: "grossTotalIncome", value: "1850000", type: "number" },
      { key: "netTaxableIncome", value: "1620000", type: "number" },
      { key: "filingStatus", value: "E_VERIFIED", type: "success" },
    ],
    terminalTitle: "DigitalRakshak ITR Fetch API",
    footerNote: "REST API / Webhook capabilities • JSON / XML response format",
  },
};

export default function ITRFetchPage() {
  return <ApiProductPage content={content} />;
}
