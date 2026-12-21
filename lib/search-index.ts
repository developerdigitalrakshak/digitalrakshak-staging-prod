export interface SearchItem {
  id: string
  title: string
  description: string
  href: string
  category: 'Services' | 'Products' | 'Industries' | 'Resources' | 'Company' | 'Legal'
  keywords: string[]
}

export const SITE_SEARCH_INDEX: SearchItem[] = [
  // Services & Solutions - Identity & KYC
  {
    id: 'identity-ekyc',
    title: 'Identity & e-KYC Data Stack',
    description: 'Complete digital identity verification, Aadhaar, PAN, Passport, Voter ID and Digi-Locker access.',
    href: '/identity-ekyc',
    category: 'Services',
    keywords: ['kyc', 'ekyc', 'identity', 'aadhaar', 'pan', 'passport', 'voter id', 'digilocker', 'onboarding']
  },
  {
    id: 'kyc-ocr-plus-api',
    title: 'KYC OCR Plus API',
    description: 'Extract KYC document information, Aadhaar data extraction, and structured information retrieval.',
    href: '/kyc-ocr-plus-api',
    category: 'Services',
    keywords: ['kyc ocr api', 'kyc ocr plus api', 'aadhaar ocr api', 'document ocr api', 'kyc data extraction', 'identity document ocr']
  },
  {
    id: 'email-and-mobile-verification',
    title: 'Email & Mobile Verification',
    description: 'Instant channel verification, OTP validation, email fraud checks, and mobile revocation status.',
    href: '/email-and-mobile-verification',
    category: 'Services',
    keywords: ['email', 'mobile', 'otp', 'verification', 'fraud', 'mnrl', 'phone']
  },
  {
    id: 'mobile-verification-with-otp-api',
    title: 'Mobile Verification with OTP API',
    description: 'Generate OTPs for mobile number verification with DigitalRakshak\'s Mobile Verification API.',
    href: '/mobile-verification-with-otp-api',
    category: 'Services',
    keywords: ['mobile verification with otp api', 'mobile number verification api', 'otp verification api', 'mobile otp authentication api', 'phone number verification api', 'otp generation api', 'mobile number authentication', 'otp-based mobile verification']
  },
  {
    id: 'mobile-silent-verification-api',
    title: 'Mobile Silent Verification API',
    description: 'Verify mobile numbers and access subscriber details with DigitalRakshak\'s Mobile Silent Verification API for seamless business workflows.',
    href: '/mobile-silent-verification-api',
    category: 'Services',
    keywords: ['mobile silent verification api', 'mobile number verification api', 'mobile silent verification', 'mobile kyc api', 'mobile number validation api', 'subscriber verification api', 'telecom operator verification', 'mobile number portability check']
  },
  {
    id: 'e-stamp-and-e-sign',
    title: 'e-Stamp & e-Sign Digital Signatures',
    description: 'Legal digital signatures, Aadhaar e-sign, state e-stamping, agreement execution and document workflows.',
    href: '/e-stamp-and-e-sign',
    category: 'Services',
    keywords: ['esign', 'estamp', 'stamp', 'sign', 'signature', 'legal', 'document', 'aadhaar sign', 'contract']
  },
  {
    id: 'uan-validation',
    title: 'UAN & EPFO Verification',
    description: 'Universal Account Number (UAN) validation, EPFO employment verification, and PF history check.',
    href: '/uan-validation',
    category: 'Services',
    keywords: ['uan', 'epfo', 'pf', 'employment', 'salary', 'hr', 'work', 'verification']
  },
  {
    id: 'geo-fencing',
    title: 'Geo Fencing & Location Intelligence',
    description: 'Geographic boundary verification, location compliance, and live GPS perimeter validation.',
    href: '/geo-fencing',
    category: 'Services',
    keywords: ['geo', 'geofencing', 'location', 'gps', 'perimeter', 'tracking', 'map']
  },
  {
    id: 'reverse-geocode-api',
    title: 'Reverse Geocode API',
    description: 'Convert latitude and longitude into structured address details with DigitalRakshak\'s Reverse Geocode API. Integrate location lookup into your applications.',
    href: '/reverse-geocode-api',
    category: 'Services',
    keywords: ['reverse', 'geocode', 'reverse geocode api', 'coordinates', 'latitude', 'longitude', 'address', 'gps', 'location']
  },
  {
    id: 'business-verification',
    title: 'Business & Merchant Verification',
    description: 'GSTIN, CIN, DIN, MCA records check, Director identification, and corporate due diligence.',
    href: '/business-verification',
    category: 'Services',
    keywords: ['business', 'gstin', 'mca', 'cin', 'din', 'company', 'merchant', 'b2b', 'corporate']
  },
  {
    id: 'shop-establishment',
    title: 'Shop & Establishment License Check',
    description: 'Commercial entity registration verification across state labor databases.',
    href: '/shop-establishment',
    category: 'Services',
    keywords: ['shop', 'establishment', 'license', 'commercial', 'trade', 'labor', 'business']
  },
  {
    id: 'gst-verification-api',
    title: 'GSTIN Verification API',
    description: 'Instant real-time GSTIN lookup, taxpayer profiling, GSTR filing status, and ITC fraud prevention.',
    href: '/gst-verification-api',
    category: 'Services',
    keywords: ['gst', 'gstin', 'tax', 'verification', 'api', 'gstr1', 'gstr3b', 'itc', 'taxpayer', 'invoice', 'b2b']
  },
  {
    id: 'bank-account-verification',
    title: 'Bank Account Verification API',
    description: 'Instant bank account validation, penny drop name match, IFSC verification, and payout bounce prevention.',
    href: '/bank-account-verification',
    category: 'Services',
    keywords: ['bank', 'account', 'verification', 'penny drop', 'ifsc', 'imps', 'neft', 'payout', 'beneficiary', 'name match', 'banking']
  },
  {
    id: 'ip-quality-check',
    title: 'IP Quality Check API',
    description: 'Real-time IP reputation scoring, VPN/Proxy/Tor detection, geolocation intelligence, and bot risk score.',
    href: '/ip-quality-check',
    category: 'Services',
    keywords: ['ip', 'proxy', 'vpn', 'tor', 'bot', 'reputation', 'security', 'geolocation', 'fraud', 'risk', 'ip quality']
  },
  {
    id: 'epfo-establishment-search',
    title: 'EPFO Establishment Search API',
    description: 'Real-time EPFO establishment ID lookup, PF active status, ECR filing history, and employer verification.',
    href: '/epfo-establishment-search',
    category: 'Services',
    keywords: ['epfo', 'pf', 'establishment', 'employer', 'ecr', 'provident fund', 'bgv', 'compliance', 'search', 'verification']
  },
  {
    id: 'passport-verification-api',
    title: 'Passport Verification API',
    description: 'Integrate Passport Verification API to submit applicant details and retrieve available passport application information for KYC workflows.',
    href: '/passport-verification-api',
    category: 'Services',
    keywords: ['passport verification api', 'passport verification services', 'passport data verification', 'passport kyc api', 'passport details verification', 'digital passport verification']
  },
  {
    id: 'voter-id-verification',
    title: 'Voter ID Verification API',
    description: 'Real-time EPIC voter ID lookup, ECI electoral roll search, voter name, age, gender, assembly constituency, and state.',
    href: '/voter-id-verification',
    category: 'Services',
    keywords: ['voter', 'epic', 'voter id', 'eci', 'election', 'constituency', 'kyc', 'identity', 'verification', 'address', 'age']
  },
  {
    id: 'driving-licence-verification',
    title: 'Driving License (DL) Verification API',
    description: 'Real-time Driving License validation, vehicle class endorsements, expiry date, RTO jurisdiction, and Sarathi database lookup.',
    href: '/driving-licence-verification',
    category: 'Services',
    keywords: ['dl', 'driving license', 'parivahan', 'sarathi', 'rto', 'vehicle', 'driver', 'kyc', 'verification', 'lmv', 'hmv']
  },
  {
    id: 'vehicle-rc-verification',
    title: 'Vehicle RC Verification API',
    description: 'Real-time vehicle Registration Certificate (RC) lookup, owner details, insurance validity, PUCC, and chassis/engine numbers.',
    href: '/vehicle-rc-verification',
    category: 'Services',
    keywords: ['rc', 'vehicle', 'registration', 'vahan', 'parivahan', 'chassis', 'engine', 'insurance', 'pucc', 'rto', 'car', 'bike']
  },
  {
    id: 'fastag-verification',
    title: 'FASTag Verification API',
    description: 'Real-time FASTag account lookup, Tag ID verification, active/blacklist status, issuing bank, and vehicle VRN match.',
    href: '/fastag-verification',
    category: 'Services',
    keywords: ['fastag', 'toll', 'npci', 'netc', 'tag id', 'vrn', 'vehicle', 'bank', 'blacklist', 'fleet', 'verification']
  },
  {
    id: 'ifsc-check',
    title: 'IFSC Code Verification API',
    description: 'Real-time IFSC code lookup, bank branch details, MICR code, NEFT/IMPS/RTGS transfer capability, and RBI directory sync.',
    href: '/ifsc-check',
    category: 'Services',
    keywords: ['ifsc', 'bank', 'branch', 'micr', 'neft', 'imps', 'rtgs', 'upi', 'rbi', 'payout', 'verification']
  },
  {
    id: 'itr-verification',
    title: 'Income Tax Return (ITR) Verification API',
    description: 'Real-time ITR filing verification, gross income, taxable income, acknowledgment number, assessment year, and ITD portal sync.',
    href: '/itr-verification',
    category: 'Services',
    keywords: ['itr', 'income tax', 'tax return', 'gross income', 'acknowledgment', 'pan', 'itd', 'financial', 'kyc', 'underwriting']
  },
  {
    id: 'msme-udyam-verification',
    title: 'MSME / Udyam Registration Verification API',
    description: 'Real-time Udyam Registration Number (URN) lookup without OTP, enterprise category (Micro/Small/Medium), DIC, and NIC activity.',
    href: '/msme-udyam-verification',
    category: 'Services',
    keywords: ['msme', 'udyam', 'urn', 'enterprise', 'micro', 'small', 'medium', 'vendor', 'psl', 'dic', 'nic', 'business']
  },
  {
    id: 'tan-verification',
    title: 'TAN Verification API',
    description: 'Real-time Tax Deduction Account Number (TAN) lookup, deductor legal entity name, AO code jurisdiction, and TDS compliance.',
    href: '/tan-verification',
    category: 'Services',
    keywords: ['tan', 'tax deduction', 'deductor', 'ao code', 'tds', 'income tax', 'itd', 'compliance', 'vendor', 'business']
  },
  {
    id: 'mnrl-check-api',
    title: 'MNRL Check API',
    description: 'Integrate DigitalRakshak\'s MNRL Check API to submit mobile numbers for Mobile Number Revocation List checking in your business applications.',
    href: '/mnrl-check-api',
    category: 'Services',
    keywords: ['mnrl', 'mnrl check api', 'mobile number revocation list api', 'mobile number check api', 'mobile verification api', 'telecom', 'jio', 'airtel', 'vi']
  },
  {
    id: 'negative-due-diligence',
    title: 'Negative Due Diligence & Media Check API',
    description: 'Real-time adverse media screening, global sanctions, PEP watchlists, court litigation records, and RBI defaulter checks.',
    href: '/negative-due-diligence',
    category: 'Services',
    keywords: ['negative media', 'due diligence', 'sanctions', 'pep', 'interpol', 'adverse news', 'court', 'aml', 'kyc', 'defaulter']
  },
  {
    id: 'document-forgery-detection',
    title: 'Document Forgery Detection API',
    description: 'AI-powered document tampering check, image manipulation detection, font & text alignment analysis, and EXIF metadata audit.',
    href: '/document-forgery-detection',
    category: 'Services',
    keywords: ['forgery', 'tampering', 'photoshop', 'manipulation', 'fake document', 'exif', 'font', 'cloning', 'kyc', 'fraud']
  },
  {
    id: 'vehicle-reverse-rc',
    title: 'Vehicle Reverse RC Verification API',
    description: 'Real-time reverse vehicle lookup by owner name, mobile number, chassis, or engine number to discover all linked vehicles.',
    href: '/vehicle-reverse-rc',
    category: 'Services',
    keywords: ['reverse rc', 'vehicle', 'vahan', 'owner search', 'chassis', 'engine', 'fleet', 'repossession', 'rc lookup', 'car']
  },
  {
    id: 'hybrid-bank-account-verification',
    title: 'Hybrid Bank Account Verification API',
    description: 'Intelligent multi-mode bank account verification combining Penny Drop, Penny-Less, and UPI failover for 100% success rate.',
    href: '/hybrid-bank-account-verification',
    category: 'Services',
    keywords: ['hybrid bank account', 'bank verification', 'penny drop', 'penny-less', 'upi', 'imps', 'beneficiary', 'payout', 'failover']
  },
  {
    id: 'itr-fetch',
    title: 'ITR Fetch API',
    description: 'Real-time Income Tax Return (ITR) financial data retrieval, income computation breakdown, Form 26AS/AIS summaries, and ITD sync.',
    href: '/itr-fetch',
    category: 'Services',
    keywords: ['itr fetch', 'income tax fetch', 'tax data retrieval', 'form 26as', 'ais', 'gross income', 'deductions', 'pan', 'underwriting']
  },
  {
    id: 'experian-credit-bureau',
    title: 'Experian Credit Bureau API',
    description: 'Real-time Experian credit score retrieval, commercial credit risk rank, active loan accounts, DPD delinquency, and bureau credit reports.',
    href: '/experian-credit-bureau',
    category: 'Services',
    keywords: ['experian', 'credit bureau', 'credit score', 'cmr rank', 'cibil', 'dpd', 'delinquency', 'credit report', 'underwriting', 'loan']
  },
  {
    id: 'roc-director-search',
    title: 'ROC Director Search API',
    description: 'Real-time DIN lookup, director associated companies, MCA directorship history, appointment dates, and Section 164 disqualification check.',
    href: '/roc-director-search',
    category: 'Services',
    keywords: ['roc director', 'din', 'mca', 'directorship', 'company director', 'llp partner', 'disqualification', 'corporate governance', 'compliance']
  },
  {
    id: 'ai-services',
    title: 'AI & Machine Learning Services',
    description: 'Face matching, anti-spoofing liveness check, document classification, and AI fraud prevention.',
    href: '/ai-services',
    category: 'Services',
    keywords: ['ai', 'ml', 'liveness', 'face match', 'biometric', 'fraud', 'artificial intelligence']
  },
  {
    id: 'web-application-development',
    title: 'Web Application & Platform Development',
    description: 'Custom secure web development, API integration, and cloud architecture implementation.',
    href: '/web-application-development',
    category: 'Services',
    keywords: ['web', 'app', 'development', 'software', 'api', 'cloud', 'engineering']
  },

  // Specialized Background Verification Services
  {
    id: 'court-police-verification',
    title: 'Court & Police Verification Services | Background Checks',
    description: 'Support informed hiring decisions with structured court record checks and police verification. Manage candidate verification requests through an organised workflow.',
    href: '/court-police-verification',
    category: 'Services',
    keywords: ['court & police verification', 'court record check', 'police verification', 'court record verification', 'criminal record check india', 'police background verification', 'employee police verification', 'bgv']
  },
  {
    id: 'social-media-screening',
    title: 'Social Media Screening Services | Candidate Background Checks',
    description: 'Make informed hiring decisions with structured social media screening. Review relevant publicly available candidate information through an organised screening process.',
    href: '/social-media-screening',
    category: 'Services',
    keywords: ['social media screening', 'social media background check', 'social media verification', 'candidate social media screening', 'online presence screening', 'digital footprint screening', 'employee social media check', 'bgv']
  },
  {
    id: 'moonlighting-itr-verification',
    title: 'Moonlighting & Dual Employment Screening',
    description: 'Gain better visibility into potential overlapping employment through UAN and Form 26AS-based screening. Make informed workforce decisions with a structured approach to employment verification.',
    href: '/moonlighting-itr-verification',
    category: 'Services',
    keywords: ['moonlighting', 'dual employment screening', 'uan screening', 'form 26as verification', 'epfo', 'bgv']
  },
  {
    id: 'live-ekyc-verification',
    title: 'Live e-KYC Verification Services | Digital Identity Checks',
    description: 'Simplify identity checks with live e-KYC verification. Manage digital identity verification requests and monitor verification progress through one platform.',
    href: '/live-ekyc-verification',
    category: 'Services',
    keywords: ['live e-kyc verification', 'digital kyc verification', 'online identity verification', 'live identity verification', 'electronic know your customer', 'digital identity verification services', 'bgv']
  },
  {
    id: 'income-tax-return-verification',
    title: 'ITR Verification Services | Income Tax Return Verification',
    description: 'Verify submitted Income Tax Return information through a structured ITR verification process. Review income details and manage verification requests efficiently.',
    href: '/income-tax-return-verification',
    category: 'Services',
    keywords: ['itr verification', 'income tax return verification', 'itr document verification', 'income verification', 'financial background verification', 'bgv']
  },
  {
    id: 'employee-background-verification',
    title: 'Employee Background Verification Services | DigitalRakshak',
    description: 'Simplify employee background verification with ID, address and employment checks. Manage candidate screening through a structured verification workflow.',
    href: '/employee-background-verification',
    category: 'Services',
    keywords: ['employee background verification', 'employee verification', 'employee id verification', 'address verification', 'employment verification', 'bgv']
  },
  {
    id: 'credit-history-verification',
    title: 'Credit History Verification Services | Credit Checks',
    description: 'Review individual credit history information through a structured credit verification process. Manage credit checks and access relevant financial insights.',
    href: '/credit-history-verification',
    category: 'Services',
    keywords: ['credit history verification', 'credit history check', 'credit background verification', 'credit profile verification', 'financial background check', 'bgv', 'credit']
  },
  {
    id: 'education-academic-verification',
    title: 'Education Verification Services | Academic Background Checks',
    description: 'Verify candidate academic qualifications with structured education verification for 10th, 12th, UG and PG credentials. Manage education checks through one platform.',
    href: '/education-academic-verification',
    category: 'Services',
    keywords: ['education verification', 'education background verification', 'academic verification', 'education background check', '10th certificate verification', '12th certificate verification', 'degree verification', 'ug verification', 'pg verification', 'bgv']
  },
  // {
  //   id: 'criminal-record-check',
  //   title: 'National Criminal & Court Record Check',
  //   description: 'Screening against e-Courts, criminal databases, police records, magistrate courts, and litigation data.',
  //   href: '/services/criminal-record-check',
  //   category: 'Services',
  //   keywords: ['criminal', 'court', 'litigation', 'police', 'efir', 'law', 'background', 'check', 'record', 'net']
  // },
  // {
  //   id: 'efir-check',
  //   title: 'e-FIR & Police Record Verification',
  //   description: 'Instant verification of police FIR status, active warrants, and state criminal database matches.',
  //   href: '/services/efir-check',
  //   category: 'Services',
  //   keywords: ['efir', 'fir', 'police', 'crime', 'warrant', 'investigation', 'legal']
  // },
  // {
  //   id: 'global-database-check',
  //   title: 'Global Database & Negative Media Screening',
  //   description: 'Screening against international sanctions, Interpol lists, PEP (Politically Exposed Persons), and negative media.',
  //   href: '/services/global-database-check',
  //   category: 'Services',
  //   keywords: ['global', 'sanctions', 'pep', 'interpol', 'negative media', 'compliance', 'aml']
  // },
  // {
  //   id: 'employment-verification',
  //   title: 'Employment & Work History Verification',
  //   description: 'Past employer background check, designation, tenure, HR verification, and salary slip validation.',
  //   href: '/services/employment-verification',
  //   category: 'Services',
  //   keywords: ['employment', 'work', 'job', 'hr', 'history', 'experience', 'verification']
  // },
  // {
  //   id: 'education-verification',
  //   title: 'Educational Qualification Verification',
  //   description: 'Verification of university degrees, college diplomas, marksheets, and board certificates.',
  //   href: '/services/education-verification',
  //   category: 'Services',
  //   keywords: ['education', 'degree', 'university', 'college', 'certificate', 'student', 'qualification']
  // },

  // Industries
  // {
  //   id: 'ind-banks',
  //   title: 'Banking & Financial Institutions',
  //   description: 'KYC, AML, loan onboarding, account opening, and regulatory compliance for banks.',
  //   href: '/industries/banks',
  //   category: 'Industries',
  //   keywords: ['bank', 'banking', 'finance', 'financial', 'loans', 'credit', 'compliance', 'rbi']
  // },
  // {
  //   id: 'ind-nbfcs',
  //   title: 'NBFCs & Microfinance',
  //   description: 'Digital lending onboarding, instant identity verification, and credit risk assessment.',
  //   href: '/industries/nbfcs',
  //   category: 'Industries',
  //   keywords: ['nbfc', 'lending', 'microfinance', 'loans', 'credit', 'fintech']
  // },
  // {
  //   id: 'ind-insurance',
  //   title: 'Insurance Industry Solutions',
  //   description: 'Claims verification, policyholder KYC, agent onboarding, and fraud mitigation.',
  //   href: '/industries/insurance',
  //   category: 'Industries',
  //   keywords: ['insurance', 'policy', 'claims', 'underwriting', 'agent', 'health insurance']
  // },
  // {
  //   id: 'ind-crypto',
  //   title: 'Crypto & Digital Assets Compliance',
  //   description: 'Travel rule compliance, FIU-IND reporting, crypto exchange KYC, and wallet risk screening.',
  //   href: '/industries/crypto',
  //   category: 'Industries',
  //   keywords: ['crypto', 'bitcoin', 'web3', 'exchange', 'fiu', 'travel rule', 'digital asset']
  // },
  // {
  //   id: 'ind-gaming',
  //   title: 'Online Gaming & Real Money Play',
  //   description: 'Age verification, PAN validation, TDS compliance, and player identity checks.',
  //   href: '/industries/gaming',
  //   category: 'Industries',
  //   keywords: ['gaming', 'real money', 'game', 'age verification', 'tds', 'player', 'esports']
  // },
  // {
  //   id: 'ind-logistics',
  //   title: 'Logistics & E-Commerce Delivery',
  //   description: 'Delivery partner onboarding, driver RC/DL check, and location tracking.',
  //   href: '/industries/logistics-ecommerce',
  //   category: 'Industries',
  //   keywords: ['logistics', 'ecommerce', 'delivery', 'driver', 'vehicle', 'rc', 'dl']
  // },

  // Company & Resources
  {
    id: 'about',
    title: 'About DigitalRakshak',
    description: 'Learn about our mission, leadership, security standards, and identity verification infrastructure.',
    href: '/resources/about-us',
    category: 'Company',
    keywords: ['about', 'company', 'mission', 'team', 'digitalrakshak', 'security', 'who we are']
  },
  {
    id: 'careers',
    title: 'Careers at DigitalRakshak',
    description: 'Build the future of digital trust. Explore engineering, product, infrastructure, compliance, and growth positions.',
    href: '/resources/glossary',
    category: 'Company',
    keywords: ['career', 'careers', 'jobs', 'hiring', 'work', 'engineering', 'openings', 'employment']
  },
  {
    id: 'blog',
    title: 'DigitalRakshak Blog & Research',
    description: 'Insights on verification, compliance, data privacy laws, fraud trends, and developer blueprints.',
    href: '/resources/blog',
    category: 'Resources',
    keywords: ['blog', 'articles', 'insights', 'research', 'blueprints', 'compliance', 'news']
  },
  {
    id: 'contact',
    title: 'Contact Us & Sales Enquiries',
    description: 'Get in touch with our security experts, request API keys, schedule a product demo, or talk to support.',
    href: '/contact',
    category: 'Company',
    keywords: ['contact', 'support', 'help', 'sales', 'demo', 'email', 'phone', 'address']
  },
  {
    id: 'pricing',
    title: 'Pricing & Subscription Plans',
    description: 'Flexible pay-as-you-go pricing, enterprise API plans, and custom identity stack packages.',
    href: '/pricing',
    category: 'Company',
    keywords: ['pricing', 'plans', 'cost', 'subscription', 'api price', 'enterprise']
  },
  {
    id: 'community',
    title: 'Developer Community & Documentation',
    description: 'API documentation, developer forums, integration SDKs, code snippets, and guides.',
    href: '/community',
    category: 'Resources',
    keywords: ['community', 'docs', 'developer', 'api', 'sdk', 'code', 'documentation', 'net']
  },

  // Legal & Compliance Policies
  {
    id: 'privacy-policy',
    title: 'Privacy Policy',
    description: 'Our data protection principles, privacy guidelines, and how we handle user data.',
    href: '/privacy-policy',
    category: 'Legal',
    keywords: ['privacy', 'policy', 'data protection', 'gdpr', 'dpdp', 'security']
  },
  {
    id: 'terms-and-conditions',
    title: 'Terms & Conditions',
    description: 'Terms of service, usage agreement, API service level agreement (SLA), and user terms.',
    href: '/terms-and-conditions',
    category: 'Legal',
    keywords: ['terms', 'conditions', 'terms of service', 'legal', 'agreement', 'sla']
  },
  {
    id: 'consumer-grievance',
    title: 'Consumer Grievance Redressal Policy',
    description: 'Nodal officer details, grievance handling workflow, and dispute resolution policy.',
    href: '/consumer-grievance-redressal-policy',
    category: 'Legal',
    keywords: ['grievance', 'consumer', 'nodal officer', 'complaint', 'redressal']
  },
  {
    id: 'responsible-disclosure',
    title: 'Responsible Vulnerability Disclosure',
    description: 'Report security vulnerabilities, bug bounty policy, and security response protocol.',
    href: '/responsible-disclosure',
    category: 'Legal',
    keywords: ['security', 'vulnerability', 'disclosure', 'bug bounty', 'report', 'exploit']
  }
]

export function searchSite(query: string): SearchItem[] {
  const normalizedQuery = query.trim().toLowerCase()
  if (!normalizedQuery) return []

  const queryTokens = normalizedQuery.split(/\s+/).filter(Boolean)
  const singularQuery = normalizedQuery.endsWith("s") && normalizedQuery.length > 3
    ? normalizedQuery.slice(0, -1)
    : normalizedQuery

  return SITE_SEARCH_INDEX.filter((item) => {
    const title = item.title.toLowerCase()
    const desc = item.description.toLowerCase()
    const cat = item.category.toLowerCase()
    const keywords = item.keywords.map((k) => k.toLowerCase())

    // Direct substring match on full query or singular form
    if (
      title.includes(normalizedQuery) ||
      desc.includes(normalizedQuery) ||
      cat.includes(normalizedQuery) ||
      (singularQuery !== normalizedQuery && (title.includes(singularQuery) || desc.includes(singularQuery)))
    ) {
      return true
    }

    // Match keywords (both exact and stem)
    if (
      keywords.some(
        (k) =>
          k.includes(normalizedQuery) ||
          normalizedQuery.includes(k) ||
          (singularQuery !== normalizedQuery && (k.includes(singularQuery) || singularQuery.includes(k)))
      )
    ) {
      return true
    }

    // Token match: check if all query tokens are covered by title, desc, or keywords
    return queryTokens.every((token) => {
      const singularToken = token.endsWith("s") && token.length > 3 ? token.slice(0, -1) : token
      return (
        title.includes(token) ||
        desc.includes(token) ||
        cat.includes(token) ||
        (singularToken !== token && (title.includes(singularToken) || desc.includes(singularToken))) ||
        keywords.some(
          (k) =>
            k.includes(token) ||
            token.includes(k) ||
            (singularToken !== token && (k.includes(singularToken) || singularToken.includes(k)))
        )
      )
    })
  })
}
