import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "fastag-verification",
  seo: {
    name: "FASTag Verification API",
    description:
      "Verify FASTag details, check available account status and match tag information with vehicle registration records using DigitalRakshak’s FASTag Verification API.",
    keywords: [
      "FASTag Verification API",
      "FASTag status check API",
      "FASTag ID verification",
      "FASTag blacklist check",
      "FASTag vehicle number match",
      "FASTag bank verification",
    ],
  },
  hero: {
    eyebrow: "FASTag & Vehicle Verification",
    h1: "FASTag Verification API",
    subheading: "FASTag Status & Vehicle Match Check",
    paragraph:
      "Verify available FASTag registration details, check tag and vehicle information, and retrieve account status indicators to support fleet operations and vehicle-related checks.",
    highlights: [
      "FASTag ID Lookup",
      "Vehicle Registration Match",
      "Tag & Account Status",
      "Issuing Bank Identification",
    ],
    dashboardAlt: "FASTag Verification Dashboard",
  },
  whatCanYouDo: {
    heading: "What Can You Do with FASTag Verification?",
    subheading:
      "Verify FASTag details, check active/blacklisted/hotlisted status, match vehicle registration numbers and identify issuing banks.",
    cards: [
      {
        title: "Verify FASTag Details",
        desc: "Retrieve available FASTag ID and tag serial information.",
      },
      {
        title: "Check Tag Status",
        desc: "Review available active, low-balance, blacklisted or hotlisted indicators.",
      },
      {
        title: "Match Vehicle Information",
        desc: "Check the available relationship between the FASTag and vehicle registration number.",
      },
      {
        title: "Identify Issuing Bank",
        desc: "Retrieve the bank or issuer associated with the tag.",
      },
      {
        title: "Review Vehicle Class",
        desc: "Access the available vehicle category.",
      },
      {
        title: "Support Fleet Audits",
        desc: "Use tag information in fleet and toll expense review workflows.",
      },
    ],
  },
  capabilities: {
    heading: "Key Features & Capabilities",
    subheading:
      "Retrieve FASTag ID, vehicle registration match, account status indicators, issuing bank, vehicle class and registration date.",
    leftTitle: "Tag, Vehicle & Account Status",
    leftSubtitle: "FASTag identification, VRN matching and status indicators.",
    leftItems: [
      "FASTag ID Lookup: Retrieve available tag identification details",
      "Vehicle Registration Match: Check the available VRN and FASTag association",
      "Account Status Check: Retrieve supported active, low-balance, blacklisted or hotlisted indicators",
      "Issuing Bank Information: Identify the FASTag issuing bank",
    ],
    rightTitle: "Vehicle Class & Audit Metadata",
    rightSubtitle: "Category classification, registration date and inquiry audit details.",
    rightItems: [
      "Vehicle Class Information: Access available vehicle category details",
      "Registered Mobile Identifier: Retrieve a masked mobile identifier where available",
      "Registration Date: Access the available FASTag registration date",
      "Inquiry Record: Retain available inquiry timestamp and reference details",
    ],
  },
  connect: {
    heading: "Integration & Compatibility",
    blueBoxText:
      "FASTag information plays an important role in electronic toll collection and commercial vehicle operations. A FASTag verification API retrieves supported tag, vehicle and issuing-bank information through an integrated workflow.",
    integrateHeading: "Can Be Considered for Integration With:",
    integrationOptions: [
      "Logistics and fleet management platforms",
      "Vehicle finance companies",
      "Banks and NBFCs",
      "Used vehicle marketplaces",
      "Toll and parking management systems",
      "Commercial transport operators",
      "Automotive and mobility platforms",
    ],
    workflowsHeading: "Common Use Cases",
    workflows: [
      {
        title: "Fleet Management & Logistics Operations",
        desc: "Review FASTag information associated with commercial vehicles and support fleet record management.",
      },
      {
        title: "Vehicle Finance & Used Vehicle Checks",
        desc: "Add FASTag-related checks to vehicle assessment workflows and review tag and vehicle association details.",
      },
      {
        title: "Toll Expense Auditing & Parking/Mobility",
        desc: "Compare available FASTag details during internal audits and integrate tag info into vehicle workflows.",
      },
    ],
  },
  howItWorks: {
    heading: "How the FASTag Verification API Works",
    steps: [
      {
        id: 1,
        title: "Submit the Supported Identifier",
        desc: "Provide the FASTag ID or vehicle registration details required by the API.",
      },
      {
        id: 2,
        title: "Send the Request",
        desc: "Authenticate and submit the verification request.",
      },
      {
        id: 3,
        title: "Check Available Tag Records",
        desc: "The service checks the configured FASTag information source.",
      },
      {
        id: 4,
        title: "Retrieve the Result",
        desc: "Receive available tag, vehicle, issuing-bank and account-status information.",
      },
      {
        id: 5,
        title: "Use the Response",
        desc: "Apply the result to your vehicle, fleet or operational verification workflow.",
      },
    ],
  },
  whyMatters: {
    heading: "Why FASTag Verification Matters",
    paragraphs: [
      "FASTag information plays an important role in electronic toll collection and commercial vehicle operations.",
      "Businesses managing fleets, vehicle finance or used vehicle transactions may need to check whether a tag is associated with the expected vehicle and review its available account status.",
      "A FASTag verification API helps retrieve supported tag, vehicle and issuing-bank information through an integrated workflow, supporting operational checks and identifying mismatches for further investigation.",
    ],
    bullets: [
      "Check tag-to-vehicle registration number association",
      "Review active, low-balance, blacklisted or hotlisted indicators",
      "Identify issuing bank and vehicle class category",
    ],
    bottomTag: "API Integration Requirements",
    bottomTitle: "Output Fields Described on Staging",
    bottomParagraphs: [
      "Submit the FASTag ID or vehicle registration number through the authenticated API request.",
      "Retrieve tag serial number, VRN match, account status, issuing bank, vehicle class and audit reference.",
    ],
    comparisonTitle: "Available Output Fields:",
    comparisonItems: [
      "Vehicle registration number match",
      "FASTag ID, tag serial number & registration date",
      "Vehicle class & masked mobile identifier",
      "Account status & low-balance indicator",
      "Issuing bank name & exemption/concession indicator",
      "Inquiry timestamp and audit reference",
    ],
  },
  keyBenefits: {
    heading: "Benefits for Businesses",
    benefits: [
      {
        title: "FASTag & Vehicle Checks",
        desc: "Supports FASTag and vehicle information checks in one request.",
      },
      {
        title: "Spot Tag-to-Vehicle Mismatches",
        desc: "Helps identify possible tag-to-vehicle mismatches before approvals or audits.",
      },
      {
        title: "Account Status Visibility",
        desc: "Provides visibility into active, low-balance, blacklisted and hotlisted indicators.",
      },
      {
        title: "Reduced Manual Lookup",
        desc: "Reduces manual information lookup across fleet and vehicle operations.",
      },
      {
        title: "Fleet & Toll Expense Review",
        desc: "Supports commercial fleet management and toll expense review workflows.",
      },
      {
        title: "Structured System Integration",
        desc: "Adds structured FASTag information directly to existing logistics and finance systems.",
      },
    ],
  },
  faqs: {
    subtitle: "FASTag Verification API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is a FASTag Verification API?",
        a: "It is an API that retrieves available FASTag and related vehicle information for verification and operational use.",
      },
      {
        q: "Q2. Can it check whether a FASTag is active or blacklisted?",
        a: "The staging page lists active, low-balance, blacklisted and hotlisted status indicators.",
      },
      {
        q: "Q3. Can it match a FASTag with a vehicle registration number?",
        a: "Yes. The listed capabilities include checking the relationship between a vehicle registration number and FASTag details.",
      },
      {
        q: "Q4. Can it identify the issuing bank?",
        a: "The staging page lists issuing-bank information among the available response fields.",
      },
      {
        q: "Q5. Who can use FASTag Verification?",
        a: "Fleet operators, logistics businesses, vehicle finance companies and other organisations that need FASTag-related checks can consider integrating the API.",
      },
    ],
  },
  cta: {
    badge: "FASTag Status & Vehicle Match Check",
    heading: "Get Started With FASTag Verification API",
    description:
      "Verify available FASTag registration details, check tag and vehicle information, and retrieve account status indicators.",
    apiOptions: [
      "FASTag Verification API",
      "VRN & FASTag Match Check",
      "Blacklist & Account Status Check",
      "Fleet & Toll Audit Integration",
    ],
    endpointLabel: "POST /v1/vehicle/fastag-verify",
    jsonComment: "Structured FASTag Verification Response",
    jsonFields: [
      { key: "fastagId", value: "34161FA820XXXXXXXXXXXXXX", type: "string" },
      { key: "vrnMatch", value: "TRUE", type: "success" },
      { key: "accountStatus", value: "ACTIVE", type: "success" },
      { key: "issuingBank", value: "ISSUING_BANK_NAME", type: "string" },
      { key: "vehicleClass", value: "VC4", type: "string" },
    ],
    terminalTitle: "DigitalRakshak FASTag Verification API",
    footerNote: "Supports fleet management, vehicle finance and toll auditing workflows",
  },
};

export default function FastagVerificationPage() {
  return <ApiProductPage content={content} />;
}
