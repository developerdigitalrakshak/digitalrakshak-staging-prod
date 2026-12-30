import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "msme-udyam-verification",
  seo: {
    name: "MSME / Udyam Verification API",
    description:
      "Verify Udyam Registration Numbers with DigitalRakshak's MSME Verification API. Check enterprise category, business activity, NIC codes and registration details.",
    keywords: [
      "MSME Udyam Verification API",
      "Udyam Verification API",
      "MSME Verification API",
      "Udyam Registration Verification",
      "Udyam Number Check",
      "Udyam Registration Number Verification",
      "MSME Registration Check",
      "MSME Certificate Verification",
      "NIC Code Verification",
      "MSME Vendor Verification",
      "Udyam API Integration",
    ],
  },
  hero: {
    eyebrow: "MSME & Business Registration Verification",
    h1: "MSME / Udyam Verification API",
    subheading: "Verify MSME Registration Details Through an API",
    paragraph:
      "Verify Udyam Registration Numbers (URN), business details, MSME classification, NIC codes and registration information with MSME / Udyam Verification API.",
    highlights: [
      "Udyam Registration Check",
      "MSME Category Verification",
      "Business Activity & NIC Code",
      "API Integration",
    ],
    dashboardAlt: "MSME Udyam Verification Dashboard",
  },
  whatCanYouDo: {
    heading: "Check Important Details of a Registered MSME",
    subheading:
      "Validate Udyam Registration Numbers, review Micro/Small/Medium classifications, and check NIC business activities.",
    cards: [
      {
        title: "Verify Udyam Registration Numbers",
        desc: "Validate the submitted Udyam Registration Number (URN) and retrieve the corresponding enterprise information available through supported records.",
      },
      {
        title: "Check MSME Enterprise Classification",
        desc: "Review whether an enterprise is classified as Micro, Small or Medium to support vendor classification, procurement reviews and assessments.",
      },
      {
        title: "Identify Business Activity and NIC Code",
        desc: "Check the enterprise's major business activity, such as Manufacturing or Services, along with its available National Industrial Classification (NIC) code.",
      },
      {
        title: "Review Enterprise Registration Details",
        desc: "Access available information such as the registered business name, registration date, state, district and District Industries Centre (DIC) jurisdiction.",
      },
      {
        title: "Support Vendor and Business Onboarding",
        desc: "Use Udyam registration information during supplier onboarding, procurement checks, merchant verification and business due diligence.",
      },
    ],
  },
  capabilities: {
    heading: "Access Structured MSME Registration and Business Information",
    subheading:
      "DigitalRakshak's Udyam Verification API retrieves relevant enterprise information using the submitted Udyam Registration Number, subject to supported source records.",
    leftTitle: "Identity, Classification & Registration",
    leftSubtitle: "Enterprise identity, MSME category and registration records.",
    leftItems: [
      "Enterprise Identity: Enterprise Legal Name, Udyam Registration Number — matches submitted URN with registered name",
      "MSME Classification: Micro, Small or Medium Enterprise Category — reviews registered classification",
      "Registration Details: Registration Date, Available Incorporation Details, Certificate Status",
    ],
    rightTitle: "Business Activity, Location & Fields",
    rightSubtitle: "Industry activity codes, DIC jurisdiction and additional supported fields.",
    rightItems: [
      "Business Activity: Major Activity (Manufacturing / Services), NIC Code and Description",
      "Location & Jurisdiction: State, District, DIC Name, Registered Unit Address",
      "Additional Information: Social Category and Other Supported Registration Fields where included",
    ],
  },
  connect: {
    heading: "Built for Lending, Procurement and Business Verification",
    blueBoxText:
      "MSME registration information is relevant to several business processes. DigitalRakshak's Udyam Verification API supports teams that regularly work with registered small and medium enterprises across lending, procurement, supply chain and marketplaces.",
    integrateHeading: "Where Teams Use This API:",
    integrationOptions: [
      "Banks and NBFCs — MSME registration info during business loan applications and borrower onboarding",
      "Enterprise Procurement and Vendor Management — verify supplier Udyam details before onboarding",
      "Supply Chain Finance and Invoice Discounting — supplier verification and business assessment",
      "Government Tender and Subsidy Applications — review Udyam info against applicable eligibility requirements",
      "B2B Marketplaces and Merchant Onboarding — check registration info of business buyers and sellers",
      "Corporate Due Diligence and Compliance — maintain consistent enterprise records",
    ],
    workflowsHeading: "Simplify MSME Verification With DigitalRakshak",
    workflows: [
      {
        title: "Structured Registration & Classification",
        desc: "Retrieve enterprise registration details and Micro, Small or Medium category in a consistent API format.",
      },
      {
        title: "NIC Code & Business Activity Checks",
        desc: "Check available Manufacturing or Services classification and NIC code details without manual document lookup.",
      },
      {
        title: "Bulk & System Integration Support",
        desc: "Connect with procurement, lending, HRMS, ERP and vendor platforms, with supported bulk processing for large databases.",
      },
    ],
  },
  howItWorks: {
    heading: "From Udyam Registration Number to Verification Results",
    steps: [
      {
        id: 1,
        title: "Step 1. Submit the Udyam Registration Number",
        desc: "Provide the enterprise's Udyam Registration Number (URN) through the API or supported verification interface. Other search inputs, such as enterprise name or batch upload, can be used where supported.",
      },
      {
        id: 2,
        title: "Step 2. Send the API Request",
        desc: "Your system sends the submitted information to DigitalRakshak's MSME / Udyam Verification API using the required authentication details.",
      },
      {
        id: 3,
        title: "Step 3. Retrieve Available Registration Information",
        desc: "The verification process checks the submitted URN against the supported Udyam registration data source.",
      },
      {
        id: 4,
        title: "Step 4. Review Enterprise Classification and Activity",
        desc: "The returned information can include the enterprise category, major business activity, NIC code, registered name and available location details.",
      },
      {
        id: 5,
        title: "Step 5. Receive a Structured Response",
        desc: "The API returns the available verification results in a structured JSON format for vendor onboarding, procurement, lending assessments or internal business reviews.",
      },
    ],
  },
  whyMatters: {
    heading: "Confirm MSME Registration Before Onboarding or Approving Business Applications",
    paragraphs: [
      "MSMEs play an important role in India's business ecosystem. From manufacturers and service providers to small suppliers and local businesses, many organizations work with MSME-registered enterprises.",
      "However, accepting a Udyam certificate or registration number without checking its details can create problems during vendor onboarding, loan processing and business assessments. An incorrect registration number, mismatched enterprise name or outdated business information can affect verification.",
      "DigitalRakshak's MSME / Udyam Verification API helps businesses check registration details against supported Udyam records and provides structured information alongside other verification checks.",
    ],
    bullets: [
      "Confirm enterprise classification before applying internal procurement policies",
      "Check registration numbers and legal business names consistently",
      "Reduce dependence on manual Udyam certificate document review",
    ],
    bottomTag: "Why Use DigitalRakshak for Udyam Verification?",
    bottomTitle: "Make MSME Registration Checks Easier to Manage",
    bottomParagraphs: [
      "Checking Udyam details manually can involve opening registration records, comparing business information and updating internal systems. An API-based approach helps bring this information into your existing verification process.",
      "Whether you are onboarding a new supplier, reviewing a business loan application or managing a large vendor database, accurate MSME registration information matters.",
    ],
    comparisonTitle: "Key Capabilities & Integration Advantages:",
    comparisonItems: [
      "Structured Registration Information in a consistent JSON format",
      "MSME Classification Checks (Micro, Small or Medium)",
      "Business Activity Verification (Manufacturing / Services & NIC Code)",
      "Reduced Manual Work compared to manual entry",
      "Support for Bulk Verification for large vendor/borrower databases",
      "Integration with Procurement, Lending, HRMS, ERP & Vendor Systems",
    ],
  },
  keyBenefits: {
    heading: "Make MSME Registration Checks Easier to Manage",
    benefits: [
      {
        title: "Structured Registration Information",
        desc: "Retrieve available enterprise registration details in a consistent response format.",
      },
      {
        title: "MSME Classification Checks",
        desc: "Review the registered Micro, Small or Medium category as part of vendor and business assessments.",
      },
      {
        title: "Business Activity Verification",
        desc: "Check available Manufacturing or Services classification and NIC code information.",
      },
      {
        title: "Reduced Manual Work",
        desc: "Use API-based requests instead of manually collecting and entering every available registration detail.",
      },
      {
        title: "Support for Bulk Verification",
        desc: "For organizations handling large vendor or borrower databases, supported bulk processing helps manage multiple requests.",
      },
      {
        title: "Integration With Business Systems",
        desc: "Connect the verification process with supported procurement, lending, HRMS, ERP and vendor management platforms.",
      },
    ],
  },
  faqs: {
    subtitle: "MSME / Udyam Verification API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is an MSME / Udyam Verification API?",
        a: "It helps businesses verify Udyam Registration Numbers and retrieve available MSME registration details through API integration.",
      },
      {
        q: "Q2. What is a Udyam Registration Number (URN)?",
        a: "URN is a unique registration number assigned to enterprises registered under India's Udyam Registration system.",
      },
      {
        q: "Q3. What details does the API return?",
        a: "Available details include business name, MSME category, registration date, business activity, NIC code and registered address.",
      },
      {
        q: "Q4. Which MSME categories can the API identify?",
        a: "It can identify registered enterprises as Micro, Small or Medium, based on available registration records.",
      },
      {
        q: "Q5. How can I integrate the MSME / Udyam Verification API?",
        a: "Contact DigitalRakshak to get API documentation, access details and integration support.",
      },
    ],
  },
  cta: {
    badge: "Bottom Conversion",
    heading: "Simplify MSME Verification With DigitalRakshak",
    description:
      "Whether you are onboarding a new supplier, reviewing a business loan application or managing a large vendor database, use DigitalRakshak's MSME / Udyam Verification API to check Udyam Registration Numbers and access available enterprise details.",
    apiOptions: [
      "MSME / Udyam Verification API",
      "MSME Category & NIC Code Check",
      "Vendor Procurement Onboarding",
      "Bulk Udyam Verification",
    ],
    endpointLabel: "POST /v1/business/udyam-verify",
    jsonComment: "Structured MSME / Udyam Registration Response",
    jsonFields: [
      { key: "udyamRegistrationNumber", value: "UDYAM-XX-00-0000000", type: "string" },
      { key: "enterpriseName", value: "REGISTERED_ENTERPRISE_NAME", type: "string" },
      { key: "msmeCategory", value: "MICRO / SMALL / MEDIUM", type: "success" },
      { key: "majorActivity", value: "MANUFACTURING / SERVICES", type: "string" },
      { key: "nicCode", value: "NIC_CLASSIFICATION_CODE", type: "string" },
      { key: "dicName", value: "DISTRICT_INDUSTRIES_CENTRE", type: "string" },
    ],
    terminalTitle: "DigitalRakshak MSME / Udyam Verification API",
    footerNote: "Structured JSON output • Supported Udyam registration records",
  },
};

export default function MSMEUdyamVerificationPage() {
  return <ApiProductPage content={content} />;
}
