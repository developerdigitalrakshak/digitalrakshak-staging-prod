import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "negative-due-diligence",
  seo: {
    name: "Negative Due Diligence API",
    description:
      "Screen individuals and businesses for adverse media, PEP indicators, sanctions and available litigation records with DigitalRakshak’s Negative Due Diligence API.",
    keywords: [
      "Negative Due Diligence API",
      "adverse media screening API",
      "PEP screening API",
      "sanctions screening API",
      "litigation search API",
      "risk screening API",
      "negative news check",
    ],
  },
  hero: {
    eyebrow: "Risk Intelligence & Background Screening",
    h1: "Negative Due Diligence & Media Check API",
    subheading: "Adverse Media & Risk Screening",
    paragraph:
      "Screen individuals and businesses for adverse media, sanctions, politically exposed person (PEP) indicators and available litigation records to support informed due diligence.",
    highlights: [
      "Adverse Media Screening",
      "Sanctions & PEP Lists",
      "Litigation Record Search",
      "Fuzzy Name Matching",
    ],
    dashboardAlt: "Negative Due Diligence Screening Dashboard",
  },
  whatCanYouDo: {
    heading: "What Can You Do with Negative Due Diligence?",
    subheading:
      "Screen adverse media, check sanctions and PEP indicators, review litigation references and evaluate potential matches.",
    cards: [
      {
        title: "Screen Adverse Media",
        desc: "Identify relevant news and public reports associated with a subject.",
      },
      {
        title: "Check Sanctions Lists",
        desc: "Screen against supported domestic and international sanctions sources.",
      },
      {
        title: "Identify PEP Indicators",
        desc: "Check for available politically exposed person information.",
      },
      {
        title: "Review Litigation Records",
        desc: "Find relevant court and legal case references where covered.",
      },
      {
        title: "Check Financial Risk Indicators",
        desc: "Review supported defaulter and regulatory lists.",
      },
      {
        title: "Assess Potential Matches",
        desc: "Use name matching to help identify records requiring further review.",
      },
    ],
  },
  capabilities: {
    heading: "Key Features & Capabilities",
    subheading:
      "Screen adverse media, UN/OFAC/EU sanctions, PEP lists, court references, financial defaulters and fuzzy name matches.",
    leftTitle: "Media, Sanctions & PEP Screening",
    leftSubtitle: "Global public risk, sanctions and politically exposed person checks.",
    leftItems: [
      "Adverse Media Screening: Search for available reports involving fraud, corruption, bribery or regulatory concerns",
      "Sanctions Screening: Check supported UN, OFAC, EU and other listed sources",
      "PEP Screening: Identify available politically exposed person information",
    ],
    rightTitle: "Litigation, Defaulters & Matching",
    rightSubtitle: "Court references, financial risk lists and structured risk output.",
    rightItems: [
      "Court Record Search: Review available Supreme Court, High Court, e-Courts, NCLT and district court references",
      "Financial Defaulter Checks: Screen supported RBI and other financial risk lists",
      "Fuzzy Name Matching: Help identify possible matches despite variations in names",
      "Structured Risk Output: Organise available findings for compliance review",
    ],
  },
  connect: {
    heading: "Integration & Compatibility",
    blueBoxText:
      "Identity verification alone may not provide a complete picture of an individual’s or organisation’s risk profile. Negative due diligence brings adverse media, sanctions, PEP and litigation checks into a structured screening workflow.",
    integrateHeading: "Can Be Considered for Integration With:",
    integrationOptions: [
      "Banks and financial institutions",
      "NBFCs and fintech companies",
      "AML and compliance platforms",
      "Corporate onboarding systems",
      "Vendor and supplier due diligence tools",
      "Background verification platforms",
      "Enterprise risk management systems",
    ],
    workflowsHeading: "Common Use Cases",
    workflows: [
      {
        title: "Customer, Vendor & Corporate Onboarding",
        desc: "Screen customers, suppliers, business partners, companies and directors during onboarding and periodic reviews.",
      },
      {
        title: "Financial Compliance & AML",
        desc: "Support AML, PEP and sanctions screening workflows across regulated financial institutions.",
      },
      {
        title: "Executive Screening & Investment Reviews",
        desc: "Review public risk indicators for senior appointments, investments and strategic partnerships.",
      },
    ],
  },
  howItWorks: {
    heading: "How the Negative Due Diligence API Works",
    steps: [
      {
        id: 1,
        title: "Submit Subject Details",
        desc: "Provide the individual or business name and other supported identifiers.",
      },
      {
        id: 2,
        title: "Initiate Screening",
        desc: "Submit the request through the authenticated API.",
      },
      {
        id: 3,
        title: "Check Available Sources",
        desc: "The configured screening process checks supported sanctions, PEP, media and other records.",
      },
      {
        id: 4,
        title: "Review Potential Matches",
        desc: "Receive available match information and risk indicators.",
      },
      {
        id: 5,
        title: "Evaluate the Findings",
        desc: "Route potential matches for compliance review and further investigation.",
      },
    ],
  },
  whyMatters: {
    heading: "Why Negative Due Diligence Matters",
    paragraphs: [
      "Identity verification alone may not provide a complete picture of an individual’s or organisation’s risk profile.",
      "Businesses may also need to review public adverse information, sanctions listings, political exposure and litigation-related records before entering into a business relationship.",
      "Negative due diligence helps bring these checks into a structured screening process—giving compliance and risk teams information to review potential matches and decide whether further investigation is needed.",
    ],
    bullets: [
      "Note: A match is an indicator for further review, not conclusive proof",
      "Combine adverse media, PEP, sanctions and litigation screening in one workflow",
      "Maintain structured audit records of screening outcomes",
    ],
    bottomTag: "API Integration Requirements",
    bottomTitle: "Required Inputs & Response Fields",
    bottomParagraphs: [
      "Provide the individual or business name, optional identity details to improve match quality, country/jurisdiction and case reference.",
      "Confirm active source coverage and sanctions lists with the DigitalRakshak API team.",
    ],
    comparisonTitle: "Expected Response Fields:",
    comparisonItems: [
      "Subject or entity name & potential match info",
      "Risk category or indicator",
      "Sanctions or PEP match details",
      "Adverse media summary and source reference",
      "Available litigation references",
      "Financial defaulter indicators & match confidence",
    ],
  },
  keyBenefits: {
    heading: "Benefits for Businesses",
    benefits: [
      {
        title: "Structured Screening Workflow",
        desc: "Brings multiple risk-screening checks into a single structured workflow.",
      },
      {
        title: "Earlier Risk Identification",
        desc: "Helps identify potential adverse information earlier in onboarding.",
      },
      {
        title: "Compliance & Onboarding Reviews",
        desc: "Supports AML, KYB and customer/vendor compliance reviews.",
      },
      {
        title: "Reduced Manual Searches",
        desc: "Reduces manual effort in searching multiple public, court and sanctions sources.",
      },
      {
        title: "Actionable Match Information",
        desc: "Provides match information and confidence indicators for further investigation.",
      },
      {
        title: "Audit Record Maintenance",
        desc: "Helps maintain a structured record of screening outcomes.",
      },
    ],
  },
  faqs: {
    subtitle: "Negative Due Diligence API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is Negative Due Diligence?",
        a: "It is a screening process that checks available adverse media, sanctions, PEP and other risk-related information about an individual or business.",
      },
      {
        q: "Q2. What is adverse media screening?",
        a: "It involves checking public news and reports for information that may indicate financial, legal, regulatory or reputational risk.",
      },
      {
        q: "Q3. Does the API support PEP and sanctions checks?",
        a: "The staging page lists PEP screening and multiple sanctions sources among its capabilities. Confirm the active source coverage with the API team.",
      },
      {
        q: "Q4. Can it search court records?",
        a: "The staging page describes checks across several court and tribunal sources. Availability may vary by source and jurisdiction.",
      },
      {
        q: "Q5. Does a match mean that a person has committed an offence?",
        a: "No. A match is an indicator for further review. Name similarities and incomplete records can create false positives, so findings should be independently assessed.",
      },
    ],
  },
  cta: {
    badge: "Adverse Media & Risk Screening",
    heading: "Get Started With Negative Due Diligence API",
    description:
      "Screen individuals and businesses for adverse media, sanctions, PEP indicators and available litigation records.",
    apiOptions: [
      "Negative Due Diligence API",
      "Adverse Media & News Screening",
      "PEP & Sanctions List Check",
      "Litigation & Defaulter Screening",
    ],
    endpointLabel: "POST /v1/compliance/negative-due-diligence",
    jsonComment: "Structured Negative Due Diligence Response",
    jsonFields: [
      { key: "subjectName", value: "SUBJECT_OR_ENTITY_NAME", type: "string" },
      { key: "sanctionsMatch", value: "NO_MATCH_FOUND", type: "success" },
      { key: "pepIndicator", value: "REVIEW_COMPLETE", type: "string" },
      { key: "adverseMediaMatches", value: "0", type: "number" },
      { key: "litigationReferences", value: "CHECKED", type: "string" },
    ],
    terminalTitle: "DigitalRakshak Negative Due Diligence API",
    footerNote: "Confirm active source coverage and sanctions lists with the API team",
  },
};

export default function NegativeDueDiligencePage() {
  return <ApiProductPage content={content} />;
}
