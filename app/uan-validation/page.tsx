import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "uan-validation",
  seo: {
    name: "UAN Verification API",
    description:
      "Verify employee employment history with DigitalRakshak's UAN Verification API. Check previous employer details, joining dates and available PF records.",
    keywords: [
      "UAN Verification API",
      "UAN Verification",
      "UAN Check API",
      "UAN Employment Verification",
      "Employment History Verification",
      "Employee Employment Verification",
      "Previous Employer Verification",
      "Employee Background Verification",
      "UAN Verification API Integration",
    ],
  },
  hero: {
    eyebrow: "Employment Verification API",
    h1: "UAN Verification API – Check Employee Employment History",
    subheading: "Verify Previous Employment Records With UAN-Based Checks.",
    paragraph:
      "UAN Verification API helps businesses verify employment records, previous employer details and employment periods to simplify employee background verification and streamline HR onboarding.",
    highlights: [
      "UAN Verification",
      "Employment History Check",
      "Previous Employer Details",
      "Employee Background Verification",
      "API Integration",
    ],
    dashboardAlt: "UAN Verification API Dashboard",
  },
  whatCanYouDo: {
    heading: "Get a Better View of a Candidate's Employment History",
    subheading:
      "Review UAN-linked employment records, employer details, joining and exit dates, and overlapping service periods through one API.",
    cards: [
      {
        title: "Check Previous Employer Details",
        desc: "Review available employer information associated with a candidate's UAN to cross-check organisations listed in their work history.",
      },
      {
        title: "Verify Joining and Exit Dates",
        desc: "Compare recorded employment dates with the information provided by candidates in their resumes and application forms.",
      },
      {
        title: "Review Employment History",
        desc: "Access available service records to understand a candidate's recorded employment history across different organisations.",
      },
      {
        title: "Identify Overlapping Employment Periods",
        desc: "Check for overlapping joining and exit dates across available employment records for further review during background verification.",
      },
      {
        title: "Review PF Contribution Records",
        desc: "Access provident fund contribution information where supported by the verification service for additional employment context.",
      },
      {
        title: "Support Employee Background Checks",
        desc: "Include UAN verification alongside other employment, identity and education checks to build a complete candidate screening process.",
      },
    ],
  },
  capabilities: {
    heading: "Access Employment-Related Information Through UAN Verification",
    subheading:
      "DigitalRakshak's UAN Verification service helps businesses review employment information associated with a candidate's Universal Account Number.",
    leftTitle: "Information Available Through UAN Verification",
    leftSubtitle: "Employment history, employer identification and service records.",
    leftItems: [
      "Employee Details: Review candidate information associated with the submitted UAN",
      "Employer Information: Check available previous employer names and establishment identification details",
      "Date of Joining and Exit: Review recorded joining and exit dates for available employment periods",
      "Employment Service History: View available employment records associated with the candidate's UAN",
      "Employment Overlap Checks: Compare recorded service periods to identify overlapping employment dates",
      "Provident Fund Contribution Information: Review available PF contribution details where included",
    ],
    rightTitle: "Key Information Parameters",
    rightSubtitle: "Structured parameters returned through the UAN verification response.",
    rightItems: [
      "UAN — Universal Account Number submitted for verification",
      "Employee Name — Name associated with available records",
      "Employer Name & Establishment ID — Previous/current employer and establishment identification",
      "Date of Joining & Date of Exit — Recorded employment joining and exit dates",
      "Service History & Employment Overlap — Available employment records and overlapping service periods",
      "PF Contributions — Available provident fund contribution information",
    ],
    requestInfo: [
      { label: "API Service", value: "UAN Verification" },
      { label: "Required Input", value: "UAN and other applicable parameters" },
      { label: "Environment", value: "Sandbox / Production, subject to availability" },
    ],
  },
  connect: {
    heading: "Bring Employment Checks Into Your Existing HR and Recruitment Platforms",
    blueBoxText:
      "Employment verification is often one of several checks carried out before a candidate joins an organisation. Instead of treating it as a separate activity, DigitalRakshak's API infrastructure allows businesses to incorporate UAN verification into existing recruitment, employee management and background screening platforms.",
    integrateHeading: "Integration Options:",
    integrationOptions: [
      "Applicant Tracking Systems (ATS)",
      "Human Resource Management Systems (HRMS)",
      "Employee Background Verification Platforms",
      "Recruitment and Staffing Applications",
      "Corporate Employee Onboarding Systems",
      "Enterprise Verification Platforms",
    ],
    bottomNote:
      "This allows technology teams to include UAN-based employment checks within their existing candidate verification processes.",
    workflowsHeading: "Who Can Use UAN Verification API?",
    workflows: [
      {
        title: "Corporate HR Teams & IT Companies",
        desc: "Check available employment records during pre-employment screening to review a candidate's previous work experience before hiring.",
      },
      {
        title: "Background Verification & Staffing Agencies",
        desc: "Add UAN-based employment checks to existing BGV services and screen candidate employment details before forwarding profiles.",
      },
      {
        title: "Financial Services & Workforce Management",
        desc: "Use UAN verification as part of employee due diligence, internal hiring policies and contract workforce screening.",
      },
    ],
  },
  howItWorks: {
    heading: "How DigitalRakshak's UAN Verification Process Works",
    steps: [
      {
        id: 1,
        title: "Step 1. Submit the Candidate's UAN",
        desc: "Provide the candidate's Universal Account Number along with other required information through the supported verification interface.",
      },
      {
        id: 2,
        title: "Step 2. Complete the Authorization Process",
        desc: "Obtain the necessary candidate consent and complete the applicable authorization requirements before initiating the check.",
      },
      {
        id: 3,
        title: "Step 3. Initiate the Verification Request",
        desc: "Submit the UAN verification request through our API using the required credentials and request parameters.",
      },
      {
        id: 4,
        title: "Step 4. Receive Available Employment Information",
        desc: "The API processes the request and returns the information supported by the verification service.",
      },
      {
        id: 5,
        title: "Step 5. Review the Employment Records",
        desc: "Compare the available employment information with the details provided by the candidate. Any differences can be reviewed further by the HR or background verification team.",
      },
    ],
  },
  whyMatters: {
    heading: "How Do You Verify a Candidate's Previous Employment?",
    paragraphs: [
      "A resume tells you where someone has worked, but it does not always tell the complete story.",
      "During recruitment, HR teams need to check whether a candidate's declared employment details match the available records. Differences in joining dates, exit dates or previous employer information may require further investigation, especially for positions requiring detailed employment screening.",
      "UAN-based verification provides an additional way to review employment-related records linked to a candidate's provident fund account. With DigitalRakshak's UAN Verification service, businesses can include these checks in their existing employee background verification process.",
    ],
    bullets: [
      "Cross-check declared employers against UAN-linked establishment records",
      "Spot differences in joining dates, exit dates or overlapping service periods",
      "Support HR and BGV teams with structured verification records",
    ],
    bottomTag: "Get Started With DigitalRakshak UAN Verification API",
    bottomTitle: "API Integration Requirements & Process",
    bottomParagraphs: [
      "Businesses can connect UAN verification with their existing applications through DigitalRakshak's API infrastructure. The integration process involves submitting the required candidate information, configuring authentication and processing the API response.",
      "Contact DigitalRakshak to discuss your UAN verification requirements and receive API documentation and access credentials.",
    ],
    comparisonTitle: "Integration Process:",
    comparisonItems: [
      "1. Contact DigitalRakshak to discuss your UAN verification requirements",
      "2. Obtain API documentation and access credentials",
      "3. Configure the required authentication and request parameters",
      "4. Submit the candidate's UAN through the verification endpoint",
      "5. Receive and process available employment information in your application",
      "6. Confirm API method, endpoint and request format from documentation",
    ],
  },
  keyBenefits: {
    heading: "Make Employment Background Checks More Informed",
    benefits: [
      {
        title: "Additional Employment Information",
        desc: "Review available UAN-linked employment records instead of relying only on the information provided in a resume.",
      },
      {
        title: "Better Employment History Review",
        desc: "Compare employer details and recorded service periods with a candidate's declared work experience.",
      },
      {
        title: "Identify Discrepancies for Review",
        desc: "Find differences in employment dates or overlapping service periods that may require further verification.",
      },
      {
        title: "Less Manual Coordination",
        desc: "Use an API-based verification process to incorporate UAN checks into your existing technology systems.",
      },
      {
        title: "Suitable for Different Hiring Requirements",
        desc: "Use UAN verification as part of candidate screening for individual hires as well as larger recruitment operations.",
      },
      {
        title: "Integration With Existing Platforms",
        desc: "Connect employment verification capabilities with HRMS, ATS and background verification applications.",
      },
    ],
  },
  faqs: {
    subtitle: "UAN Verification API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is a UAN Verification API?",
        a: "It helps businesses verify employment-related information associated with an employee's Universal Account Number.",
      },
      {
        q: "Q2. What is UAN?",
        a: "UAN stands for Universal Account Number. It is a 12-digit identification number assigned to employees under the EPF system.",
      },
      {
        q: "Q3. What details does the API return?",
        a: "Available details include employee name, previous employer details, establishment IDs, joining dates and exit dates.",
      },
      {
        q: "Q4. Can UAN verification identify overlapping employment?",
        a: "Yes. Available employment records can help identify overlapping service periods across different employers.",
      },
      {
        q: "Q5. How can I integrate the UAN Verification API?",
        a: "Contact DigitalRakshak to get API documentation, access details and integration support.",
      },
    ],
  },
  cta: {
    badge: "Final CTA",
    heading: "Verify Employment History With Greater Confidence",
    description:
      "A candidate's previous employment is an important part of the hiring process. Make UAN-based employment checks part of your employee screening workflow with DigitalRakshak.",
    apiOptions: [
      "UAN Verification API",
      "Employment History Check",
      "Overlapping Employment Screening",
      "HRMS & ATS Integration",
    ],
    endpointLabel: "POST /v1/epfo/uan-verification",
    jsonComment: "Structured UAN Employment History Response",
    jsonFields: [
      { key: "uan", value: "100XXXXXXXXX", type: "string" },
      { key: "employeeName", value: "CANDIDATE_RECORD", type: "string" },
      { key: "employerName", value: "PREVIOUS_EMPLOYER", type: "string" },
      { key: "dateOfJoining", value: "YYYY-MM-DD", type: "string" },
      { key: "dateOfExit", value: "YYYY-MM-DD", type: "string" },
      { key: "employmentOverlap", value: "CHECKED", type: "success" },
    ],
    terminalTitle: "DigitalRakshak UAN Verification API",
    footerNote: "Connect with our team to explore UAN Verification API access and integration",
  },
};

export default function UANValidationPage() {
  return <ApiProductPage content={content} />;
}
