import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "epfo-establishment-search",
  seo: {
    name: "EPFO Establishment Search API",
    description:
      "Verify employer registration details, EPFO establishment codes, LIN and available PF records through DigitalRakshak's EPFO Establishment Search API.",
    keywords: [
      "EPFO Establishment Search API",
      "EPFO Verification API",
      "EPFO Establishment Code Search",
      "EPFO Employer Verification",
      "EPFO Registration Check",
      "PF Establishment Verification",
      "EPFO API Integration",
    ],
  },
  hero: {
    eyebrow: "Employment & Business Verification API",
    h1: "EPFO Establishment Search API",
    subheading:
      "Verify employer registration, establishment codes and EPFO records through EPFO Establishment Search API.",
    paragraph:
      "Easily integrate establishment verification into your employee background checks and business verification workflows.",
    highlights: [
      "EPFO Establishment Search",
      "Employer Verification",
      "Establishment Code Lookup",
      "PF Registration Check",
      "API Integration",
    ],
    dashboardAlt: "EPFO Establishment Search Dashboard",
  },
  whatCanYouDo: {
    heading: "Access Employer Establishment Information Through One API",
    subheading:
      "Search establishment records, verify employer registration details, check LIN numbers, and review PF and ECR filing information.",
    cards: [
      {
        title: "Search EPFO Establishment Records",
        desc: "Submit an establishment code or registered employer name to initiate an establishment search.",
      },
      {
        title: "Verify Employer Registration Details",
        desc: "Retrieve available establishment information, including the registered employer name, establishment code and registration status.",
      },
      {
        title: "Check Labour Identification Number (LIN)",
        desc: "Access the available LIN information associated with an establishment to support business and employer verification processes.",
      },
      {
        title: "Review PF-Related Information",
        desc: "Access available Provident Fund registration and Electronic Challan cum Return (ECR) filing information for employer verification.",
      },
      {
        title: "Support Employee Background Verification",
        desc: "Use establishment information as an additional reference when checking previous employers and reviewing employment-related details.",
      },
      {
        title: "Verify Staffing Vendors and Contractors",
        desc: "Incorporate establishment searches into vendor onboarding, contractor assessments and workforce compliance workflows.",
      },
    ],
  },
  capabilities: {
    heading: "Access Structured Employer and Establishment Information",
    subheading:
      "DigitalRakshak's EPFO Establishment Search API is designed to help businesses retrieve available employer establishment information through an API-based search process.",
    leftTitle: "Establishment & Registration Information",
    leftSubtitle: "Access relevant establishment identification and registration details.",
    leftItems: [
      "Establishment Name: Registered employer or establishment name",
      "Establishment Code: EPFO establishment identification code",
      "Registration Status: Available establishment registration status",
      "Coverage Date: Establishment coverage or registration date, where available",
      "LIN Number: Associated Labour Identification Number",
      "Regional Office: Relevant EPFO regional office information",
    ],
    rightTitle: "Employer & Compliance Information",
    rightSubtitle: "Review available employer and PF-related information.",
    rightItems: [
      "Industry Classification: Business activity or industry classification associated with the establishment",
      "Last ECR Filing Month: Available information about the latest Electronic Challan cum Return filing",
      "Last ECR Filing Date: Recorded filing date, where provided",
      "Active Employee Count: Available information about employees associated with the establishment",
      "Registered Address: Employer's recorded establishment address and location details",
    ],
    requestInfo: [
      { label: "HTTP Method", value: "POST" },
      { label: "API Endpoint", value: "/v1/epfo/establishment-search" },
      { label: "Supported Search Inputs", value: "EPFO Establishment Code / Registered Employer Name" },
      { label: "Response Format", value: "Structured JSON" },
    ],
  },
  connect: {
    heading: "Bring Employer Verification Into Your Existing Business Applications",
    blueBoxText:
      "Integrate EPFO establishment searches into your existing technology infrastructure to support employment screening, vendor verification and business assessment processes. Instead of handling each establishment search separately, your technology team can incorporate the API into relevant verification workflows.",
    integrateHeading: "Integration Options:",
    integrationOptions: [
      "HR Management Systems and Applicant Tracking Systems (ATS)",
      "Employee Background Verification Platforms",
      "Staffing and Recruitment Management Systems",
      "Vendor and Contractor Management Platforms",
      "Enterprise Resource Planning (ERP) Systems",
      "Business Verification and Due Diligence Applications",
    ],
    workflowsHeading: "Where Can Businesses Use EPFO Establishment Search API?",
    workflows: [
      {
        title: "HR, BGV & Staffing Companies",
        desc: "Check previous employer establishment info during employee background screening and staffing vendor assessment workflows.",
      },
      {
        title: "Vendor & Contractor Management",
        desc: "Review available establishment registration information when onboarding manpower suppliers and third-party contractors.",
      },
      {
        title: "Banking, Corporate Due Diligence & Verification Platforms",
        desc: "Use employer establishment info as an additional reference during business assessments, compliance and due diligence.",
      },
    ],
  },
  howItWorks: {
    heading: "How DigitalRakshak's EPFO Establishment Search API Works",
    steps: [
      {
        id: 1,
        title: "Step 1. Submit Establishment Details",
        desc: "Provide the EPFO establishment code or registered employer name through the supported API request.",
      },
      {
        id: 2,
        title: "Step 2. Authenticate Your API Request",
        desc: "Include the authentication credentials and required headers specified in the API documentation.",
      },
      {
        id: 3,
        title: "Step 3. Initiate the Establishment Search",
        desc: "Send the request to the EPFO Establishment Search API endpoint to initiate the lookup process.",
      },
      {
        id: 4,
        title: "Step 4. Receive the API Response",
        desc: "Retrieve the structured response containing the available establishment and employer information.",
      },
      {
        id: 5,
        title: "Step 5. Use the Information in Your Workflow",
        desc: "Incorporate the returned establishment details into your employee background verification, vendor assessment or business verification processes.",
      },
    ],
  },
  whyMatters: {
    heading: "Verify Employer Details Before Making Important Business Decisions",
    paragraphs: [
      "An organisation's employment and registration details can provide useful information during employee background checks, vendor assessments and business verification.",
      "When verifying previous employment, businesses may need to confirm whether an employer has an EPFO establishment registration and review the available registration information. Similarly, companies working with staffing agencies and third-party contractors may need to examine their vendors' establishment details as part of compliance checks.",
      "Checking these details manually can add extra steps to an already lengthy verification process. DigitalRakshak's EPFO Establishment Search API provides an integrated way to look up employer establishment information and incorporate the available records into your existing verification systems.",
    ],
    bullets: [
      "Confirm whether an employer has an EPFO establishment registration",
      "Examine vendor and staffing agency establishment details for compliance checks",
      "Incorporate available records directly into existing verification systems",
    ],
    bottomTag: "Get Started With DigitalRakshak EPFO Establishment Search API",
    bottomTitle: "API Integration Requirements & Process",
    bottomParagraphs: [
      "Connect your applications with EPFO establishment search functionality through DigitalRakshak's API infrastructure.",
      "The integration process involves submitting supported establishment search information, authenticating the request and processing the returned JSON response.",
    ],
    comparisonTitle: "Integration Process:",
    comparisonItems: [
      "1. Contact DigitalRakshak to obtain API access",
      "2. Receive API documentation and authentication credentials",
      "3. Configure the required request headers and parameters",
      "4. Submit the supported establishment search input (Code / Name)",
      "5. Process the returned establishment information within your application",
      "6. Confirm request format details with API documentation",
    ],
  },
  keyBenefits: {
    heading: "Simplify Employer Verification Through API Integration",
    benefits: [
      {
        title: "Centralised Employer Lookup",
        desc: "Access available EPFO establishment information through a single API integration.",
      },
      {
        title: "Support Employment Verification",
        desc: "Use employer establishment records as an additional reference when verifying previous employment details.",
      },
      {
        title: "Structured Establishment Information",
        desc: "Retrieve available employer and registration information in a structured response format.",
      },
      {
        title: "Simplified Vendor Assessment",
        desc: "Include establishment searches in your third-party contractor and staffing vendor verification processes.",
      },
      {
        title: "Integration With Existing Systems",
        desc: "Connect employer lookup functionality with your HR, BGV, procurement and enterprise applications.",
      },
      {
        title: "Support Compliance Workflows",
        desc: "Use available establishment and ECR filing information to support internal verification and compliance assessment processes.",
      },
    ],
  },
  faqs: {
    subtitle: "EPFO Establishment Search API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is an EPFO Establishment Search API?",
        a: "It helps businesses search and verify employer establishment details registered under EPFO through API integration.",
      },
      {
        q: "Q2. What is an EPFO establishment code?",
        a: "It is an identification code used to identify an employer's establishment in EPFO records.",
      },
      {
        q: "Q3. What details does the API return?",
        a: "Available details include establishment name, code, registration status, LIN number, registered address and ECR filing information.",
      },
      {
        q: "Q4. Can I search using an employer name or establishment code?",
        a: "Yes. The API supports searches using an employer name or EPFO establishment code.",
      },
      {
        q: "Q5. How can I integrate the EPFO Establishment Search API?",
        a: "Contact DigitalRakshak to get API documentation, access details and integration support.",
      },
    ],
  },
  cta: {
    badge: "Integration Requirements",
    heading: "Get Started With DigitalRakshak EPFO Establishment Search API",
    description:
      "Connect your applications with EPFO establishment search functionality through DigitalRakshak's API infrastructure.",
    apiOptions: [
      "EPFO Establishment Search API",
      "LIN & Employer Registration Check",
      "Staffing Vendor Compliance Check",
      "HRMS & BGV Platform Integration",
    ],
    endpointLabel: "POST /v1/epfo/establishment-search",
    jsonComment: "Structured EPFO Establishment Search Response",
    jsonFields: [
      { key: "establishmentName", value: "REGISTERED_EMPLOYER_NAME", type: "string" },
      { key: "establishmentCode", value: "MHBANXXXXXXXXX", type: "string" },
      { key: "registrationStatus", value: "ACTIVE", type: "success" },
      { key: "linNumber", value: "LIN_IDENTIFIER", type: "string" },
      { key: "regionalOffice", value: "EPFO_REGIONAL_OFFICE", type: "string" },
      { key: "lastEcrFilingMonth", value: "LATEST_ECR_MONTH", type: "string" },
    ],
    terminalTitle: "DigitalRakshak EPFO Establishment Search API",
    footerNote: "POST /v1/epfo/establishment-search • Structured JSON response",
  },
};

export default function EPFOEstablishmentSearchPage() {
  return <ApiProductPage content={content} />;
}
