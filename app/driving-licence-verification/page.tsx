import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "driving-licence-verification",
  seo: {
    name: "Driving Licence Verification API",
    description:
      "Verify driving licence details, validity, vehicle class and RTO information with DigitalRakshak's Driving Licence Verification API.",
    keywords: [
      "Driving Licence Verification API",
      "Driving License Verification API",
      "DL Verification API",
      "Driving Licence Check API",
      "DL Number Verification",
      "Driving Licence Status Check",
      "RTO Verification API",
      "Vehicle Class Verification",
    ],
  },
  hero: {
    eyebrow: "Driver & Vehicle Verification API",
    h1: "Driving Licence Verification API",
    subheading: "Verify Driving Licence Details, Status, Vehicle Classes and Validity Through an API.",
    paragraph:
      "It helps businesses verify available licence holder details, licence status, vehicle classes, issue dates and validity information through a simple API integration.",
    highlights: [
      "Driving Licence Verification",
      "DL Number Check",
      "Licence Status",
      "Vehicle Class",
      "RTO Details",
      "API Integration",
    ],
    dashboardAlt: "Driving Licence Verification Dashboard",
  },
  whatCanYouDo: {
    heading: "Check Driving Licence Details Through One API",
    subheading:
      "Verify DL numbers and DOB, check licence status, review vehicle class endorsements, validity dates, RTO info and transport badges.",
    cards: [
      {
        title: "Verify Driving Licence Numbers",
        desc: "Submit a driving licence number and date of birth through the supported API request to initiate the verification process.",
      },
      {
        title: "Check Licence Status",
        desc: "Access available licence status information, including active, expired or suspended classifications.",
      },
      {
        title: "Verify Vehicle Class Endorsements",
        desc: "Review authorised vehicle categories such as MCWG, LMV, HMV and transport classes.",
      },
      {
        title: "Check Licence Validity Dates",
        desc: "Retrieve available issue dates and validity information for relevant licence categories.",
      },
      {
        title: "Review RTO Information",
        desc: "Access the issuing RTO office, code and state jurisdiction associated with the licence.",
      },
      {
        title: "Check Transport Badge Details",
        desc: "Retrieve available commercial transport badge information, including badge number and validity details.",
      },
    ],
  },
  capabilities: {
    heading: "Access Structured Driving Licence and Driver Information",
    subheading:
      "DigitalRakshak's Driving Licence Verification API supports driver onboarding, vehicle eligibility checks and transport-related compliance workflows.",
    leftTitle: "Driver Identity & Validity / RTO Info",
    leftSubtitle: "Licence holder details, licence status, dates and issuing authority.",
    leftItems: [
      "Licence Holder Name, Date of Birth & Father / Husband Name",
      "Registered Present & Permanent Address, DL Number & DL Status (active, expired, suspended)",
      "Issue Date, Non-Transport Validity & Transport Validity dates",
      "RTO Name, RTO Code & State Jurisdiction associated with the issuing RTO",
    ],
    rightTitle: "Vehicle Class, Transport Badge & Metadata",
    rightSubtitle: "Authorised vehicle categories, commercial badges and audit metadata.",
    rightItems: [
      "Vehicle Classes: MCWG (Motorcycle with Gear), LMV (Light Motor Vehicle), HMV (Heavy Motor Vehicle), Transport Class",
      "Transport Badge Number, Badge Issue Date, Badge Validity & Commercial Endorsement",
      "Blood group information, where available",
      "Driver photograph & signature metadata, inquiry timestamp and request audit information",
    ],
    requestInfo: [
      { label: "API Method & Protocol", value: "POST (REST / API / Webhook capabilities)" },
      { label: "Primary & Additional Input", value: "Driving Licence Number + Date of Birth" },
      { label: "Response Format", value: "JSON" },
      { label: "Data Source", value: "Sarathi / RTO records, as described on the staging page" },
    ],
  },
  connect: {
    heading: "Bring Driver Verification Into Your Existing Business Applications",
    blueBoxText:
      "Integrate driving licence checks into your existing technology infrastructure through DigitalRakshak's API. Whether you manage delivery partners, commercial fleets, rental vehicles or transport operations, licence information forms part of your driver verification process.",
    integrateHeading: "Integration Options:",
    integrationOptions: [
      "Cab Aggregators and Mobility Platforms",
      "Logistics and Freight Management Systems",
      "Food and Hyperlocal Delivery Applications",
      "Vehicle Rental and Self-Drive Platforms",
      "Corporate Fleet Management Systems",
      "Motor Insurance and Underwriting Applications",
      "Driver Background Verification Platforms",
    ],
    workflowsHeading: "Where Can Businesses Use Driving Licence Verification API?",
    workflows: [
      {
        title: "Cab Aggregators, Delivery & Logistics",
        desc: "Verify driver licence details, MCWG/LMV/HMV authorisations and transport validity during partner onboarding.",
      },
      {
        title: "Vehicle Rental & Self-Drive Platforms",
        desc: "Review driving licence information and applicable vehicle categories before approving customers for rentals.",
      },
      {
        title: "Corporate Fleets & Motor Insurance",
        desc: "Support employee driver screening, periodic licence validity reviews, policy assessment and claim workflows.",
      },
    ],
  },
  howItWorks: {
    heading: "How DigitalRakshak's Driving Licence Verification API Works",
    steps: [
      {
        id: 1,
        title: "Step 1. Submit Driving Licence Details",
        desc: "Provide the driving licence number and date of birth through the supported API request.",
      },
      {
        id: 2,
        title: "Step 2. Authenticate Your API Request",
        desc: "Include the required API credentials and authentication headers.",
      },
      {
        id: 3,
        title: "Step 3. Initiate Licence Verification",
        desc: "Send the POST request to the Driving Licence Verification API endpoint.",
      },
      {
        id: 4,
        title: "Step 4. Retrieve Licence Information",
        desc: "Receive the available driver details, licence status, validity dates and vehicle class information through the API response.",
      },
      {
        id: 5,
        title: "Step 5. Review Vehicle Authorisations",
        desc: "Check the returned vehicle class and transport badge information against your business requirements.",
      },
      {
        id: 6,
        title: "Step 6. Integrate Into Your Driver Onboarding Process",
        desc: "Incorporate the returned information into your driver management, fleet onboarding and compliance applications.",
      },
    ],
  },
  whyMatters: {
    heading: "Verify Driver Credentials Before Adding Them to Your Fleet",
    paragraphs: [
      "For businesses operating in transportation, logistics and mobility, checking a driver's licence is an important part of onboarding.",
      "A driving licence contains information about the licence holder, authorised vehicle categories and validity periods. Businesses need to review these details before assigning driving responsibilities or allowing customers to use rental vehicles.",
      "Manual verification becomes difficult at scale. DigitalRakshak's Driving Licence Verification API checks available licence information and incorporates results directly into driver onboarding, fleet management and transport compliance workflows.",
    ],
    bullets: [
      "Verify active, expired or suspended licence status before onboarding",
      "Confirm authorised vehicle classes (MCWG, LMV, HMV, Transport)",
      "Retrieve RTO issuing office, transport badge and validity details",
    ],
    bottomTag: "Get Started With DigitalRakshak Driving Licence Verification API",
    bottomTitle: "API Integration Requirements & Process",
    bottomParagraphs: [
      "Integrate driving licence verification into your business applications through DigitalRakshak's API infrastructure.",
      "The documented integration uses driving licence number and date of birth as the primary search inputs.",
    ],
    comparisonTitle: "Integration Process:",
    comparisonItems: [
      "1. Contact DigitalRakshak to discuss licence verification requirements",
      "2. Obtain API documentation and access credentials",
      "3. Configure the required authentication headers",
      "4. Submit the driving licence number and date of birth",
      "5. Retrieve available driver and licence information",
      "6. Process JSON response in driver onboarding or fleet apps",
    ],
  },
  keyBenefits: {
    heading: "Simplify Driver Verification Through API Integration",
    benefits: [
      {
        title: "Driving Licence Status Checks",
        desc: "Access available licence status information as part of your driver verification process.",
      },
      {
        title: "Vehicle Class Verification",
        desc: "Review authorised vehicle categories before assigning driving responsibilities.",
      },
      {
        title: "Licence Expiry Monitoring",
        desc: "Use available validity information to support periodic licence reviews.",
      },
      {
        title: "RTO Information Access",
        desc: "Retrieve available issuing authority and state jurisdiction information.",
      },
      {
        title: "Transport Badge Checks",
        desc: "Review commercial transport badge information where available.",
      },
      {
        title: "Integration With Fleet Applications",
        desc: "Connect driving licence verification with logistics, mobility, rental and fleet management systems.",
      },
    ],
  },
  faqs: {
    subtitle: "Driving Licence Verification API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is a Driving Licence Verification API?",
        a: "It helps businesses verify driving licence details, status and vehicle class information through API integration.",
      },
      {
        q: "Q2. What information is required for verification?",
        a: "The primary inputs are the driving licence number and date of birth.",
      },
      {
        q: "Q3. What details does the API return?",
        a: "Available details include licence holder name, address, status, validity dates, RTO details and vehicle class endorsements.",
      },
      {
        q: "Q4. Can the API check licence validity and vehicle classes?",
        a: "Yes. It supports licence status checks and available vehicle class details, such as LMV, MCWG and HMV.",
      },
      {
        q: "Q5. How can I integrate the Driving Licence Verification API?",
        a: "Contact DigitalRakshak to get API documentation, access details and integration support.",
      },
    ],
  },
  cta: {
    badge: "Integration Requirements",
    heading: "Get Started With DigitalRakshak Driving Licence Verification API",
    description:
      "Integrate driving licence verification into your business applications through DigitalRakshak's API infrastructure.",
    apiOptions: [
      "Driving Licence Verification API",
      "Vehicle Class & RTO Verification",
      "Transport Badge Check",
      "Fleet & Mobility Onboarding Integration",
    ],
    endpointLabel: "POST /v1/driving-licence/verify",
    jsonComment: "Structured Sarathi / RTO Driving Licence Response",
    jsonFields: [
      { key: "dlNumber", value: "MH01 20180000000", type: "string" },
      { key: "holderName", value: "DRIVER_LEGAL_NAME", type: "string" },
      { key: "dlStatus", value: "ACTIVE", type: "success" },
      { key: "vehicleClasses", value: "LMV, MCWG", type: "string" },
      { key: "rtoName", value: "ISSUING_RTO_OFFICE", type: "string" },
      { key: "nonTransportValidity", value: "YYYY-MM-DD", type: "string" },
    ],
    terminalTitle: "DigitalRakshak Driving Licence Verification API",
    footerNote: "Sarathi / RTO records • REST API / Webhook capabilities",
  },
};

export default function DrivingLicenceVerificationPage() {
  return <ApiProductPage content={content} />;
}
