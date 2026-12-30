import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "voter-id-verification",
  seo: {
    name: "Voter ID Verification API",
    description:
      "Verify EPIC numbers and retrieve available voter details, demographic information and constituency records with DigitalRakshak's Voter ID Verification API.",
    keywords: [
      "Voter ID Verification API",
      "EPIC Verification API",
      "Voter ID API India",
      "EPIC Number Verification",
      "Electoral Roll Verification API",
      "Voter Details API",
      "Voter Identity Verification",
    ],
  },
  hero: {
    eyebrow: "Identity & Electoral Verification API",
    h1: "Voter ID Verification API",
    subheading:
      "Verify voter details, including name, age, gender and constituency information, using a 10-character EPIC number through API integration.",
    paragraph:
      "DigitalRakshak's Voter ID Verification API helps businesses verify EPIC numbers against available electoral records and integrate demographic and constituency checks into digital KYC workflows.",
    highlights: [
      "Voter ID Verification",
      "EPIC Number Check",
      "Voter Details Search",
      "Electoral Roll Verification",
      "Demographic Matching",
      "API Integration",
    ],
    dashboardAlt: "Voter ID Verification Dashboard",
  },
  whatCanYouDo: {
    heading: "Access Voter and Electoral Information Through One API",
    subheading:
      "Verify 10-character EPIC numbers and retrieve demographic, relative, constituency and polling station information.",
    cards: [
      {
        title: "Verify EPIC Numbers",
        desc: "Submit a 10-character EPIC voter ID number to initiate the documented verification process.",
      },
      {
        title: "Retrieve Voter Demographic Details",
        desc: "Access available voter information, including full name, age, gender and relative name.",
      },
      {
        title: "Check Relative Name Information",
        desc: "Review available father or spouse name information associated with the electoral record.",
      },
      {
        title: "Access Constituency Details",
        desc: "Retrieve available state, district, assembly constituency and parliamentary constituency information.",
      },
      {
        title: "Retrieve Polling Station Information",
        desc: "Access available polling station, part number and electoral roll serial number details.",
      },
      {
        title: "Support Age and Identity Checks",
        desc: "Use available demographic information to support relevant identity and age assessment workflows.",
      },
    ],
  },
  capabilities: {
    heading: "Retrieve Structured Voter and Electoral Roll Information",
    subheading:
      "DigitalRakshak's Voter ID Verification API supports EPIC number verification and retrieval of available electoral information for digital KYC, onboarding and identity verification.",
    leftTitle: "General Voter Verification",
    leftSubtitle: "Voter identification and demographic information.",
    leftItems: [
      "EPIC Number: Ten-character Electors Photo Identity Card number",
      "Voter Name: Full name associated with the electoral record",
      "Relative Name: Available father or spouse name information and relationship type",
      "Age & Date of Birth: Age returned in response and DOB where provided",
      "Gender: Gender information associated with the electoral record",
      "State & District: State or electoral jurisdiction and district information",
    ],
    rightTitle: "Advanced Electoral Information",
    rightSubtitle: "Constituency, polling station and electoral roll details where supported.",
    rightItems: [
      "Assembly Constituency & AC Number: Assembly constituency name and identification number",
      "Parliamentary Constituency: Available parliamentary constituency details",
      "Polling Station: Available polling booth or station information",
      "Part Number: Relevant electoral roll part number",
      "Serial Number: Voter's serial number in the available electoral roll",
      "Photo Availability: Available photo-related record information",
    ],
    requestInfo: [
      { label: "HTTP Method", value: "POST" },
      { label: "API Endpoint", value: "/v1/voter-id/verify" },
      { label: "Primary Input", value: "10-character EPIC Number" },
      { label: "Response Format", value: "JSON (REST API / Webhook capabilities)" },
      { label: "Data Source", value: "Electoral records, as described on the staging page" },
    ],
  },
  connect: {
    heading: "Bring Electoral Verification Into Your Existing Business Applications",
    blueBoxText:
      "Integrate voter identity checks into your existing technology infrastructure through DigitalRakshak's API. The API supports businesses that collect EPIC information as part of identity verification, onboarding and other relevant compliance workflows.",
    integrateHeading: "Integration Options:",
    integrationOptions: [
      "Fintech and NBFC Digital KYC Platforms",
      "Banking and Loan Application Systems",
      "HR and Background Verification Platforms",
      "E-Commerce and Logistics Applications",
      "Gig Worker and Delivery Partner Onboarding Systems",
      "Gaming and Age Verification Platforms",
      "Enterprise Compliance Applications",
    ],
    workflowsHeading: "Where Can Businesses Use Voter ID Verification API?",
    workflows: [
      {
        title: "Banking, NBFCs & Digital KYC",
        desc: "Incorporate voter identity and demographic info into customer verification, digital identity checks and loan onboarding.",
      },
      {
        title: "E-Commerce, Logistics & Gig Onboarding",
        desc: "Include voter identity checks in delivery partner, rider and gig-worker onboarding workflows.",
      },
      {
        title: "HR BGV, Compliance & Age Checks",
        desc: "Use electoral info for identity BGV and age assessment (do not use voter registration alone as proof of age eligibility).",
      },
    ],
  },
  howItWorks: {
    heading: "How DigitalRakshak's Voter ID Verification API Works",
    steps: [
      {
        id: 1,
        title: "Step 1. Submit EPIC Number",
        desc: "Provide the applicant's 10-character EPIC number through the supported API request.",
      },
      {
        id: 2,
        title: "Step 2. Authenticate Your Request",
        desc: "Include the required API credentials and authentication headers.",
      },
      {
        id: 3,
        title: "Step 3. Initiate Voter Verification",
        desc: "Send the POST request to the Voter ID Verification API endpoint (/v1/voter-id/verify).",
      },
      {
        id: 4,
        title: "Step 4. Retrieve Available Electoral Information",
        desc: "Receive the available voter demographic, constituency and verification details in the API response.",
      },
      {
        id: 5,
        title: "Step 5. Use the Information in Your Workflow",
        desc: "Incorporate the returned information into your customer onboarding, KYC and identity verification applications.",
      },
    ],
  },
  whyMatters: {
    heading: "Make Voter ID Checks Part of Your Digital KYC Process",
    paragraphs: [
      "Voter ID is commonly used as an identity and address-related document during various customer verification processes.",
      "Businesses collecting voter ID information may need to check whether the submitted EPIC number corresponds with available electoral records and whether the associated details match the information provided by the applicant.",
      "Manually checking voter information can add extra steps to customer onboarding. DigitalRakshak's Voter ID Verification API provides an API-based approach to checking available electoral information and making voter identity checks part of your wider KYC process.",
    ],
    bullets: [
      "Verify 10-character EPIC numbers against available electoral records",
      "Retrieve name, age, gender, relative name and constituency information",
      "Eliminate manual lookup steps during KYC and gig-worker onboarding",
    ],
    bottomTag: "Get Started With DigitalRakshak Voter ID Verification API",
    bottomTitle: "API Integration Requirements & Process",
    bottomParagraphs: [
      "Integrate voter identity verification into your applications through DigitalRakshak's API infrastructure.",
      "The staging page displays a POST endpoint (/v1/voter-id/verify) for EPIC-based voter verification and a structured JSON response.",
    ],
    comparisonTitle: "Integration Process:",
    comparisonItems: [
      "1. Contact DigitalRakshak to discuss voter verification requirements",
      "2. Obtain API documentation and access credentials",
      "3. Configure the required authentication headers",
      "4. Submit the 10-character EPIC number through the API request",
      "5. Retrieve available voter and electoral information",
      "6. Integrate JSON response into KYC and verification workflows",
    ],
  },
  keyBenefits: {
    heading: "Simplify Voter Identity Checks Through API Integration",
    benefits: [
      {
        title: "EPIC Number Validation",
        desc: "Submit voter ID numbers through an API-based verification process.",
      },
      {
        title: "Demographic Information Retrieval",
        desc: "Access available name, age, gender and relative name information.",
      },
      {
        title: "Constituency Information",
        desc: "Retrieve available electoral jurisdiction and constituency details.",
      },
      {
        title: "Structured API Responses",
        desc: "Process voter information in a structured format within your business applications.",
      },
      {
        title: "Support Digital KYC",
        desc: "Incorporate voter identity checks into relevant customer onboarding workflows.",
      },
      {
        title: "Integration With Existing Systems",
        desc: "Connect electoral verification functionality with banking, fintech, logistics and enterprise applications.",
      },
    ],
  },
  faqs: {
    subtitle: "Voter ID Verification API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is a Voter ID Verification API?",
        a: "It helps businesses verify voter ID details using an EPIC number through API integration.",
      },
      {
        q: "Q2. What is an EPIC number?",
        a: "EPIC stands for Electors Photo Identity Card. It is the unique identification number associated with a Voter ID.",
      },
      {
        q: "Q3. What details does the API return?",
        a: "Available details include voter name, age, gender, relative name, EPIC number, state and constituency information.",
      },
      {
        q: "Q4. Can the API provide polling station details?",
        a: "Yes. Available information may include polling station, part number and electoral roll serial number.",
      },
      {
        q: "Q5. How can I integrate the Voter ID Verification API?",
        a: "Contact DigitalRakshak to get API documentation, access details and integration support.",
      },
    ],
  },
  cta: {
    badge: "Integration Requirements",
    heading: "Get Started With DigitalRakshak Voter ID Verification API",
    description:
      "Integrate voter identity verification into your applications through DigitalRakshak's API infrastructure.",
    apiOptions: [
      "Voter ID Verification API",
      "EPIC Demographic Lookup",
      "Constituency & Polling Station Check",
      "Digital KYC Onboarding Integration",
    ],
    endpointLabel: "POST /v1/voter-id/verify",
    jsonComment: "Structured Voter ID & Electoral Roll Response",
    jsonFields: [
      { key: "epicNumber", value: "ABC1234567", type: "string" },
      { key: "voterName", value: "APPLICANT_NAME", type: "string" },
      { key: "relativeName", value: "FATHER_OR_SPOUSE_NAME", type: "string" },
      { key: "age", value: "29", type: "number" },
      { key: "gender", value: "MALE", type: "string" },
      { key: "assemblyConstituency", value: "CONSTITUENCY_NAME", type: "string" },
      { key: "verificationStatus", value: "VERIFIED", type: "success" },
    ],
    terminalTitle: "DigitalRakshak Voter ID Verification API",
    footerNote: "POST /v1/voter-id/verify • REST API / Webhook capabilities",
  },
};

export default function VoterIDVerificationPage() {
  return <ApiProductPage content={content} />;
}
