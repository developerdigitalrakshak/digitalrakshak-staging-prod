import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "tan-verification",
  seo: {
    name: "TAN Verification API",
    description:
      "Verify TAN numbers with DigitalRakshak's TAN Verification API. Check deductor details, registration status and AO jurisdiction information.",
    keywords: [
      "TAN Verification API",
      "TAN Verification",
      "TAN Number Verification",
      "TAN Check API",
      "Tax Deduction and Collection Account Number Verification",
      "TAN Number Check",
      "TAN Status Check",
      "Deductor Verification",
      "AO Code Verification",
      "TAN API Integration",
      "Business TAN Verification",
    ],
  },
  hero: {
    eyebrow: "Business & Tax Verification API",
    h1: "TAN Verification API – Verify Tax Deduction and Collection Account Numbers",
    subheading: "Verify TAN Details and Business Tax Registration Information Through API Integration.",
    paragraph:
      "DigitalRakshak's TAN Verification API helps businesses verify 10-character TAN numbers, deductor names, registration status and jurisdiction details. Easily integrate TAN verification into vendor onboarding, accounting and tax compliance workflows.",
    highlights: [
      "TAN Verification",
      "TAN Number Check",
      "Deductor Details",
      "AO Code Verification",
      "Tax Registration Check",
      "API Integration",
    ],
    dashboardAlt: "TAN Verification API Dashboard",
  },
  whatCanYouDo: {
    heading: "Check Important TAN Registration Details Through One API",
    subheading:
      "Verify 10-character TAN numbers, deductor legal names, registration status, entity categories and AO jurisdiction details.",
    cards: [
      {
        title: "Validate TAN Numbers",
        desc: "Submit a 10-character TAN to check the associated registration details and identify numbers reported as invalid or inactive.",
      },
      {
        title: "Match Deductor Names",
        desc: "Compare the registered deductor name associated with a TAN against the name provided during vendor or business registration.",
      },
      {
        title: "Check TAN Registration Status",
        desc: "Review the available TAN status to determine whether the registration is reported as active or inactive.",
      },
      {
        title: "Identify Entity Information",
        desc: "Check the available entity classification, such as company, firm, individual or government deductor.",
      },
      {
        title: "Retrieve AO Jurisdiction Details",
        desc: "Access available Assessing Officer (AO) information, including AO code, area code, range code and jurisdictional details.",
      },
      {
        title: "Review Linked PAN Information",
        desc: "Retrieve the linked PAN information where supported by the API response as an additional business registration reference.",
      },
    ],
  },
  capabilities: {
    heading: "Access TAN Registration and Tax Jurisdiction Details",
    subheading:
      "DigitalRakshak's TAN Verification API helps finance, procurement and compliance teams retrieve and review Tax Deduction and Collection Account Number details.",
    leftTitle: "TAN and Deductor Information",
    leftSubtitle: "Core TAN registration, deductor identity and entity classification.",
    leftItems: [
      "TAN Number: Verify the submitted 10-character alphanumeric Tax Deduction and Collection Account Number",
      "Deductor Legal Name: Retrieve the registered deductor name associated with the TAN, where available",
      "TAN Registration Status: Check reported registration status (active or inactive)",
      "Entity Category: Company, firm, individual or government deductor classification",
      "Linked PAN Number: Access the PAN associated with the TAN, where supported",
      "TAN Allotment Date: Retrieve the original TAN allotment date where available",
    ],
    rightTitle: "AO Jurisdiction and Address Information",
    rightSubtitle: "Assessing Officer tax jurisdiction and registration address details.",
    rightItems: [
      "Assessing Officer Code (AO Code): Retrieve the AO code associated with the TAN registration",
      "AO Type and Range Code: Review the available AO classification and range information",
      "Area Code and AO Number: Access the corresponding area code and Assessing Officer number",
      "Income Tax Commissioner Charge: Jurisdictional tax charge information where provided",
      "Registered Address: Access the registered address associated with the TAN record",
      "State and PIN Code: Available state and PIN code information linked to the registration",
    ],
    requestInfo: [
      { label: "API Endpoint", value: "/v1/tax/tan-verification" },
      { label: "API Method", value: "POST (confirm documentation)" },
      { label: "Required Input", value: "10-character TAN" },
      { label: "Request & Response Format", value: "Structured JSON" },
    ],
  },
  connect: {
    heading: "Add TAN Checks to Your Accounting, ERP and Procurement Systems",
    blueBoxText:
      "TAN verification is relevant at several stages of business operations, particularly when registering vendors, maintaining supplier records and handling tax-related documentation. DigitalRakshak's TAN Verification API integrates with supported business applications to make TAN checks part of existing financial workflows.",
    integrateHeading: "Integration Options:",
    integrationOptions: [
      "Vendor and Supplier Registration Portals",
      "Enterprise Resource Planning (ERP) Systems",
      "Accounting and Billing Software",
      "Corporate Procurement Platforms",
      "Tax Deduction and Compliance Applications",
      "Financial Audit and Due Diligence Platforms",
    ],
    workflowsHeading: "Practical Business Applications & Use Cases",
    workflows: [
      {
        title: "Vendor Onboarding & Procurement Teams",
        desc: "Check submitted TAN details while registering new suppliers and partners, and compare deductor info before adding records.",
      },
      {
        title: "Accounting, ERP & Tax Compliance",
        desc: "Incorporate TAN checks into accounting systems to maintain consistent tax registration info and support TDS documentation.",
      },
      {
        title: "Financial Due Diligence & Consultants",
        desc: "Review business tax registration details during corporate onboarding, vendor assessments, financial audits and client reviews.",
      },
    ],
  },
  howItWorks: {
    heading: "How DigitalRakshak's TAN Verification API Works",
    steps: [
      {
        id: 1,
        title: "Step 1. Submit the TAN Number",
        desc: "Enter the 10-character TAN through the supported API request or verification interface.",
      },
      {
        id: 2,
        title: "Step 2. Initiate the Verification Request",
        desc: "Submit the request using the required API credentials and authentication details.",
      },
      {
        id: 3,
        title: "Step 3. Retrieve TAN Registration Information",
        desc: "The verification service processes the request and retrieves the information supported by the underlying data source.",
      },
      {
        id: 4,
        title: "Step 4. Review Deductor and AO Details",
        desc: "Check the available deductor name, TAN status, entity classification and Assessing Officer jurisdiction information.",
      },
      {
        id: 5,
        title: "Step 5. Receive and Process the Response",
        desc: "Retrieve the structured API response and use the available information within your vendor onboarding, accounting or tax compliance application.",
      },
    ],
  },
  whyMatters: {
    heading: "Check TAN Details Before Processing Business Transactions",
    paragraphs: [
      "TAN plays an important role in India's tax deduction and collection system. Businesses required to deduct or collect tax at source need a valid TAN for their applicable tax compliance activities.",
      "During vendor registration, supplier onboarding and financial transactions, incorrect or inactive TAN details can create problems for accounting and tax-related processes—such as an incorrect TAN or a deductor name mismatch.",
      "Checking these details before moving forward helps businesses identify discrepancies and reduce avoidable corrections through an API-based process.",
    ],
    bullets: [
      "Confirm 10-character TAN validity and active status before onboarding",
      "Cross-check deductor names and entity classification automatically",
      "Access AO code, range code, area code and tax jurisdiction details",
    ],
    bottomTag: "Get Started With DigitalRakshak TAN Verification API",
    bottomTitle: "API Integration Requirements & Process",
    bottomParagraphs: [
      "DigitalRakshak provides an API-based approach to TAN verification for businesses that want to include tax registration checks in their existing applications.",
      "Your development team can connect to /v1/tax/tan-verification using the applicable request structure and authentication credentials.",
    ],
    comparisonTitle: "Integration Process:",
    comparisonItems: [
      "1. Contact DigitalRakshak to discuss your TAN verification requirements",
      "2. Obtain API documentation and access credentials",
      "3. Configure required authentication headers and request parameters",
      "4. Submit the 10-character TAN through the verification endpoint",
      "5. Retrieve available registration and AO jurisdiction details",
      "6. Process structured JSON response in accounting, ERP or vendor apps",
    ],
  },
  keyBenefits: {
    heading: "Make TAN Verification a Simpler Part of Business Operations",
    benefits: [
      {
        title: "Check TAN Details Before Registration",
        desc: "Review TAN information during vendor onboarding rather than waiting until a discrepancy appears in your records.",
      },
      {
        title: "Reduce Manual Verification Work",
        desc: "Use API-based requests to bring TAN checks into your existing business applications.",
      },
      {
        title: "Improve Vendor Record Accuracy",
        desc: "Compare registered deductor information with the details submitted by suppliers and business partners.",
      },
      {
        title: "Access AO Jurisdiction Information",
        desc: "Retrieve available Assessing Officer codes and jurisdiction details for relevant tax-related processes.",
      },
      {
        title: "Support TDS Documentation",
        desc: "Use verified TAN information as an additional reference when maintaining TDS-related business records.",
      },
      {
        title: "Connect With Existing Software",
        desc: "Integrate TAN verification with ERP, accounting, procurement and financial management platforms.",
      },
    ],
  },
  faqs: {
    subtitle: "TAN Verification API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is a TAN Verification API?",
        a: "It helps businesses verify Tax Deduction and Collection Account Number (TAN) details through API integration.",
      },
      {
        q: "Q2. What is TAN and how many characters does it have?",
        a: "TAN is a 10-character alphanumeric number issued by the Income Tax Department to applicable tax deductors and collectors.",
      },
      {
        q: "Q3. What details does the API return?",
        a: "Available details include deductor name, TAN status, linked PAN information and tax jurisdiction details.",
      },
      {
        q: "Q4. Can TAN verification identify invalid or inactive numbers?",
        a: "Yes. It helps check available TAN registration status and identify invalid or inactive records.",
      },
      {
        q: "Q5. How can I integrate the TAN Verification API?",
        a: "Contact DigitalRakshak to get API documentation, access details and integration support.",
      },
    ],
  },
  cta: {
    badge: "Final CTA",
    heading: "Check TAN Details Before They Become a Business Compliance Issue",
    description:
      "Incorrect tax registration information can create unnecessary work for finance, procurement and accounting teams. Use DigitalRakshak's TAN Verification API to check available deductor and registration details.",
    apiOptions: [
      "TAN Verification API",
      "Deductor & AO Code Lookup",
      "ERP & Accounting Integration",
      "Vendor Onboarding Verification",
    ],
    endpointLabel: "POST /v1/tax/tan-verification",
    jsonComment: "Structured TAN Verification Response",
    jsonFields: [
      { key: "tanNumber", value: "MUMRXXXXXA", type: "string" },
      { key: "deductorName", value: "REGISTERED_DEDUCTOR_ENTITY", type: "string" },
      { key: "tanStatus", value: "ACTIVE", type: "success" },
      { key: "entityCategory", value: "COMPANY", type: "string" },
      { key: "aoCode", value: "MUM-W-101-1", type: "string" },
      { key: "allotmentDate", value: "YYYY-MM-DD", type: "string" },
    ],
    terminalTitle: "DigitalRakshak TAN Verification API",
    footerNote: "Confirm sandbox and production availability with the DigitalRakshak API team",
  },
};

export default function TANVerificationPage() {
  return <ApiProductPage content={content} />;
}
