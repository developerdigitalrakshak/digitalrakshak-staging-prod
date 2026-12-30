import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "geo-fencing",
  seo: {
    name: "Geo-Fencing BGV API",
    description:
      "Verify workforce presence and check location-based activity with DigitalRakshak’s Geo-Fencing BGV API. Support consent-based location verification.",
    keywords: [
      "Geo-Fencing BGV API",
      "Geo-Fencing API",
      "location verification API",
      "employee location verification",
      "workforce location tracking",
      "GPS spoofing detection",
    ],
  },
  hero: {
    eyebrow: "Location Intelligence & Workforce Verification",
    h1: "Geo-Fencing BGV API",
    subheading: "Location-Based Workforce Verification",
    paragraph:
      "Verify workforce presence, validate location-based activity and monitor access to designated work areas with DigitalRakshak’s Geo-Fencing BGV API.",
    highlights: [
      "Geographic Boundary Checks",
      "Inside/Outside Status",
      "Consent-Based Verification",
      "GPS Spoofing & VPN Indicators",
    ],
    dashboardAlt: "Geo-Fencing BGV Workforce Location Dashboard",
  },
  whatCanYouDo: {
    heading: "What Can You Do with Geo-Fencing BGV?",
    subheading:
      "Verify workforce location, configure permitted boundaries, monitor field operations and maintain timestamped verification records.",
    cards: [
      {
        title: "Verify Workforce Location",
        desc: "Check whether employees or field staff are present within an approved geographic area.",
      },
      {
        title: "Set Location Boundaries",
        desc: "Define permitted locations for specific work activities, sites or shifts.",
      },
      {
        title: "Monitor Field Operations",
        desc: "Support location checks for delivery partners, field agents and on-site teams.",
      },
      {
        title: "Identify Suspicious Location Signals",
        desc: "Assess indicators such as VPN usage, mock locations or GPS spoofing, where supported.",
      },
      {
        title: "Maintain Verification Records",
        desc: "Keep timestamps and location-check outcomes for review and audit purposes.",
      },
    ],
  },
  capabilities: {
    heading: "Key Features & Capabilities",
    subheading:
      "Consent-based geographic boundary evaluation, attendance support and location integrity indicators.",
    leftTitle: "Location & Boundary Checks",
    leftSubtitle: "Boundary evaluation and attendance verification.",
    leftItems: [
      "Geographic Boundary Checks: Determine whether a reported location falls within a configured geo-fence",
      "Inside/Outside Status: Return a location status against the defined boundary",
      "Location-Based Attendance Support: Help validate presence at designated work locations",
      "Timestamped Records: Maintain records of verification events",
    ],
    rightTitle: "Integrity & Consent Controls",
    rightSubtitle: "Device signals and consent-driven verification.",
    rightItems: [
      "GPS Spoofing Indicators: Identify suspicious location signals where device and integration support detection",
      "VPN and Proxy Indicators: Assess network signals that may affect location confidence",
      "Consent-Based Verification: Enable checks based on user consent and defined business requirements",
    ],
  },
  connect: {
    heading: "Integration & Compatibility",
    blueBoxText:
      "DigitalRakshak’s Geo-Fencing BGV API can be considered for integration with workforce, attendance, field-force and compliance platforms. The integration method, location permissions and supported device signals should be confirmed with the technical team.",
    integrateHeading: "Compatible Systems:",
    integrationOptions: [
      "Employee onboarding and background verification platforms",
      "HRMS and workforce management systems",
      "Field-force and attendance applications",
      "Delivery and logistics platforms",
      "Enterprise compliance systems",
      "Mobile applications requiring location-based checks",
    ],
    workflowsHeading: "Common Use Cases",
    workflows: [
      {
        title: "Employee BGV & Remote Workforce Compliance",
        desc: "Support location checks during workforce verification and validate presence at approved work locations when required.",
      },
      {
        title: "Field Staff, Delivery & Logistics",
        desc: "Check whether field employees, delivery partners and field agents visit designated sites or assigned zones.",
      },
      {
        title: "On-Site Service Operations & Attendance",
        desc: "Verify presence at customer locations or project sites and integrate location checks into workforce attendance apps.",
      },
    ],
  },
  howItWorks: {
    heading: "How the Geo-Fencing API Works",
    steps: [
      {
        id: 1,
        title: "Define the Location Boundary",
        desc: "Configure the approved geographic area for a site, task or shift.",
      },
      {
        id: 2,
        title: "Obtain User Consent",
        desc: "Request the required location permission from the individual.",
      },
      {
        id: 3,
        title: "Submit Location Information",
        desc: "Send the supported location and reference details through the integration.",
      },
      {
        id: 4,
        title: "Evaluate the Boundary",
        desc: "Check whether the submitted location falls inside or outside the configured geo-fence.",
      },
      {
        id: 5,
        title: "Receive the Result",
        desc: "Use the verification outcome and available event details in your application.",
      },
    ],
  },
  whyMatters: {
    heading: "Why Geo-Fencing Verification Matters",
    paragraphs: [
      "For businesses managing remote employees, field agents and distributed teams, confirming where work-related activities take place can be challenging.",
      "Traditional address verification provides a snapshot, but it may not confirm whether an individual is present at an approved location during a specific shift or task.",
      "Geo-fencing helps organizations define permitted geographic areas and check whether a device is within or outside those boundaries—supporting workforce verification, field operations and location-based compliance with appropriate user consent.",
    ],
    bullets: [
      "Confirm whether devices are within approved geographic areas",
      "Support consent-based workforce and field operations compliance",
      "Maintain consistent timestamped location verification records",
    ],
    bottomTag: "API Integration Requirements",
    bottomTitle: "What Integration May Require",
    bottomParagraphs: [
      "Confirm integration methods, location permissions and supported device signals with DigitalRakshak's technical team.",
      "Configure geo-fence boundaries, consent capture and employee/agent reference IDs for consistent audit logs.",
    ],
    comparisonTitle: "Required Integration Inputs:",
    comparisonItems: [
      "API authentication credentials",
      "User consent and location permission",
      "Configured geo-fence coordinates or boundary details",
      "Supported device location information",
      "Employee, candidate or field-agent reference ID",
      "Event or shift reference, where applicable",
    ],
  },
  keyBenefits: {
    heading: "Benefits for Businesses",
    benefits: [
      {
        title: "Workforce Location Verification",
        desc: "Supports location-based workforce verification across remote and field operations.",
      },
      {
        title: "Field Team Visibility",
        desc: "Helps improve visibility across distributed field teams and service operations.",
      },
      {
        title: "Reduced Manual Checks",
        desc: "Reduces dependence on manual presence checks across sites and shifts.",
      },
      {
        title: "Remote-Work Compliance",
        desc: "Adds another layer of review to remote-work compliance processes.",
      },
      {
        title: "Consistent Verification Records",
        desc: "Creates a consistent record of location verification events with timestamps.",
      },
      {
        title: "Suspicious Activity Signals",
        desc: "Helps identify potentially suspicious location activity such as VPN or GPS spoofing indicators.",
      },
    ],
  },
  faqs: {
    subtitle: "Geo-Fencing BGV API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is a Geo-Fencing BGV API?",
        a: "A Geo-Fencing BGV API helps businesses check whether an individual's reported device location falls within a defined geographic boundary.",
      },
      {
        q: "Q2. Can it be used for field employee verification?",
        a: "Yes. It can support location checks for field employees, delivery partners and other distributed teams, subject to the configured workflow.",
      },
      {
        q: "Q3. Can geo-fencing identify GPS spoofing?",
        a: "The staging page describes GPS spoofing and mock-location detection. The exact detection methods and supported devices should be confirmed with the technical team.",
      },
      {
        q: "Q4. Does geo-fencing require user consent?",
        a: "Location access generally requires appropriate device permissions and a clear consent process. DigitalRakshak describes its checks as consent-based.",
      },
      {
        q: "Q5. Can it be integrated with an HRMS?",
        a: "It can be considered for integration with HRMS, attendance and workforce management applications, subject to API compatibility.",
      },
    ],
  },
  cta: {
    badge: "Workforce Location Verification",
    heading: "Get Started With Geo-Fencing BGV API",
    description:
      "Verify workforce presence, validate location-based activity and monitor access to designated work areas with consent-based location verification.",
    apiOptions: [
      "Geo-Fencing BGV API",
      "Field Staff & Delivery Location Check",
      "GPS Spoofing & VPN Indicators",
      "HRMS & Attendance Integration",
    ],
    endpointLabel: "POST /v1/location/geo-fencing",
    jsonComment: "Structured Geo-Fencing Boundary Evaluation Response",
    jsonFields: [
      { key: "referenceId", value: "EMP_REF_1042", type: "string" },
      { key: "boundaryStatus", value: "INSIDE_GEO_FENCE", type: "success" },
      { key: "consentVerified", value: "TRUE", type: "success" },
      { key: "spoofingIndicator", value: "NONE_DETECTED", type: "string" },
      { key: "vpnIndicator", value: "FALSE", type: "string" },
    ],
    terminalTitle: "DigitalRakshak Geo-Fencing BGV API",
    footerNote: "Consent-based location verification • Confirm supported device signals with technical team",
  },
};

export default function GeoFencingPage() {
  return <ApiProductPage content={content} />;
}
