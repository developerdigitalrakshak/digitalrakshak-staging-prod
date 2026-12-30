import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "shop-establishment",
  seo: {
    name: "Shop & Establishment Verification API",
    description:
      "Verify shop and commercial establishment registration details with DigitalRakshak's API. Check business names, registration status and available owner information.",
    keywords: [
      "Shop & Establishment Verification API",
      "Shop and Establishment License Verification API",
      "Gumasta License Verification API",
      "Commercial Establishment Verification API",
      "Business Registration Check API",
      "Employment Verification API India",
      "State Labor Department Registry API",
    ],
  },
  hero: {
    eyebrow: "Commercial Business Verification",
    h1: "Shop & Establishment Verification API",
    subheading: "Verify Business Registration Details Through a Single API",
    paragraph:
      "Verify business registration, establishment details, licence status and ownership records with DigitalRakshak's Shop & Establishment Verification API. Simplify employer checks, vendor verification and merchant onboarding through seamless API integration.",
    highlights: [
      "API-Based Verification",
      "Business Registration Checks",
      "Structured Verification Results",
      "Business Onboarding Support",
    ],
    dashboardAlt: "Shop & Establishment Verification Dashboard",
  },
  whatCanYouDo: {
    heading: "Check Business Registration Details Before Making a Decision",
    subheading:
      "Verify business registration, licence status, ownership details and local commercial establishments through one API.",
    cards: [
      {
        title: "Verify Business Registration",
        desc: "Check the establishment's registered name, license number and available registration status against supported records to identify differences.",
      },
      {
        title: "Review Registration and Validity Dates",
        desc: "Examine registration dates, commencement details and available validity information, including when a previous employer is no longer operating.",
      },
      {
        title: "Check Ownership and Business Category",
        desc: "Review available proprietor or owner information and the registered nature of the business to identify differences in submitted employer details.",
      },
      {
        title: "Verify Local Vendors and Merchants",
        desc: "Check available registration information for retail stores, distributors, local suppliers and other commercial establishments before onboarding.",
      },
      {
        title: "Support Employment Background Verification",
        desc: "Use business registration information as an additional reference when checking a candidate's previous employer alongside employment verification.",
      },
    ],
  },
  capabilities: {
    heading: "Access Structured Business Registration Information",
    subheading:
      "DigitalRakshak's Shop & Establishment Verification API provides a structured way to check available establishment registration details based on the relevant state and authority.",
    leftTitle: "Registration Identity & Ownership",
    leftSubtitle: "Review registered business identity, status, ownership and business activity.",
    leftItems: [
      "Registration Identity: Establishment Name, License Number, Registration Status",
      "Ownership & Activity: Proprietor or Owner Name, Business Category, Commencement Date, Validity Details",
      "Verification Purpose: Review registered business identity, ownership and registration status",
    ],
    rightTitle: "Address, History & Additional Info",
    rightSubtitle: "Compare registered location and review historical registration details where available.",
    rightItems: [
      "Business Address: Registered Address, State, District, Municipal Authority or Ward",
      "Registration History: Historical Registration Details, Where Available (including closed establishments)",
      "Additional Information: Employee Count or Verification Indicators, Where Supported",
    ],
    note: "The API supports business registration checks. Additional employment, ownership or financial verification may be required depending on the purpose of the assessment.",
  },
  connect: {
    heading: "Built for BGV, HR Tech and Business Onboarding",
    blueBoxText:
      "Shop & Establishment verification can support different business processes where checking the registration details of a commercial establishment is important—reducing manual record collection wherever supported data is available.",
    integrateHeading: "Where Teams Use This API:",
    integrationOptions: [
      "Background Verification (BGV) Platforms — additional reference for small businesses, local agencies or proprietorships",
      "ATS and Enterprise HRMS — add business registration checks to candidate screening workflows",
      "Merchant and Vendor Onboarding — review registration information for local retailers, distributors and suppliers",
      "SME Lending and Credit Assessment — supporting establishment details during business assessments",
      "Compliance and Due Diligence Teams — structured registration information for record reviews and risk assessment",
    ],
    workflowsHeading: "Verify Business Registration Details With DigitalRakshak",
    workflows: [
      {
        title: "Structured API-Based Requests",
        desc: "Replace manual searches and follow-ups with structured API requests integrated directly into your workflows.",
      },
      {
        title: "Supported State & Municipal Records",
        desc: "Check available registration status and historical records returned from supported state data sources.",
      },
      {
        title: "Consistent Verification Output",
        desc: "Receive structured API responses instead of relying solely on manually collected documents.",
      },
    ],
  },
  howItWorks: {
    heading: "From Business Details to Structured Verification Results",
    steps: [
      {
        id: 1,
        title: "Step 1. Submit Business Information",
        desc: "Provide the Shop & Establishment license number or the required business details, such as establishment name, registered address and state, according to the API's supported input parameters.",
      },
      {
        id: 2,
        title: "Step 2. Send an API Request",
        desc: "DigitalRakshak receives the request through its verification API and processes the submitted information.",
      },
      {
        id: 3,
        title: "Step 3. Check Available Registration Records",
        desc: "The system checks the relevant supported data sources for establishment registration information.",
      },
      {
        id: 4,
        title: "Step 4. Match the Business Details",
        desc: "The available registration details are compared with the information submitted in the request. Differences in business name, address or registration status can be identified for further review.",
      },
      {
        id: 5,
        title: "Step 5. Receive the Verification Response",
        desc: "The API returns the available results in a structured format, allowing your system to use the information during BGV, vendor onboarding or merchant verification.",
      },
    ],
  },
  whyMatters: {
    heading: "Verify Employers That May Not Appear in Corporate Records",
    paragraphs: [
      "Not every business operates as a private limited company or LLP. Many people work with proprietorship firms, retail outlets, local agencies, dealerships, restaurants, warehouses and small commercial establishments.",
      "These businesses may not have the same corporate registration records as larger companies. EPFO records may also be unavailable for establishments that are not covered under applicable EPF requirements.",
      "This creates a challenge for background verification teams when a candidate provides employment details from a small or locally operated business. A Shop & Establishment check provides another way to examine the business's registration details under the applicable state requirements.",
    ],
    bullets: [
      "Identify whether an establishment appears in available registration records",
      "Check whether details match the information submitted by the candidate",
      "Access and review details through an API-based verification process",
      "Reduce dependence on manual record collection wherever supported data is available",
    ],
    bottomTag: "DigitalRakshak vs. Manual Verification",
    bottomTitle: "Reduce the Effort Involved in Business Registration Checks",
    bottomParagraphs: [
      "Checking a business manually can involve collecting documents, contacting local authorities and following up for registration details. An API-based process can make supported registration information easier to access within your existing systems.",
      "Whether you are checking a candidate's previous employer, onboarding a local vendor or reviewing a merchant, business registration information can help you make better-informed decisions.",
    ],
    comparisonTitle: "DigitalRakshak API Comparison Highlights:",
    comparisonItems: [
      "Verification Process: Structured API-based requests vs manual searches and follow-ups",
      "Business Details: Returned from supported data sources vs manually collected documents",
      "Registration Status: Checked against available registration information",
      "Historical Records: Available where supported by the source",
      "System Integration: Can be connected with supported business systems",
      "Verification Output: Structured API response instead of manual records",
    ],
  },
  keyBenefits: {
    heading: "Why Use DigitalRakshak Shop & Establishment Verification API?",
    benefits: [
      {
        title: "Verify Business Registration",
        desc: "Check establishment registered name, license number and registration status against supported records.",
      },
      {
        title: "Review Registration Dates",
        desc: "Examine registration dates, commencement details and available validity information, including closed entities.",
      },
      {
        title: "Check Ownership & Category",
        desc: "Review available proprietor or owner information and registered nature of business.",
      },
      {
        title: "Verify Vendors & Merchants",
        desc: "Check registration information for retail stores, distributors and local suppliers before onboarding.",
      },
      {
        title: "Support Employment BGV",
        desc: "Use establishment registration records as an additional reference during candidate screening.",
      },
      {
        title: "Structured System Integration",
        desc: "Connect business registration checks directly with BGV platforms, ATS, HRMS and onboarding tools.",
      },
    ],
  },
  faqs: {
    subtitle: "Shop & Establishment Verification API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is a Shop & Establishment Verification API?",
        a: "It helps businesses verify shop and commercial establishment registration details through API integration.",
      },
      {
        q: "Q2. Why is Shop & Establishment verification important?",
        a: "It helps validate business registration details during employee background checks, vendor onboarding and business due diligence.",
      },
      {
        q: "Q3. What details does the API return?",
        a: "Available details include establishment name, registration number, owner details, business category, address and registration status.",
      },
      {
        q: "Q4. Does the API support businesses across India?",
        a: "Coverage depends on available state-wise registration records and supported data sources.",
      },
      {
        q: "Q5. How can I integrate the Shop & Establishment Verification API?",
        a: "Contact DigitalRakshak to get API documentation, access details and integration support.",
      },
    ],
  },
  cta: {
    badge: "Verify Business Registration Details With DigitalRakshak",
    heading: "Verify Business Registration Details With DigitalRakshak",
    description:
      "Whether you are checking a candidate's previous employer, onboarding a local vendor or reviewing a merchant, business registration information can help you make better-informed decisions.",
    apiOptions: [
      "Shop & Establishment Verification API",
      "BGV & Candidate Screening Integration",
      "Vendor & Merchant Onboarding Check",
      "SME Business Due Diligence",
    ],
    endpointLabel: "POST /v1/business/shop-establishment",
    jsonComment: "Structured Shop & Establishment Verification Response",
    jsonFields: [
      { key: "status", value: "VERIFIED", type: "success" },
      { key: "establishmentName", value: "APEX COMMERCIAL SERVICES", type: "string" },
      { key: "licenseNumber", value: "SE-REG-XXXX-2024", type: "string" },
      { key: "ownerName", value: "AVAILABLE_OWNER_RECORD", type: "string" },
      { key: "businessCategory", value: "COMMERCIAL_ESTABLISHMENT", type: "string" },
      { key: "registrationStatus", value: "ACTIVE", type: "success" },
    ],
    terminalTitle: "DigitalRakshak Shop & Establishment API",
    footerNote: "Structured API-based verification • Supported state registration records",
  },
};

export default function ShopEstablishmentVerificationPage() {
  return <ApiProductPage content={content} />;
}
