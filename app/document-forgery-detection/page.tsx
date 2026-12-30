import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "document-forgery-detection",
  seo: {
    name: "Document Forgery Detection API",
    description:
      "Analyse KYC and financial documents for image manipulation, altered text and suspicious metadata with DigitalRakshak’s Document Forgery Detection API.",
    keywords: [
      "Document Forgery Detection API",
      "document tampering detection",
      "fake document detection API",
      "image forgery detection",
      "KYC document fraud detection",
      "document manipulation detection",
    ],
  },
  hero: {
    eyebrow: "Document Intelligence & Fraud Prevention",
    h1: "Document Forgery Detection API",
    subheading: "Document Tampering & Fraud Analysis",
    paragraph:
      "Analyse submitted identity and financial documents for signs of image manipulation, altered text, duplicated elements and suspicious metadata with DigitalRakshak’s Document Forgery Detection API.",
    highlights: [
      "Pixel-Level Analysis",
      "Font & Text Anomaly Checks",
      "Copy-Paste Detection",
      "EXIF Metadata Review",
    ],
    dashboardAlt: "Document Forgery Detection Dashboard",
  },
  whatCanYouDo: {
    heading: "What Can You Do with Document Forgery Detection?",
    subheading:
      "Identify image manipulation, check text/font consistency, detect cloned elements, review EXIF metadata and generate forensic findings.",
    cards: [
      {
        title: "Identify Image Manipulation",
        desc: "Analyse documents for signs of localised editing or image alteration.",
      },
      {
        title: "Check Text and Font Consistency",
        desc: "Identify unusual font, spacing or alignment patterns.",
      },
      {
        title: "Detect Cloned Elements",
        desc: "Flag possible duplicated signatures, stamps or document sections.",
      },
      {
        title: "Review Image Metadata",
        desc: "Examine available EXIF information and editing-software indicators.",
      },
      {
        title: "Generate Forensic Findings",
        desc: "Return available analysis results to support document review.",
      },
    ],
  },
  capabilities: {
    heading: "Key Features & Capabilities",
    subheading:
      "Analyse visual, typography, cloning and EXIF metadata indicators across submitted identity and financial documents.",
    leftTitle: "Visual & Typography Forensics",
    leftSubtitle: "Pixel manipulation, font anomalies and copy-paste cloning checks.",
    leftItems: [
      "Pixel-Level Analysis: Identify visual inconsistencies, blur patterns and possible image edits",
      "Font and Text Analysis: Check for differences in character size, alignment and typography",
      "Copy-Paste Detection: Identify possible duplicated or cloned document elements",
    ],
    rightTitle: "Metadata & Forensic Indicators",
    rightSubtitle: "EXIF signatures, document classification and structured review output.",
    rightItems: [
      "EXIF Metadata Review: Analyse available image metadata and software signatures",
      "Document Classification: Identify supported document categories",
      "Forgery Indicators: Return available tampering flags or risk indicators",
      "Forensic Review Data: Provide structured findings to support further investigation",
    ],
  },
  connect: {
    heading: "Integration & Compatibility",
    blueBoxText:
      "Digital onboarding depends on documents submitted by applicants, customers, employees and business partners. Document forgery detection adds an analytical layer to help identify suspicious visual and metadata patterns for further review.",
    integrateHeading: "Can Be Considered for Integration With:",
    integrationOptions: [
      "Digital KYC and onboarding platforms",
      "Banks and NBFCs",
      "Fintech applications",
      "Insurance onboarding systems",
      "Employee background verification platforms",
      "Loan processing systems",
      "Document management and compliance applications",
    ],
    workflowsHeading: "Common Use Cases",
    workflows: [
      {
        title: "KYC Document Review & Loan Applications",
        desc: "Analyse submitted identity documents during onboarding and check supporting documents submitted by borrowers.",
      },
      {
        title: "Insurance Verification & Employee BGV",
        desc: "Review documents provided during policy onboarding or claims and assess identity and supporting BGV documents.",
      },
      {
        title: "Financial Document Review & Merchant Onboarding",
        desc: "Analyse supported bank statements and salary slips and add document analysis to business verification workflows.",
      },
    ],
  },
  howItWorks: {
    heading: "How the Document Forgery Detection API Works",
    steps: [
      {
        id: 1,
        title: "Submit the Document",
        desc: "Provide the supported document image or file using the configured request method.",
      },
      {
        id: 2,
        title: "Start the Analysis",
        desc: "Send the request through the authenticated API.",
      },
      {
        id: 3,
        title: "Analyse Document Features",
        desc: "The system examines supported visual, text and metadata indicators.",
      },
      {
        id: 4,
        title: "Receive the Findings",
        desc: "Retrieve available forgery indicators and analysis results.",
      },
      {
        id: 5,
        title: "Review the Document",
        desc: "Use the findings to decide whether additional verification or manual review is required.",
      },
    ],
  },
  whyMatters: {
    heading: "Why Document Forgery Detection Matters",
    paragraphs: [
      "Digital onboarding depends on documents submitted by applicants, customers, employees and business partners. Edited images, altered details or copied document elements can make it difficult to assess whether a submitted file is reliable.",
      "Document forgery detection adds a layer of document analysis to the verification process.",
      "It helps identify suspicious visual and metadata patterns so that potentially manipulated documents can be sent for further review.",
    ],
    bullets: [
      "Flagged results indicate that further review may be required",
      "Combine visual, typography, cloning and EXIF metadata analysis",
      "Reduce dependence on visual inspection alone",
    ],
    bottomTag: "API Integration Requirements",
    bottomTitle: "Required Inputs & Response Details",
    bottomParagraphs: [
      "Submit supported document images or files along with document category (if required), case reference and API credentials.",
      "Confirm supported image formats, file-size limits and document types with the DigitalRakshak API team.",
    ],
    comparisonTitle: "Response May Include:",
    comparisonItems: [
      "Document classification",
      "Overall forgery or risk indicator",
      "Image manipulation flags",
      "Font and alignment anomalies",
      "Copy-paste or cloning indicators",
      "EXIF, software metadata & forensic details",
    ],
  },
  keyBenefits: {
    heading: "Benefits for Businesses",
    benefits: [
      {
        title: "Document Analysis in Workflows",
        desc: "Adds document analysis directly to digital verification workflows.",
      },
      {
        title: "Identify Visual Inconsistencies",
        desc: "Helps identify suspicious edits, text overlays and visual inconsistencies.",
      },
      {
        title: "Faster Document Review",
        desc: "Supports faster triage and review of submitted KYC and financial documents.",
      },
      {
        title: "Beyond Visual Inspection",
        desc: "Reduces dependence on visual inspection alone during document verification.",
      },
      {
        title: "Structured Forensic Findings",
        desc: "Provides structured findings for internal compliance and review teams.",
      },
      {
        title: "Stronger Fraud Prevention",
        desc: "Helps strengthen document-based fraud prevention processes.",
      },
    ],
  },
  faqs: {
    subtitle: "Document Forgery Detection API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is a Document Forgery Detection API?",
        a: "It is an API that analyses submitted documents for signs of image manipulation, altered text, duplicated elements and other suspicious indicators.",
      },
      {
        q: "Q2. Which documents can be analysed?",
        a: "The staging page lists Aadhaar, PAN, Voter ID, Passport, bank statements and salary slips. Confirm the currently supported formats and document types.",
      },
      {
        q: "Q3. Can it detect edited text or fonts?",
        a: "The listed capabilities include font, alignment and text-overlay anomaly checks.",
      },
      {
        q: "Q4. Does it analyse EXIF metadata?",
        a: "The staging page describes EXIF and editing-software metadata analysis where such information is available in the submitted file.",
      },
      {
        q: "Q5. Does a flagged document always mean it is forged?",
        a: "No. A flagged result indicates that further review may be required. It should not be treated as conclusive proof of forgery on its own.",
      },
    ],
  },
  cta: {
    badge: "Document Tampering & Fraud Analysis",
    heading: "Get Started With Document Forgery Detection API",
    description:
      "Analyse submitted identity and financial documents for signs of image manipulation, altered text and suspicious metadata.",
    apiOptions: [
      "Document Forgery Detection API",
      "Pixel & EXIF Metadata Forensics",
      "Font & Text Anomaly Detection",
      "KYC & Loan Document Screening",
    ],
    endpointLabel: "POST /v1/document/forgery-detection",
    jsonComment: "Structured Document Forgery Analysis Response",
    jsonFields: [
      { key: "documentClassification", value: "KYC_OR_FINANCIAL_DOC", type: "string" },
      { key: "riskIndicator", value: "LOW_RISK", type: "success" },
      { key: "imageManipulationFlag", value: "FALSE", type: "string" },
      { key: "fontAlignmentAnomaly", value: "NONE_DETECTED", type: "string" },
      { key: "exifMetadataReviewed", value: "TRUE", type: "success" },
    ],
    terminalTitle: "DigitalRakshak Document Forgery Detection API",
    footerNote: "Confirm supported formats, file-size limits and document types with the API team",
  },
};

export default function DocumentForgeryDetectionPage() {
  return <ApiProductPage content={content} />;
}
