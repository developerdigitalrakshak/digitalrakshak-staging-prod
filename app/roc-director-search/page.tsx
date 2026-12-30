import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "roc-director-search",
  seo: {
    name: "ROC Director Search API",
    description:
      "Search company directors by DIN, name or PAN with DigitalRakshak's ROC Director Search API. Access directorship records and available MCA compliance details.",
    keywords: [
      "ROC Director Search API",
      "MCA Director Search API",
      "DIN Verification API",
      "Director Identification Number Search",
      "Company Director Search",
      "Director Disqualification Check",
      "MCA Director Verification",
    ],
  },
  hero: {
    eyebrow: "Corporate & Director Verification API",
    h1: "ROC Director Search API",
    subheading: "Search Company Directors and Verify Corporate Associations Through an API.",
    paragraph:
      "It helps retrieve director details, DIN status, company associations and disqualification information using DIN, name or PAN.",
    highlights: [
      "ROC Director Search",
      "DIN Verification",
      "Director Name Search",
      "PAN-Based Search",
      "Directorship History",
      "Section 164 Check",
    ],
    dashboardAlt: "ROC Director Search Dashboard",
  },
  whatCanYouDo: {
    heading: "Access Director and Corporate Association Details Through One API",
    subheading:
      "Search directors using DIN, name or PAN, verify DIN status, discover associated companies and check disqualification records.",
    cards: [
      {
        title: "Search Directors Using Multiple Identifiers",
        desc: "Initiate director searches using a Director Identification Number (DIN), director name or PAN through the supported API inputs.",
      },
      {
        title: "Verify DIN Status",
        desc: "Check the available Director Identification Number status, including approved, deactivated or disqualified classifications.",
      },
      {
        title: "Discover Associated Companies",
        desc: "Identify companies and LLPs associated with a director through available directorship records.",
      },
      {
        title: "Review Appointment and Resignation Details",
        desc: "Access available appointment dates, resignation information and designation history to understand a director's corporate associations.",
      },
      {
        title: "Check Director Disqualification Records",
        desc: "Review available disqualification information under Section 164 of the Companies Act, 2013.",
      },
      {
        title: "Support Corporate Due Diligence",
        desc: "Use director-related information as part of corporate assessments, credit evaluation, vendor onboarding and investment verification.",
      },
    ],
  },
  capabilities: {
    heading: "Access Director Information and Corporate Directorship Records",
    subheading:
      "DigitalRakshak's ROC Director Search API supports director identification, company relationship checks and corporate compliance assessments.",
    leftTitle: "Director Identification & DIN Details",
    leftSubtitle: "Statutory registration, DIN status and director disqualification info.",
    leftItems: [
      "Director Legal Name: Registered name associated with the director record",
      "Director Identification Number (DIN): Eight-digit DIN associated with the director",
      "DIN Status: Approved, Deactivated or Disqualified",
      "PAN Linkage & Total Directorships: Masked PAN (where available) and count of directorship records",
      "ROC Regional Office: Relevant Registrar of Companies jurisdiction information",
      "Section 164 Disqualification Info: Disqualification status, associated defaulting entity and related company associations",
    ],
    rightTitle: "Associated Directorships & Company Details",
    rightSubtitle: "Company/LLP associations, designations and tenure dates.",
    rightItems: [
      "Company CIN / LLPIN: Corporate or LLP Identification Number associated with a company or LLP",
      "Company Legal Name: Registered company or LLP name",
      "Director Designation: Managing Director, Whole-Time Director or Independent Director",
      "Appointment Date: Available date of appointment to the directorship",
      "Resignation Date: Available resignation or tenure end date",
      "Company Status: Active, Strike Off or Under Liquidation",
    ],
    requestInfo: [
      { label: "HTTP Method", value: "POST" },
      { label: "API Endpoint", value: "/v1/mca/director-search" },
      { label: "Supported Search Inputs", value: "DIN / Director Name / PAN" },
      { label: "Response Format", value: "Structured JSON" },
      { label: "Data Source", value: "MCA / ROC records, as described on the staging page" },
    ],
    note: "Note: The availability and interpretation of individual fields depend on the underlying MCA records and actual API response. Confirm exact request-body parameter names, authentication headers and PAN handling requirements with the API team.",
  },
  connect: {
    heading: "Bring Director Verification Into Your Corporate and Compliance Workflows",
    blueBoxText:
      "Whether your organisation evaluates corporate borrowers, reviews investment opportunities or onboards business vendors, director information is an important part of the assessment process. DigitalRakshak's ROC Director Search API integrates with relevant business applications through an API-based connection.",
    integrateHeading: "Integration Options:",
    integrationOptions: [
      "Corporate Loan Origination and Credit Appraisal Systems",
      "Mergers & Acquisitions (M&A) Due Diligence Platforms",
      "Private Equity and Investment Management Applications",
      "Legal and Corporate Compliance Systems",
      "Vendor and Supplier Onboarding Platforms",
      "Fintech and Corporate Banking Applications",
      "Executive Background Verification Platforms",
    ],
    workflowsHeading: "Where Can Businesses Use ROC Director Search API?",
    workflows: [
      {
        title: "Banking, NBFCs & Vendor Verification",
        desc: "Review director info when assessing corporate borrowers, loan guarantors and high-value supplier relationships.",
      },
      {
        title: "Mergers & Acquisitions & Private Equity",
        desc: "Examine director associations, promoter records and key management personnel during investment and M&A due diligence.",
      },
      {
        title: "Legal, Compliance & Executive BGV",
        desc: "Access DIN status, directorship history and disqualification info for corporate governance and executive screening.",
      },
    ],
  },
  howItWorks: {
    heading: "How DigitalRakshak's ROC Director Search API Works",
    steps: [
      {
        id: 1,
        title: "Step 1. Submit Director Information",
        desc: "Provide the director's DIN, full name or PAN through the supported API request parameters.",
      },
      {
        id: 2,
        title: "Step 2. Authenticate Your API Request",
        desc: "Include the required API credentials and authentication headers specified in the integration documentation.",
      },
      {
        id: 3,
        title: "Step 3. Initiate the Director Search",
        desc: "Send a POST request to the ROC Director Search API endpoint (/v1/mca/director-search) to initiate the search process.",
      },
      {
        id: 4,
        title: "Step 4. Retrieve Director and Company Information",
        desc: "Receive the structured API response containing available director identification details, associated directorships and compliance information.",
      },
      {
        id: 5,
        title: "Step 5. Review Corporate Associations",
        desc: "Use the returned information to examine company relationships, appointment details and available director disqualification records.",
      },
      {
        id: 6,
        title: "Step 6. Integrate the Results Into Your Workflow",
        desc: "Incorporate the available information into your corporate due diligence, credit assessment, vendor verification or compliance processes.",
      },
    ],
  },
  whyMatters: {
    heading: "Know Who Is Behind a Company Before Making Business Decisions",
    paragraphs: [
      "Directors play an important role in a company's management, governance and legal responsibilities. Before entering into a business relationship, approving corporate credit or evaluating an investment, organisations may need to understand the people associated with a company.",
      "Checking company registration details alone may not provide a complete picture of an individual's corporate associations. Businesses may also need to review a director's DIN status, other company directorships, appointment history and applicable disqualification records.",
      "DigitalRakshak's ROC Director Search API helps businesses access available director-related information through a structured API search process.",
    ],
    bullets: [
      "Verify DIN status, company associations and directorship history",
      "Check Section 164 disqualification records where available",
      "Integrate director due diligence into existing corporate workflows",
    ],
    bottomTag: "Get Started With DigitalRakshak ROC Director Search API",
    bottomTitle: "API Integration Requirements & Process",
    bottomParagraphs: [
      "Integrate director search functionality into your existing applications through DigitalRakshak's API infrastructure.",
      "Your technology team can submit supported director search inputs (DIN, Director Name or PAN) and process the returned JSON information.",
    ],
    comparisonTitle: "Integration Process:",
    comparisonItems: [
      "1. Contact DigitalRakshak to discuss director verification requirements",
      "2. Obtain API documentation and required access credentials",
      "3. Configure authentication headers and search parameters",
      "4. Submit the director search request to /v1/mca/director-search",
      "5. Retrieve and process available director and company info",
      "6. Incorporate results into existing corporate verification workflows",
    ],
  },
  keyBenefits: {
    heading: "Simplify Corporate Director Verification Through API Integration",
    benefits: [
      {
        title: "Multiple Search Options",
        desc: "Search using DIN, director name or PAN through supported search inputs.",
      },
      {
        title: "Better Visibility Into Associations",
        desc: "Review available directorship records to understand the companies and LLPs associated with a director.",
      },
      {
        title: "Support Director Compliance Checks",
        desc: "Access available DIN status and Section 164 disqualification information as part of corporate assessments.",
      },
      {
        title: "Review Directorship History",
        desc: "Examine available appointment dates, resignation records and director designations across associated entities.",
      },
      {
        title: "Structured Information Retrieval",
        desc: "Receive director and company information in a structured format that can be processed by your existing applications.",
      },
      {
        title: "Integration With Business Systems",
        desc: "Connect director search functionality with banking, legal, compliance, investment and vendor management platforms.",
      },
    ],
  },
  faqs: {
    subtitle: "ROC Director Search API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is an ROC Director Search API?",
        a: "It helps businesses search and verify director details, DIN information and company associations through API integration.",
      },
      {
        q: "Q2. What is a Director Identification Number (DIN)?",
        a: "DIN is a unique identification number allotted to individuals appointed or intending to become company directors in India.",
      },
      {
        q: "Q3. What information does the API return?",
        a: "Available details include director name, DIN status, disqualification information and associated company details.",
      },
      {
        q: "Q4. Can I search for directors using DIN or PAN?",
        a: "Yes. The API supports searches using DIN, director name or PAN, subject to supported input requirements.",
      },
      {
        q: "Q5. How can I integrate the ROC Director Search API?",
        a: "Contact DigitalRakshak to get API documentation, access details and integration support.",
      },
    ],
  },
  cta: {
    badge: "Integration Requirements",
    heading: "Get Started With DigitalRakshak ROC Director Search API",
    description:
      "Integrate director search functionality into your existing applications through DigitalRakshak's API infrastructure.",
    apiOptions: [
      "ROC Director Search API",
      "DIN & Section 164 Verification",
      "Corporate Borrower Due Diligence",
      "M&A / Vendor Director Screening",
    ],
    endpointLabel: "POST /v1/mca/director-search",
    jsonComment: "Structured MCA / ROC Director Search Response",
    jsonFields: [
      { key: "directorName", value: "DIRECTOR_LEGAL_NAME", type: "string" },
      { key: "din", value: "00XXXXXX", type: "string" },
      { key: "dinStatus", value: "APPROVED", type: "success" },
      { key: "totalDirectorships", value: "3", type: "number" },
      { key: "companyStatus", value: "ACTIVE", type: "success" },
      { key: "section164Disqualified", value: "CHECKED", type: "string" },
    ],
    terminalTitle: "DigitalRakshak ROC Director Search API",
    footerNote: "POST /v1/mca/director-search • Structured JSON response",
  },
};

export default function ROCDirectorSearchPage() {
  return <ApiProductPage content={content} />;
}
