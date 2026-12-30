import ApiProductPage, { type ApiProductContent } from "@/components/api/ApiProductPage";

const content: ApiProductContent = {
  slug: "ip-quality-check",
  seo: {
    name: "IP Quality Check API",
    description:
      "Assess IP reputation, identify VPN and proxy connections, and review network risk indicators to help protect your applications from suspicious online activity.",
    keywords: [
      "IP Quality Check API",
      "IP reputation API",
      "VPN proxy detection API",
      "Tor detection API",
      "IP geolocation API",
      "fraud risk analysis API",
    ],
  },
  hero: {
    eyebrow: "IP Intelligence & Digital Fraud Prevention",
    h1: "IP Quality Check API",
    subheading: "IP Reputation & Fraud Risk Analysis",
    paragraph:
      "Assess IP reputation, identify VPN and proxy connections, and review network risk indicators to help protect your applications from suspicious online activity.",
    highlights: [
      "IP Reputation Score",
      "VPN & Proxy Detection",
      "Tor Exit Node Detection",
      "ISP, ASN & Geolocation",
    ],
    dashboardAlt: "IP Quality Check API Dashboard",
  },
  whatCanYouDo: {
    heading: "What Can You Do with IP Quality Check?",
    subheading:
      "Assess IP reputation, detect VPN/proxy/Tor connections, review geolocation and ISP details, and support account security.",
    cards: [
      {
        title: "Check IP Reputation",
        desc: "Assess the available risk information associated with an IP address.",
      },
      {
        title: "Detect VPN and Proxy Use",
        desc: "Identify supported VPN, proxy and Tor indicators.",
      },
      {
        title: "Review IP Location",
        desc: "Retrieve available country, region, city and network information.",
      },
      {
        title: "Identify Automated Traffic",
        desc: "Use available risk indicators to assess potentially abusive traffic.",
      },
      {
        title: "Support Account Security",
        desc: "Add IP intelligence to login, registration and transaction monitoring.",
      },
    ],
  },
  capabilities: {
    heading: "Key Features & Capabilities",
    subheading:
      "Retrieve IP reputation scores, anonymiser flags, geolocation, ISP/ASN info, connection type and bot/abuse indicators.",
    leftTitle: "Risk, Anonymiser & Bot Signals",
    leftSubtitle: "Reputation scoring, VPN/proxy/Tor detection and traffic abuse indicators.",
    leftItems: [
      "IP Reputation Score: Return a risk score where supported",
      "VPN and Proxy Detection: Identify supported anonymising network connections",
      "Tor Detection: Flag IP addresses associated with Tor exit nodes where available",
      "Bot and Abuse Indicators: Provide signals that can support automated traffic assessment",
    ],
    rightTitle: "Network & Geolocation Details",
    rightSubtitle: "Location attributes, ISP/ASN lookup and connection classification.",
    rightItems: [
      "Geolocation Information: Retrieve country, state, city and geographic details",
      "ISP and ASN Lookup: Identify available internet service provider and autonomous system info",
      "Connection Type: Classify supported residential, corporate, wireless or data-centre connections",
      "Hostname & Reverse DNS: Available where supported by the network response",
    ],
  },
  connect: {
    heading: "Integration & Compatibility",
    blueBoxText:
      "Every online interaction creates network signals that help businesses assess the risk of a login, registration or transaction. DigitalRakshak's IP Quality Check API adds network intelligence to your existing security and fraud prevention systems.",
    integrateHeading: "Can Be Integrated With:",
    integrationOptions: [
      "Banking and fintech applications",
      "E-commerce and marketplace platforms",
      "Login and authentication systems",
      "Online gaming and digital platforms",
      "Payment and transaction systems",
      "Customer registration workflows",
      "Fraud prevention and security tools",
    ],
    workflowsHeading: "Common Use Cases",
    workflows: [
      {
        title: "Account Registration & Login Security",
        desc: "Review IP reputation during new account creation and identify suspicious network changes or anonymised connections.",
      },
      {
        title: "Payment Risk & Multi-Account Detection",
        desc: "Add IP signals to transaction monitoring and support investigations into suspicious account creation patterns.",
      },
      {
        title: "Bot, Abuse & Digital Platform Security",
        desc: "Assess traffic associated with automated activity and add IP intelligence to application and API protection workflows.",
      },
    ],
  },
  howItWorks: {
    heading: "How the IP Quality Check API Works",
    steps: [
      {
        id: 1,
        title: "Capture the IP Address",
        desc: "Obtain the visitor or user IP address through your application.",
      },
      {
        id: 2,
        title: "Submit the Request",
        desc: "Send the IP address to the API using the supported authentication method.",
      },
      {
        id: 3,
        title: "Analyse Network Signals",
        desc: "The service checks available reputation, anonymiser and geolocation information.",
      },
      {
        id: 4,
        title: "Receive the Result",
        desc: "Retrieve the available risk score and network indicators.",
      },
      {
        id: 5,
        title: "Apply Your Rules",
        desc: "Use the response in your login, registration or transaction risk workflow.",
      },
    ],
  },
  whyMatters: {
    heading: "Why IP Quality Checks Matter",
    paragraphs: [
      "Every online interaction creates network signals that can help businesses assess the risk of a login, registration or transaction.",
      "Suspicious IP addresses, anonymising services and automated traffic may be associated with account abuse, fake registrations or attempts to bypass platform controls.",
      "An IP quality check helps businesses examine these signals before deciding how to handle a session or request, adding useful context to existing fraud prevention and account security systems.",
    ],
    bullets: [
      "Detect VPN, proxy and Tor exit node connections",
      "Evaluate IP reputation scores and bot/abuse indicators",
      "Note: An IP address is a network identifier and does not independently establish identity",
    ],
    bottomTag: "API Integration Requirements",
    bottomTitle: "Primary Input & Available Response Fields",
    bottomParagraphs: [
      "The primary input is an IPv4 or IPv6 address.",
      "The response may include IP version, risk score, VPN/proxy/Tor status, connection type, ISP, ASN, hostname, reverse DNS and location details.",
    ],
    comparisonTitle: "Available Response Fields:",
    comparisonItems: [
      "IP address, version & risk score",
      "VPN, proxy & Tor indicators",
      "Connection type (residential / corporate / data-centre)",
      "ISP and ASN information",
      "Hostname and reverse DNS information",
      "Country, region, city & network risk indicators",
    ],
  },
  keyBenefits: {
    heading: "Benefits for Businesses",
    benefits: [
      {
        title: "Network Fraud Intelligence",
        desc: "Adds network intelligence directly to fraud prevention processes.",
      },
      {
        title: "Identify Risky Connections",
        desc: "Helps identify potentially risky connections before granting session access.",
      },
      {
        title: "VPN & Proxy Detection",
        desc: "Supports VPN and proxy detection workflows during onboarding and transactions.",
      },
      {
        title: "Login & Transaction Context",
        desc: "Provides additional context for login and transaction risk reviews.",
      },
      {
        title: "Spot Unusual Network Patterns",
        desc: "Helps identify unusual network patterns and automated abuse attempts.",
      },
      {
        title: "Security System Integration",
        desc: "Can be integrated easily into existing security and risk applications.",
      },
    ],
  },
  faqs: {
    subtitle: "IP Quality Check API – Frequently Asked Questions",
    items: [
      {
        q: "Q1. What is an IP Quality Check API?",
        a: "It is an API that evaluates an IP address using available reputation, network and geolocation information.",
      },
      {
        q: "Q2. Can it detect VPN and proxy connections?",
        a: "The staging page lists VPN, proxy and Tor detection among its capabilities.",
      },
      {
        q: "Q3. Can it provide IP geolocation?",
        a: "Yes. The listed output includes country, state, city, ISP and ASN information, subject to data availability.",
      },
      {
        q: "Q4. Can it help detect bots?",
        a: "It can provide risk indicators that businesses may use as part of their bot and abuse prevention workflows.",
      },
      {
        q: "Q5. Does an IP address identify a specific person?",
        a: "No. An IP address is a network identifier. It does not independently establish an individual's identity or exact physical location.",
      },
    ],
  },
  cta: {
    badge: "IP Reputation & Fraud Risk Analysis",
    heading: "Get Started With IP Quality Check API",
    description:
      "Assess IP reputation, identify VPN and proxy connections, and review network risk indicators to protect your applications.",
    apiOptions: [
      "IP Quality Check API",
      "VPN, Proxy & Tor Detection",
      "Bot & Abuse Risk Indicators",
      "ISP, ASN & Geolocation Lookup",
    ],
    endpointLabel: "POST /v1/security/ip-quality",
    jsonComment: "Structured IP Quality & Risk Analysis Response",
    jsonFields: [
      { key: "ipAddress", value: "203.0.113.45", type: "string" },
      { key: "riskScore", value: "12", type: "number" },
      { key: "vpnOrProxy", value: "FALSE", type: "success" },
      { key: "torIndicator", value: "FALSE", type: "success" },
      { key: "connectionType", value: "RESIDENTIAL", type: "string" },
      { key: "country", value: "IN", type: "string" },
    ],
    terminalTitle: "DigitalRakshak IP Quality Check API",
    footerNote: "Primary input: IPv4 or IPv6 address • Network risk & reputation signals",
  },
};

export default function IPQualityCheckPage() {
  return <ApiProductPage content={content} />;
}
