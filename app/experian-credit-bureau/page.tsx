"use client";
import { ContactPersonFields, InquiryStatus } from "@/components/inquiry-status";
import { useInquiryForm } from "@/hooks/use-inquiry-form";
import { openGlobalRegisterModal } from "@/components/register-modal-provider"

import { useState } from "react";
import {
    BarChart3,
    Building2,
    ArrowRight,
    CheckCircle2,
    Check,
    ChevronDown,
    ShieldCheck,
    Zap,
    Database,
    AlertTriangle,
    CreditCard,
    Building,
    Landmark,
    ShieldAlert,
    TrendingUp,
    Scale,
    FileText,
    Clock,
    Lock,
    Search,
    PieChart,
    Users,
} from "lucide-react";

const assetPathPrefix = "/assets";

const imgSvgRepoIconCarrier = `${assetPathPrefix}/e8dc9.svg`;
const imgFrame19 = `${assetPathPrefix}/643e6.png`;
const imgFrame20 = `${assetPathPrefix}/Frame 20.png`;
const imgFrame22 = `${assetPathPrefix}/Frame 22.png`;
const imgFrame77 = `${assetPathPrefix}/Frame 77.png`;
const imgRectangle6 = `${assetPathPrefix}/Rectangle 6.png`;
const imgRectangle7 = `${assetPathPrefix}/Rectangle 7.png`;
const imgEllipse21 = `${assetPathPrefix}/Ellipse 21.png`;
const imgEllipse19 = `${assetPathPrefix}/Ellipse 19.png`;
const imgEllipse22 = `${assetPathPrefix}/e2585.svg`;
const imgSvgRepoIconCarrier6 = `${assetPathPrefix}/52ecf.svg`;
const imgVector2 = `${assetPathPrefix}/50101.svg`;

const faqItems = [
    {
        q: "What is the Experian Credit Bureau API?",
        a: "The Experian Credit Bureau API allows authorized financial institutions and credit providers to pull official Experian credit scores, commercial risk ranks (CMR), active trade lines, repayment track records, and DPD delinquencies in real time.",
    },
    {
        q: "How is Credit Bureau pulling different from bank verification or ITR?",
        a: "Bank verification validates account ownership & IFSC details, while ITR retrieves tax filings. Experian Credit Bureau API evaluates overall creditworthiness, active loan debt, repayment history, and DPD delinquency across all financial institutions.",
    },
    {
        q: "Are both individual and commercial credit reports supported?",
        a: "Yes! Our API supports pulling individual consumer credit reports (300-900 score) as well as commercial business credit reports and CMR ranks.",
    },
    {
        q: "What is the response time and service level?",
        a: "DigitalRakshak is built for fast, automated checks. Response time depends on the data source, so ask our team about current performance and service levels for your volume.",
    },
    {
        q: "What parameters are returned in the Experian API output?",
        a: "The response includes borrower legal name, PAN, Experian credit score / CMR rank, active loan count, outstanding balance, DPD history, credit utilization ratio, and overdue flags.",
    },
    {
        q: "How do I integrate the Experian Credit Bureau API?",
        a: "Register on DigitalRakshak, obtain your production/sandbox API keys, and connect our clean REST API endpoints into your credit underwriting application within minutes.",
    },
];

/* â”€â”€ 1. HERO SECTION (Identical visual design to gst-verification-api) â”€â”€ */
function HeroSection() {
    return (
        <section className="relative min-h-0 lg:min-h-[100dvh] overflow-hidden px-[5%] lg:px-[6%] flex flex-col justify-between pt-24 sm:pt-28 lg:pt-24 pb-12 sm:pb-16">
            {/* Background Video with instant poster and gradient overlay */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="/bg-frame-poster.jpg"
                    className="w-full h-full object-cover object-bottom"
                >
                    <source src="/bg-frame.webm" type="video/webm" />
                    <source src="/bg-frame.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/40 to-black/90 lg:to-transparent" />
            </div>

            {/* Center Hero content */}
            <div className="relative z-10 flex-1 flex items-center py-4 lg:py-8">
                <div className="w-full max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-8 xl:gap-12 items-center">
                    {/* Left content */}
                    <div className="lg:col-span-5 flex flex-col justify-between text-left">
                        <div>
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-3">
                                <BarChart3 className="w-3.5 h-3.5 text-blue-300" />
                                Bureau Credit Score &amp; Risk Intelligence
                            </span>
                            <h1 className="text-white text-[clamp(28px,7vw,54px)] font-black leading-[1.1] tracking-tight">
                                Experian Credit<br />Bureau API
                            </h1>
                            <p className="text-white text-[15px] sm:text-[18px] lg:text-[22px] font-medium mt-3 sm:mt-4">
                                Instantly pull official Experian credit scores, commercial credit risk ranks, active loan accounts, repayment history, DPD delinquencies, and credit utilization for individuals and commercial entities.
                            </p>
                        </div>

                        <div className="mt-5 sm:mt-8 lg:mt-10">
                            <p className="text-white/90 text-[14px] sm:text-[16px] lg:text-[18px] font-normal leading-relaxed max-w-[540px]">
                                Evaluating credit risk requires real-time access to official bureau trade lines, Days Past Due (DPD) payment track records, active credit card balances, and commercial credit ranks (CMR) to prevent bad debt and loan default. DigitalRakshak&apos;s Experian Credit Bureau API provides direct, secure access to Experian bureau databases, delivering complete credit reports and risk scores for digital lending, BNPL credit, and commercial B2B credit approval.
                            </p>
                            <div className="flex gap-3 sm:gap-4 mt-5 sm:mt-6 items-center flex-wrap">
                                <button type="button" onClick={() => openGlobalRegisterModal()} className="bg-[#B0DAFF] hover:bg-[#76bbf8] text-[#0a1e36] font-semibold text-[14px] sm:text-[15px] px-6 sm:px-8 py-2.5 sm:py-3 rounded-[18px] shadow-[2px_2px_11.4px_0px_#00000040,_5px_-2px_8.7px_0px_#0084FF6B_inset] transition-all flex items-center gap-2 cursor-pointer">
                                    <span>Get API Access</span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                                <button type="button" onClick={() => openGlobalRegisterModal()} className="bg-white hover:bg-gray-100 text-[#0a1e36] font-semibold text-[14px] sm:text-[15px] px-6 sm:px-8 py-2.5 sm:py-3 rounded-[18px] shadow-[2px_2px_11.4px_0px_#00000040,_5px_-2px_8.7px_0px_#0084FF6B_inset] transition-all cursor-pointer">
                                    Book a Meeting
                                </button>
                            </div>

                            {/* Tag capabilities */}
                            <div className="flex items-center gap-3 sm:gap-4 mt-6 sm:mt-8 pt-4 border-t border-white/10 flex-wrap text-white/80 text-[12.5px] sm:text-[13.5px]">
                                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-[#76bbf8]" /> &lt; 300ms Latency</span>
                                <span className="flex items-center gap-1.5"><BarChart3 className="w-4 h-4 text-[#76bbf8]" /> 300-900 Consumer Score</span>
                                <span className="flex items-center gap-1.5"><Building className="w-4 h-4 text-[#76bbf8]" /> Commercial CMR Rank</span>
                                <span className="flex items-center gap-1.5"><Database className="w-4 h-4 text-[#76bbf8]" /> Direct Experian Sync</span>
                                <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-[#76bbf8]" /> Encrypted in Transit</span>
                            </div>
                        </div>
                    </div>

                    {/* Right â€“ product screenshots */}
                    <div className="lg:col-span-7 relative flex justify-center lg:justify-end items-center w-full mt-4 lg:mt-0">
                        <div className="flex items-center gap-3 sm:gap-6 md:gap-8 w-full max-w-[650px] lg:max-w-none mx-auto">
                            {/* Main card - left */}
                            <div className="flex-[326] rounded-[16px] sm:rounded-[22px] lg:rounded-[26px] overflow-hidden shadow-2xl border border-white/10 aspect-[326/354] bg-[#f2f4f7]">
                                <img
                                    alt="Experian Credit Bureau Dashboard"
                                    className="w-full h-full object-cover object-center"
                                    src={imgFrame19}
                                />
                            </div>

                            {/* Right stacked cards */}
                            <div className="flex-[175] flex flex-col justify-between self-stretch gap-2.5 sm:gap-4">
                                <div className="rounded-[12px] sm:rounded-[18px] lg:rounded-[22px] overflow-hidden shadow-2xl border border-white/10 aspect-square">
                                    <img
                                        alt="Credit Score Analytics Preview"
                                        className="w-full h-full object-cover"
                                        src={imgRectangle6}
                                    />
                                </div>
                                <div className="rounded-[12px] sm:rounded-[18px] lg:rounded-[22px] overflow-hidden shadow-2xl border border-white/10 aspect-square">
                                    <img
                                        alt="Trade Line Audit Preview"
                                        className="w-full h-full object-cover"
                                        src={imgRectangle7}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom bar indicator */}
            <div className="relative z-10 w-full flex justify-center pt-2">
                <div className="w-16 h-1 bg-white/20 rounded-full" />
            </div>
        </section>
    );
}

/* â”€â”€ 2. WHAT CAN YOU DO SECTION â”€â”€ */
function FeatureCard({
    icon,
    title,
    desc,
}: {
    icon: string;
    title: string;
    desc: string;
}) {
    return (
        <div className="relative w-full max-w-[235px] mt-6 mx-auto flex-shrink-0 flex flex-col justify-start transition-transform duration-300 hover:-translate-y-1.5 group">
            {/* Top glowing circular badge */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 w-12 h-12 rounded-full bg-[#0088FF]/50 border-2 border-[#38bdf8]/70 shadow-[0_0_22px_rgba(0,136,255,0.65)] backdrop-blur-md flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_28px_rgba(0,136,255,0.9)]">
                <img
                    alt=""
                    src={icon}
                    className="w-6 h-6 object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
                />
            </div>

            {/* Card Body */}
            <div className="w-full min-h-[220px] rounded-[18px] bg-[#5173C2]/45 border border-[#6b8cd8]/35 backdrop-blur-md px-4 pt-9 pb-5 text-center sm:text-left flex flex-col justify-start h-full shadow-[0_10px_25px_rgba(0,0,0,0.35)]">
                <p className="text-white text-[16px] sm:text-[17px] font-semibold leading-[22px] sm:leading-[24px] mb-2.5">
                    {title}
                </p>
                <p className="text-white/90 text-[13px] sm:text-[13.5px] font-normal leading-[19px] sm:leading-[21px]">
                    {desc}
                </p>
            </div>
        </div>
    );
}

function WhatCanYouDoSection() {
    const cards = [
        {
            title: "1. Experian Credit Score",
            desc: "Pull official Experian credit score (300-900) and commercial risk classification.",
            icon: imgSvgRepoIconCarrier,
        },
        {
            title: "2. Trade Line & Loan History",
            desc: "Expose all active loans, credit cards, sanctioned limits, and outstanding balances.",
            icon: imgSvgRepoIconCarrier,
        },
        {
            title: "3. DPD Delinquency Audit",
            desc: "Spot 30/60/90+ Days Past Due payment delays, write-offs, and suit-filed records.",
            icon: imgSvgRepoIconCarrier,
        },
        {
            title: "4. Direct Experian Bureau Sync",
            desc: "Integration with Experian credit bureau data.",
            icon: imgSvgRepoIconCarrier,
        },
        {
            title: "5. Sub-Second Response",
            desc: "Retrieve complete Experian credit bureau payloads in <300ms for instant loan approval.",
            icon: imgSvgRepoIconCarrier,
        },
    ];

    return (
        <section id="api-product" className="relative pt-10 sm:pt-14 pb-8 sm:pb-12 px-[5%] lg:px-[6%]">
            {/* Ellipse 19 glow */}
            <div className="absolute left-[-10%] top-[-10%] w-full max-w-[848px] pointer-events-none select-none opacity-70 mix-blend-screen">
                <img
                    alt=""
                    className="w-full h-full object-contain"
                    src={imgEllipse19}
                />
            </div>

            <div className="relative z-10 max-w-[1400px] mx-auto">
                <h2 className="text-white text-[clamp(24px,4vw,42px)] font-bold text-center tracking-tight mb-3">
                    What Can You Do with Experian Credit Bureau API
                </h2>
                <p className="text-white/70 text-[15px] sm:text-[17px] text-center max-w-[700px] mx-auto mb-14 sm:mb-20">
                    Pull official credit scores, audit active trade lines, spot DPD delinquencies, and automate underwriting.
                </p>

                {/* Cards grid layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-10 sm:gap-y-16 justify-items-center">
                    {cards.map((c, i) => (
                        <FeatureCard key={i} icon={c.icon} title={c.title} desc={c.desc} />
                    ))}
                </div>
            </div>
        </section>
    );
}

/* â”€â”€ 3. VERIFICATION CARDS SECTION (Big blue border box) â”€â”€ */
function VerificationCardsSection() {
    return (
        <section className="relative py-8 sm:py-12 px-[5%] lg:px-[6%]">
            <div className="relative z-10 max-w-[1240px] mx-auto">
                <h2 className="text-white text-[24px] sm:text-[32px] lg:text-[36px] font-bold text-center tracking-tight mb-3">
                    Comprehensive Experian Output Parameters
                </h2>
                <p className="text-white/70 text-[14px] sm:text-[16px] text-center max-w-[650px] mx-auto mb-10 sm:mb-14">
                    Our API returns verified borrower identifiers and complete Experian credit report parameters.
                </p>

                {/* Outer Blue Border Box */}
                <div className="relative bg-[#040d24]/70 border-2 border-[#1677ff] rounded-[22px] p-6 sm:p-9 lg:p-12 shadow-[0_0_35px_rgba(22,119,255,0.35)] backdrop-blur-md">
                    <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 divide-y md:divide-y-0 md:divide-x divide-white/15">
                        {/* Column 1: Borrower & Entity Identifiers */}
                        <div className="md:pr-8 lg:pr-12 pb-6 md:pb-0">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="relative flex items-center justify-center size-7 flex-shrink-0">
                                    <img
                                        alt=""
                                        className="w-[200%] h-[200%] max-w-none"
                                        src={imgEllipse22}
                                    />
                                    <div className="absolute top-[1px] left-[-1px] z-10 overflow-hidden size-5">
                                        <img
                                            alt=""
                                            className="w-full h-full"
                                            src={imgSvgRepoIconCarrier6}
                                        />
                                    </div>
                                </div>
                                <h3 className="text-white text-[20px] sm:text-[23px] font-semibold leading-tight">
                                    Borrower &amp; Entity Identifiers
                                </h3>
                            </div>
                            <p className="text-white/70 text-[13.5px] font-normal leading-relaxed mb-4 sm:mb-5">
                                Official bureau subject metadata.
                            </p>
                            <ol className="text-white/90 text-[14px] sm:text-[15px] font-medium leading-[26px] list-decimal list-inside space-y-1.5 pl-1">
                                {[
                                    "Borrower Legal Name (Full legal name registered with bureau) [borrower_name]",
                                    "PAN / Business Reg Number (PAN or Corporate CIN/GSTIN number) [pan_cin_number]",
                                    "Mobile & Address Match (Verified contact phone and physical address) [contact_address]",
                                    "Gender & Date of Birth (Demographic identification metadata) [gender_dob]",
                                    "Bureau Inquiry Reference (Unique bureau inquiry reference ID) [inquiry_ref_id]",
                                    "Report Generation Timestamp (Real-time bureau query timestamp) [report_timestamp]",
                                ].map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ol>
                        </div>

                        {/* Column 2: Experian Credit Parameters */}
                        <div className="pt-6 md:pt-0 md:pl-8 lg:pl-12">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="relative flex items-center justify-center size-7 flex-shrink-0">
                                    <img
                                        alt=""
                                        className="w-[200%] h-[200%] max-w-none"
                                        src={imgEllipse22}
                                    />
                                    <div className="absolute top-[1px] left-[-1px] z-10 overflow-hidden size-5">
                                        <img
                                            alt=""
                                            className="w-full h-full"
                                            src={imgSvgRepoIconCarrier6}
                                        />
                                    </div>
                                </div>
                                <h3 className="text-white text-[20px] sm:text-[23px] font-semibold leading-tight">
                                    Experian Credit Parameters
                                </h3>
                            </div>
                            <p className="text-white/70 text-[13.5px] font-normal leading-relaxed mb-4 sm:mb-5">
                                Credit score, trade lines &amp; DPD.
                            </p>
                            <ol className="text-white/90 text-[14px] sm:text-[15px] font-medium leading-[26px] list-decimal list-inside space-y-1.5 pl-1">
                                {[
                                    "Experian Credit Score (Consumer score (300-900) or CMR risk rank) [experian_score]",
                                    "Active Loan Accounts Count (Total active trade lines & credit accounts) [active_accounts]",
                                    "Total Outstanding Balance (Aggregate current loan & credit card balance) [total_balance]",
                                    "DPD Delinquency History (30/60/90+ Days Past Due payment history) [dpd_history]",
                                    "Credit Utilization Ratio (Percentage of credit card limits utilized) [utilization_ratio]",
                                    "Overdue & Write-Off Flag (Overdue amount or NPA/write-off indicator) [overdue_flag]",
                                ].map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* â”€â”€ 4. CONNECT API SECTION (Redesigned Modern Dark Glass Theme) â”€â”€ */
function ConnectAPISection() {
    const integrations = [
        {
            title: "Banks & Digital Lending",
            desc: "Automated borrower credit scoring & loan underwriting engines.",
            icon: Landmark,
        },
        {
            title: "BNPL & Credit Card Issuance",
            desc: "Sub-second credit limits & repayment risk assessment.",
            icon: CreditCard,
        },
        {
            title: "Commercial B2B Credit",
            desc: "Commercial credit ranks (CMR) & corporate trade credit terms.",
            icon: Building,
        },
        {
            title: "Fintech & Wealth Advisory",
            desc: "Borrower net worth profiling & debt-to-income analysis.",
            icon: TrendingUp,
        },
        {
            title: "Vehicle & Asset Finance",
            desc: "Instant auto loan pre-approval & active vehicle loan audit.",
            icon: Scale,
        },
        {
            title: "Risk & Fraud Prevention",
            desc: "DPD overdue flags, write-offs & suit-filed detection.",
            icon: ShieldAlert,
        },
    ];

    const workflows = [
        {
            title: "Banks & Digital Lending Platforms",
            desc: "Automate borrower credit scoring and loan underwriting decisions for instant personal, home, auto, and MSME business loan approvals.",
            metrics: "Instant Credit Underwriting",
            tag: "Digital Lending",
            icon: Landmark,
            features: ["Instant Experian score pull", "Active trade line analysis", "DPD delinquency check"],
        },
        {
            title: "BNPL & Credit Card Issuance",
            desc: "Evaluate applicant credit limits and repayment risk in sub-seconds to issue Buy-Now-Pay-Later lines and instant credit cards.",
            metrics: "Sub-Second Approval",
            tag: "BNPL & Cards",
            icon: CreditCard,
            features: ["Credit utilization assessment", "Overdue history check", "Instant credit limit calculation"],
        },
        {
            title: "B2B Commercial Credit & Vendor Risk",
            desc: "Evaluate commercial credit ranks (CMR) and corporate repayment records before offering credit terms or high-value trade credit lines to B2B partners.",
            metrics: "Commercial Risk Audit",
            tag: "B2B Trade Credit",
            icon: Building,
            features: ["Experian CMR rank pull", "Commercial default audit", "Trade credit risk assessment"],
        },
        {
            title: "Enterprise Debt Recovery & Risk Mitigation",
            desc: "Monitor borrower portfolio health, track early 30-day DPD warnings, and audit suit-filed records to eliminate loan defaults and charge-offs.",
            metrics: "Default Risk Check",
            tag: "Risk Mitigation",
            icon: ShieldAlert,
            features: ["Portfolio health monitoring", "DPD early warning trigger", "Write-off prevention audit"],
        },
    ];

    return (
        <section className="relative pt-12 sm:pt-16 pb-12 sm:pb-16 px-[5%] lg:px-[6%] overflow-hidden">
            {/* Ambient background glow */}
            <div className="absolute left-1/2 -translate-x-1/2 top-10 w-[700px] h-[350px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

            <div className="relative z-10 max-w-[1300px] mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12 sm:mb-16">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs font-semibold tracking-wider uppercase mb-3">
                        <BarChart3 className="w-3.5 h-3.5" />
                        Enterprise Integration &amp; Workflows
                    </span>
                    <h2 className="text-white text-[28px] sm:text-[36px] lg:text-[42px] font-bold tracking-tight">
                        Connect Experian Credit Bureau API With Your Existing System
                    </h2>
                    <p className="text-white/70 text-[15px] sm:text-[17px] max-w-2xl mx-auto mt-3">
                        Seamlessly integrate real-time credit score checks, trade lines, and risk underwriting across your lending, card issuance, and B2B finance stacks.
                    </p>
                </div>

                {/* Part 1: Strategic Overview Banner */}
                <div className="bg-gradient-to-r from-[#0a142c]/95 via-[#0c1836]/90 to-[#0a1226]/95 border border-blue-500/30 rounded-[24px] p-6 sm:p-9 lg:p-10 shadow-[0_0_40px_rgba(22,119,255,0.18)] backdrop-blur-md mb-12">
                    <div className="grid lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-8 space-y-4">
                            <h3 className="text-white text-[20px] sm:text-[23px] font-bold">
                                Automated Credit Risk Intelligence for Modern Financial Institutions
                            </h3>
                            <p className="text-white/85 text-[14.5px] sm:text-[16px] leading-[1.7] font-normal">
                                Evaluating credit risk requires real-time access to official bureau trade lines, Days Past Due (DPD) payment track records, active credit card balances, and commercial credit ranks (CMR) to prevent bad debt and loan default. DigitalRakshak&apos;s Experian Credit Bureau API provides direct, secure access to Experian bureau databases, delivering complete credit reports and risk scores for digital lending, BNPL credit, and commercial B2B credit approval.
                            </p>
                            <p className="text-blue-300 text-[13.5px] sm:text-[14.5px] font-medium pt-1 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                                The Experian Credit Bureau API provides webhook and real-time pass-through capabilities for automated credit bureau score pull and loan pre-approval.
                            </p>
                        </div>

                        {/* Integration Metrics Callout */}
                        <div className="lg:col-span-4 bg-[#050b1a]/80 border border-blue-400/20 rounded-[20px] p-6 space-y-4">
                            <span className="text-xs font-semibold text-white/60 uppercase tracking-wider block">
                                Integration Capabilities
                            </span>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between text-sm pb-2.5 border-b border-white/10">
                                    <span className="text-white/80">API Protocol</span>
                                    <span className="text-[#76bbf8] font-mono font-bold">REST / JSON Payload</span>
                                </div>
                                <div className="flex items-center justify-between text-sm pb-2.5 border-b border-white/10">
                                    <span className="text-white/80">Query Latency</span>
                                    <span className="text-emerald-400 font-bold">&lt; 300ms Sub-Second</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-white/80">Bureau Registry</span>
                                    <span className="text-white font-semibold">Official Experian Bureau Sync</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Part 2: Integrate With - 6 Grid Cards */}
                <div className="mb-14">
                    <h3 className="text-white text-[20px] sm:text-[23px] font-bold mb-6 flex items-center gap-2.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#76bbf8]" />
                        Integrate Across Your Core Systems:
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {integrations.map((item, idx) => (
                            <div
                                key={idx}
                                className="bg-[#080f22]/85 border border-white/10 hover:border-blue-500/40 rounded-[20px] p-5 sm:p-6 transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(22,119,255,0.15)] group"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-[#76bbf8] shrink-0 group-hover:scale-110 transition-transform">
                                        <item.icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1.5">
                                            <span className="text-xs font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-md">
                                                0{idx + 1}
                                            </span>
                                            <h4 className="text-white font-bold text-[16px] sm:text-[17px] leading-tight">
                                                {item.title}
                                            </h4>
                                        </div>
                                        <p className="text-white/70 text-[13px] leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Part 3: Built for Lending, Credit Cards & B2B Risk (2x2 Balanced Grid) */}
                <div className="mb-12">
                    <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
                        <div>
                            <span className="text-blue-400 text-xs font-semibold uppercase tracking-wider block mb-1">
                                High-Impact Use Cases
                            </span>
                            <h3 className="text-white text-[22px] sm:text-[26px] font-bold">
                                Built for Lending, Credit Cards &amp; B2B Risk
                            </h3>
                        </div>
                        <span className="text-xs font-semibold text-white/60 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full">
                            4 Production-Ready Workflows
                        </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7">
                        {workflows.map((wf, idx) => (
                            <div
                                key={idx}
                                className="bg-gradient-to-b from-[#0a1226]/90 to-[#060c1a]/95 border border-blue-500/25 hover:border-blue-400/50 rounded-[22px] p-6 sm:p-8 shadow-[0_0_30px_rgba(22,119,255,0.12)] hover:shadow-[0_0_40px_rgba(56,189,248,0.22)] transition-all duration-300 flex flex-col justify-between group"
                            >
                                <div>
                                    {/* Header Row: Tag & Impact */}
                                    <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
                                        <span className="text-xs font-bold uppercase tracking-wider text-blue-300 bg-blue-500/15 border border-blue-400/30 px-3 py-1 rounded-full">
                                            {wf.tag}
                                        </span>
                                        <span className="text-xs font-extrabold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full flex items-center gap-1.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                            {wf.metrics}
                                        </span>
                                    </div>

                                    {/* Title with Icon */}
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 group-hover:scale-110 transition-transform">
                                            <wf.icon className="w-5 h-5" />
                                        </div>
                                        <h4 className="text-white font-bold text-[18px] sm:text-[20px] leading-snug">
                                            {wf.title}
                                        </h4>
                                    </div>

                                    {/* Description */}
                                    <p className="text-white/75 text-[13.5px] sm:text-[14.5px] leading-relaxed mb-5">
                                        {wf.desc}
                                    </p>
                                </div>

                                {/* Features / Capability Pills */}
                                <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
                                    {wf.features.map((feat, fIdx) => (
                                        <span
                                            key={fIdx}
                                            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-white/90 bg-[#121c33] border border-white/10 px-3 py-1 rounded-lg"
                                        >
                                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                            {feat}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Centered Book a Demo CTA */}
                <div className="flex justify-center">
                    <button type="button" onClick={() => openGlobalRegisterModal()} className="inline-flex items-center justify-center bg-[#b0daff] hover:bg-[#8ec7fc] text-[#081a2e] font-semibold text-[15px] sm:text-[16px] py-3.5 px-12 rounded-[18px] shadow-[0_4px_20px_rgba(0,0,0,0.35)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer">
                        Book a Demo
                    </button>
                </div>
            </div>
        </section>
    );
}

/* â”€â”€ 5. HOW IT WORKS (Interactive step-toggle) â”€â”€ */
function HowItWorksSection() {
    const [activeStep, setActiveStep] = useState<number | null>(1);

    const stepsData = [
        {
            id: 1,
            title: "1. Input Subject Identifiers",
            image: "/images/how-it-works-step.png",
            content: (
                <div className="space-y-2 text-[#4b5563] text-[13.5px] sm:text-[14.5px] leading-relaxed pt-2">
                    <p>
                        Submit applicant PAN, Name, Mobile, or Corporate CIN/GSTIN via API.
                    </p>
                    <p className="font-medium text-[#1f2937]">Input parameters supported:</p>
                    <div className="space-y-1.5 pl-3 text-[#374151]">
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            <span>10-character PAN number or Business CIN/GSTIN</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            <span>Mobile number &amp; applicant demographic consent</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            <span>Real-time REST API call or automated batch pull</span>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            id: 2,
            title: "2. Secure Bureau Authentication",
            image: "/images/how-it-works-step.png",
            content: (
                <div className="space-y-2 text-[#4b5563] text-[13.5px] sm:text-[14.5px] leading-relaxed pt-2">
                    <p>
                        Our gateway authenticates request credentials with authorized Experian bureau servers.
                    </p>
                    <div className="space-y-1.5 pl-3 text-[#374151] font-medium">
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            <span>Encrypted connection to the bureau service</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            <span>Multi-factor credential authorization &amp; token generation</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            <span>Consent is recorded before a credit report is requested</span>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            id: 3,
            title: "3. Trade Line & Score Audit",
            image: "/images/how-it-works-step.png",
            content: (
                <div className="space-y-2 text-[#4b5563] text-[13.5px] sm:text-[14.5px] leading-relaxed pt-2">
                    <p>
                        System queries active loans, repayment schedules, DPD delinquencies, and CMR rank.
                    </p>
                    <div className="space-y-1.5 pl-3 text-[#374151] font-medium">
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            <span>Consumer credit score (300-900) and commercial CMR rank</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            <span>Complete trade line breakdown (loans, cards, limits, balances)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            <span>30/60/90+ DPD overdue tracking and default flags</span>
                        </div>
                    </div>
                </div>
            ),
        },
        {
            id: 4,
            title: "4. Receive JSON Output",
            image: "/images/how-it-works-step.png",
            content: (
                <div className="space-y-2 text-[#4b5563] text-[13.5px] sm:text-[14.5px] leading-relaxed pt-2">
                    <p>
                        Obtain a complete Experian credit report payload ready for automated underwriting in &lt;300ms.
                    </p>
                    <div className="space-y-1.5 pl-3 text-[#374151] font-medium">
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            <span>Fully parsed, structured JSON schema ready for credit rules</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            <span>Official Experian bureau inquiry reference ID &amp; timestamp</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                            <span>Instant algorithmic approval for loan disbursals &amp; card limits</span>
                        </div>
                    </div>
                </div>
            ),
        },
    ];

    const activeImage =
        stepsData.find((s) => s.id === activeStep)?.image ||
        "/images/how-it-works-step.png";

    return (
        <section className="relative py-5 sm:py-7 px-[5%] lg:px-[6%] overflow-hidden bg-black">
            {/* Ambient soft glow at bottom right */}
            <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-[#1e3a8a]/20 rounded-full blur-[140px] pointer-events-none" />

            <div className="relative z-10 max-w-[1240px] mx-auto">
                <h2 className="text-white text-[28px] sm:text-[34px] lg:text-[40px] font-bold text-center tracking-tight mb-3">
                    How Experian Credit Bureau API Works
                </h2>
                <p className="text-white/70 text-[15px] sm:text-[17px] text-center max-w-[650px] mx-auto mb-12 sm:mb-16">
                    Four simple, automated steps to pull official Experian credit scores and trade line history in sub-seconds.
                </p>

                {/* 2-Column Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
                    {/* Left Column: Image Card */}
                    <div className="lg:col-span-5 flex justify-center lg:justify-start">
                        <div className="w-full max-w-[420px] rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/10 relative bg-[#0b101d]">
                            <img
                                key={activeImage}
                                src={activeImage}
                                alt="How Experian Credit Bureau API Works illustration"
                                className="w-full h-auto object-cover block transition-all duration-500 ease-out"
                            />
                        </div>
                    </div>

                    {/* Right Column: Accordion Points */}
                    <div className="lg:col-span-7 flex flex-col space-y-4 sm:space-y-4.5">
                        {stepsData.map((step) => {
                            const isActive = activeStep === step.id;

                            return (
                                <div
                                    key={step.id}
                                    onClick={() => setActiveStep(isActive ? null : step.id)}
                                    className={`cursor-pointer transition-all duration-300 ease-out select-none ${isActive
                                        ? "bg-white rounded-[22px] sm:rounded-[24px] p-6 sm:p-7 sm:px-8 border-2 border-[#5cb3ff] shadow-[0_6px_0_0_#38bdf8,0_16px_32px_rgba(56,189,248,0.28)]"
                                        : "bg-white rounded-full py-4 px-6 sm:px-8 hover:bg-slate-100 shadow-[0_4px_12px_rgba(0,0,0,0.2)] hover:scale-[1.008] transition-all"
                                        }`}
                                >
                                    {/* Header Row */}
                                    <div className="flex items-center gap-3">
                                        <span
                                            className={`rounded-full shrink-0 transition-all duration-300 ${isActive
                                                ? "w-3 h-3 bg-[#38bdf8] shadow-[0_0_10px_#38bdf8]"
                                                : "w-2.5 h-2.5 bg-[#cbd5e1]"
                                                }`}
                                        />
                                        <h3 className="text-[#111827] text-[16px] sm:text-[18px] font-bold tracking-tight">
                                            {step.title}
                                        </h3>
                                    </div>

                                    {/* Expandable Content */}
                                    <div
                                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${isActive
                                            ? "grid-rows-[1fr] opacity-100 mt-2"
                                            : "grid-rows-[0fr] opacity-0 mt-0"
                                            }`}
                                    >
                                        <div className="overflow-hidden">{step.content}</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

/* â”€â”€ 6. WHY API SECTION â”€â”€ */
function WhyAPISection() {
    return (
        <section className="relative py-10 sm:py-14 px-[5%] lg:px-[6%]">
            {/* Ellipse 21 glow */}
            <div className="absolute left-0 w-full max-w-[848px] pointer-events-none select-none opacity-65 mix-blend-screen z-50">
                <img
                    alt=""
                    className="w-full h-full object-contain"
                    src={imgEllipse21}
                />
            </div>
            <div className="max-w-[1400px] mx-auto space-y-16 lg:space-y-20">
                {/* Top Section: Why Experian Credit Bureau Pull is Essential */}
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    <div className="lg:col-span-5">
                        <span className="text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2 block">
                            Creditworthiness &amp; Risk Assessment
                        </span>
                        <h2 className="text-white text-[clamp(24px,3vw,40px)] font-bold leading-tight mb-6">
                            Why Experian Credit Bureau Pull is Essential
                        </h2>
                        <p className="text-white text-[15px] sm:text-[16px] lg:text-[18px] font-normal leading-relaxed mb-4">
                            Evaluating credit risk requires real-time access to official bureau trade lines, Days Past Due (DPD) payment track records, active credit card balances, and commercial credit ranks (CMR) to prevent bad debt and loan default.
                        </p>
                        <p className="text-white text-[15px] sm:text-[16px] lg:text-[18px] font-normal leading-relaxed mb-4">
                            DigitalRakshak&apos;s Experian Credit Bureau API provides direct, secure access to Experian bureau databases, delivering complete credit reports and risk scores for digital lending, BNPL credit, and commercial B2B credit approval.
                        </p>
                        <ul className="text-white/90 text-[14px] sm:text-[16px] font-normal leading-relaxed space-y-2 pl-1">
                            {[
                                "Experian Credit Score & Rank: Retrieve consumer credit score (300-900) and commercial credit risk ranks.",
                                "Active Trade Lines & Loan Breakdown: Access detailed active, closed, secured, and unsecured loan accounts.",
                                "DPD Delinquency Tracking: Detect 30/60/90+ DPD overdue flags, write-offs, and willful defaulter records.",
                                "Direct Experian Bureau Sync: Integration with Experian credit bureau data.",
                                "Sub-300ms Ultra-Low Latency for Instant In-App Credit Decisions",
                                "Encrypted in Transit & Role-Based Access",
                            ].map((item) => (
                                <li key={item} className="flex items-center gap-2.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#76bbf8] shrink-0" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right side: 3 images layout */}
                    <div className="lg:col-span-7 flex items-center gap-4 sm:gap-5 w-full">
                        {/* Big card - left */}
                        <div className="flex-[581] rounded-[18px] overflow-hidden shadow-2xl border border-white/10">
                            <img
                                alt="Experian Credit Bureau Dashboard"
                                className="w-full h-auto rounded-[18px] object-cover block"
                                src={imgFrame20}
                            />
                        </div>

                        {/* Right column: 2 stacked cards */}
                        <div className="flex-[288] flex flex-col justify-between self-stretch gap-3 sm:gap-4">
                            <div className="rounded-[18px] overflow-hidden shadow-2xl border border-white/10">
                                <img
                                    alt="Trade Lines & Loan Accounts Breakdown"
                                    className="w-full h-auto rounded-[18px] object-cover block"
                                    src={imgFrame22}
                                />
                            </div>
                            <div className="rounded-[18px] overflow-hidden shadow-2xl border border-white/10">
                                <img
                                    alt="DPD Delinquencies & Risk Classification"
                                    className="w-full h-auto rounded-[18px] object-cover block"
                                    src={imgFrame77}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section: Platform Comparison Table */}
                <div className="relative rounded-[24px] sm:rounded-[28px] bg-gradient-to-r from-[#0a1226]/90 via-[#0d1733]/90 to-[#120f2e]/90 border border-blue-500/20 p-6 sm:p-9 lg:p-12 shadow-[0_0_40px_rgba(22,119,255,0.15)]">
                    <div className="max-w-[1200px] mx-auto">
                        <div className="text-center mb-8">
                            <span className="text-[#76bbf8] text-xs font-semibold uppercase tracking-wider">
                                Platform Comparison
                            </span>
                            <h3 className="text-white text-[24px] sm:text-[30px] lg:text-[34px] font-bold leading-tight mt-1 mb-2">
                                The DigitalRakshak Advantage
                            </h3>
                            <p className="text-white/70 text-[14px] sm:text-[16px] max-w-xl mx-auto">
                                How DigitalRakshak Experian API compares to legacy bureau portals and manual CIBIL/Experian PDF pulls.
                            </p>
                        </div>

                        <div className="overflow-x-auto rounded-[20px] border border-white/10 bg-[#050b1a]/70 backdrop-blur-md">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="border-b border-white/10 bg-white/5">
                                        <th className="p-4 sm:p-5 font-bold text-white">Evaluation Dimension</th>
                                        <th className="p-4 sm:p-5 font-bold text-[#76bbf8] bg-blue-500/10">DigitalRakshak Experian API</th>
                                        <th className="p-4 sm:p-5 font-bold text-white/60">Legacy Bureau Portals</th>
                                        <th className="p-4 sm:p-5 font-bold text-white/60">Manual CIBIL/Experian PDF Pull</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/10">
                                    {[
                                        { feature: "Response Latency", us: "< 300ms Sub-Second", legacy: "15 - 45 Seconds", manual: "24 - 48 Hours" },
                                        { feature: "Trade Line & DPD Depth", us: "Comprehensive Loan & DPD History", legacy: "Limited Summary Cards", manual: "Manual Document OCR" },
                                        { feature: "Real-Time Bureau Sync", us: "Direct Official Experian Sync", legacy: "Periodic Batch Sync", manual: "Manual Pull per Case" },
                                        { feature: "Integration & Automation", us: "REST JSON Payload for Underwriting", legacy: "Complex SOAP / Portal GUI", manual: "Unstructured PDF Files" },
                                        { feature: "Commercial CMR & Consumer", us: "Unified Individual & Commercial API", legacy: "Fragmented Separate Portals", manual: "Separate Paid Downloads" },
                                        { feature: "Data Security", us: "Encrypted in Transit", legacy: "Frequent Session Timeouts", manual: "High Risk of Data Leakage" },
                                    ].map((row, i) => (
                                        <tr key={i} className="hover:bg-white/5 transition-colors">
                                            <td className="p-4 sm:p-5 font-semibold text-white">{row.feature}</td>
                                            <td className="p-4 sm:p-5 font-bold text-[#76bbf8] bg-blue-500/5">{row.us}</td>
                                            <td className="p-4 sm:p-5 text-white/60">{row.legacy}</td>
                                            <td className="p-4 sm:p-5 text-white/60">{row.manual}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* â”€â”€ 7. KEY BENEFITS SECTION â”€â”€ */
function BenefitCardGlow() {
    return (
        <svg
            className="absolute inset-0 w-full h-full pointer-events-none rounded-[16px]"
            viewBox="0 0 406 446"
            preserveAspectRatio="none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient
                    id="cardGlowLinearBaseExperian"
                    x1="0"
                    y1="446"
                    x2="0"
                    y2="0"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop offset="0%" stopColor="#ffdfff" stopOpacity="0.95" />
                    <stop offset="12%" stopColor="#fdd7ff" stopOpacity="0.9" />
                    <stop offset="28%" stopColor="#e9b3fa" stopOpacity="0.75" />
                    <stop offset="45%" stopColor="#a860cb" stopOpacity="0.45" />
                    <stop offset="62%" stopColor="#542579" stopOpacity="0.15" />
                    <stop offset="80%" stopColor="#13151a" stopOpacity="0" />
                </linearGradient>

                <radialGradient
                    id="cardGlowRadLeftExperian"
                    cx="0%"
                    cy="100%"
                    r="65%"
                    fx="0%"
                    fy="100%"
                >
                    <stop offset="0%" stopColor="#b884d5" stopOpacity="1" />
                    <stop offset="20%" stopColor="#9d50bf" stopOpacity="0.9" />
                    <stop offset="45%" stopColor="#732e94" stopOpacity="0.7" />
                    <stop offset="70%" stopColor="#3d1856" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#13151a" stopOpacity="0" />
                </radialGradient>

                <radialGradient
                    id="cardGlowRadRightExperian"
                    cx="95%"
                    cy="100%"
                    r="85%"
                    fx="95%"
                    fy="100%"
                >
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                    <stop offset="20%" stopColor="#ffdfff" stopOpacity="1" />
                    <stop offset="40%" stopColor="#f8c6fe" stopOpacity="0.95" />
                    <stop offset="60%" stopColor="#d382f6" stopOpacity="0.7" />
                    <stop offset="80%" stopColor="#7f33a8" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#13151a" stopOpacity="0" />
                </radialGradient>
            </defs>

            <rect width="100%" height="100%" fill="#0d111a" />
            <rect width="100%" height="100%" fill="#BACFFF" fillOpacity="0.10" />

            <rect width="100%" height="100%" fill="url(#cardGlowLinearBaseExperian)" />
            <rect width="100%" height="100%" fill="url(#cardGlowRadLeftExperian)" />
            <rect width="100%" height="100%" fill="url(#cardGlowRadRightExperian)" />
        </svg>
    );
}

function KeyBenefitsSection() {
    const benefits = [
        {
            title: "Experian Credit Score",
            desc: "Pull official Experian credit score (300-900) and commercial risk classification.",
            icon: BarChart3,
        },
        {
            title: "Trade Line & Loan History",
            desc: "Expose all active loans, credit cards, sanctioned limits, and outstanding balances.",
            icon: CreditCard,
        },
        {
            title: "DPD Delinquency Audit",
            desc: "Spot 30/60/90+ Days Past Due payment delays, write-offs, and suit-filed records.",
            icon: ShieldAlert,
        },
        {
            title: "Direct Experian Bureau Sync",
            desc: "Integration with Experian credit bureau data.",
            icon: Database,
        },
        {
            title: "Sub-Second Response",
            desc: "Retrieve complete Experian credit bureau payloads in <300ms for instant loan approval.",
            icon: Zap,
        },
        {
            title: "Enterprise Grade Security",
            desc: "Encrypted in transit, with role-based access to results and support from our team.",
            icon: Lock,
        },
    ];

    return (
        <section className="relative py-10 sm:py-14 px-[5%] lg:px-[6%] overflow-hidden bg-black">
            {/* Background ambient lighting */}
            <div className="absolute right-[5%] top-[10%] w-[500px] h-[500px] bg-purple-900/15 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute left-[5%] bottom-[10%] w-[500px] h-[500px] bg-indigo-900/15 rounded-full blur-[140px] pointer-events-none" />

            <div className="max-w-[1320px] mx-auto relative z-10">
                {/* Section Heading */}
                <h2 className="text-white text-[28px] sm:text-[36px] lg:text-[42px] font-bold text-center tracking-tight mb-12 sm:mb-16">
                    Key Benefits For Your Business
                </h2>

                {/* 6 Cards Responsive Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 justify-items-center">
                    {benefits.map((benefit, idx) => (
                        <div
                            key={idx}
                            className="relative w-full max-w-[406px] min-h-[280px] sm:min-h-[300px] rounded-[18px] border-[2px] border-[#DFC6FF] p-6 sm:p-8 flex flex-col justify-start overflow-hidden group hover:scale-[1.015] hover:shadow-[0_0_35px_rgba(223,198,255,0.3)] transition-all duration-300"
                        >
                            {/* Atmospheric bottom gradient */}
                            <BenefitCardGlow />

                            {/* Icon and Title */}
                            <div className="relative z-10 flex items-center gap-3.5 mb-5 sm:mb-6">
                                <div className="w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] rounded-full bg-[#1b2234]/90 border border-white/20 flex items-center justify-center shrink-0 shadow-inner group-hover:border-white/40 transition-colors">
                                    <benefit.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white stroke-[1.8]" />
                                </div>
                                <h3 className="text-white font-bold text-[20px] sm:text-[23px] leading-[1.25] tracking-tight">
                                    {benefit.title}
                                </h3>
                            </div>

                            {/* Card Description */}
                            <p className="relative z-10 text-white/85 text-[14.5px] sm:text-[16px] leading-[1.6] font-normal">
                                {benefit.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* â”€â”€ 8. FAQ SECTION â”€â”€ */
function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faqs" className="relative py-12 sm:py-16 px-[5%] lg:px-[6%] bg-black">
            <div className="max-w-[1400px] mx-auto">
                <h2 className="text-white text-[clamp(28px,3vw,42px)] font-bold mb-2 tracking-tight">
                    Frequently Asked Questions
                </h2>
                <p className="text-white/70 text-[15px] sm:text-[17px] mb-10">
                    Everything you need to know about integrating the Experian Credit Bureau API.
                </p>

                <div className="divide-y divide-white/20">
                    {faqItems.map((item, i) => (
                        <div key={i}>
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full flex items-center justify-between py-6 text-left group transition-colors hover:text-white cursor-pointer"
                            >
                                <span className="text-white text-[17px] sm:text-[20px] lg:text-[22px] font-semibold leading-snug tracking-tight pr-6">
                                    {item.q}
                                </span>
                                <div className="flex-shrink-0 size-6">
                                    <img
                                        alt=""
                                        className="w-full h-full transition-transform duration-200"
                                        src={imgVector2}
                                        style={{
                                            transform:
                                                openIndex === i ? "rotate(180deg)" : "rotate(0deg)",
                                        }}
                                    />
                                </div>
                            </button>
                            {openIndex === i && (
                                <div className="pb-6">
                                    <p className="w-full md:w-[85%] lg:w-[80%] text-[#d1d5db] text-[15px] sm:text-[16.5px] lg:text-[18px] font-normal leading-relaxed tracking-normal whitespace-pre-line">
                                        {item.a}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* â”€â”€ 9. CTA SECTION â”€â”€ */
function CTASection() {
    const apiOptions = [
        "Experian Credit Bureau API",
        "Commercial CMR Rank & Risk Score API",
        "Trade Line & Loan Account Audit API",
        "DPD Delinquency & Default Detection API",
        "Bulk Borrower Credit Underwriting API",
        "Complete Credit Risk Intelligence Suite",
    ];

    const [selectedApis, setSelectedApis] = useState<string[]>([
        "Experian Credit Bureau API",
    ]);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [email, setEmail] = useState("");
    const [company, setCompany] = useState("");
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const { sending, error, send } = useInquiryForm();
    const [submitted, setSubmitted] = useState(false);

    const isAllSelected = selectedApis.length === apiOptions.length;

    const toggleSelectAll = () => {
        if (isAllSelected) {
            setSelectedApis([]);
        } else {
            setSelectedApis([...apiOptions]);
        }
    };

    const toggleOption = (opt: string) => {
        if (selectedApis.includes(opt)) {
            setSelectedApis(selectedApis.filter((o) => o !== opt));
        } else {
            setSelectedApis([...selectedApis, opt]);
        }
    };

    const handleSubmit = async (actionType: "demo" | "meeting") => {
        const sent = await send({
            name,
            email,
            phone,
            company,
            subject: actionType === "demo" ? "Demo request" : "Meeting request",
            interests: selectedApis,
        });
        if (sent) setSubmitted(true);
    };

    return (
        <section id="contact" className="relative py-8 sm:py-12 px-[5%] lg:px-[6%]">
            <div className="max-w-[1400px] mx-auto">
                <div className="bg-[#0e1424] border border-white/15 rounded-[28px] sm:rounded-[36px] lg:rounded-[40px] overflow-hidden grid lg:grid-cols-12 shadow-[0_0_50px_rgba(22,119,255,0.2)]">
                    {/* Left Form: API requirement selector and CTAs */}
                    <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                        <div>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs font-semibold tracking-wider uppercase mb-3">
                                Let&apos;s Connect
                            </span>
                            <h2 className="text-white text-[28px] sm:text-[34px] lg:text-[40px] font-bold leading-tight">
                                Ready to Automate Experian Credit Score Pull &amp; Credit Underwriting?
                            </h2>
                            <p className="text-white/80 text-[14px] sm:text-[16px] font-normal leading-relaxed mt-2 mb-6">
                                Get instant API sandbox keys and start pulling Experian credit reports in sub-seconds.
                            </p>

                            {submitted ? (
                                <div className="bg-emerald-950/60 border border-emerald-500/30 rounded-[20px] p-6 text-center my-6">
                                    <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                                    <h4 className="text-white font-bold text-lg mb-1">Request Received!</h4>
                                    <p className="text-white/80 text-sm">
                                        Our credit bureau API specialist will reach out to you shortly.
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {/* Select Requirement - API List */}
                                    <div className="relative">
                                        <label className="block text-white/90 text-[13.5px] font-medium mb-1.5">
                                            Select Requirement - API List:
                                        </label>
                                        <button
                                            type="button"
                                            onClick={() => setDropdownOpen(!dropdownOpen)}
                                            className="w-full flex items-center justify-between bg-[#151c30] text-white text-[14px] sm:text-[15px] rounded-[16px] px-4 py-3 border border-white/15 hover:border-blue-400/50 transition-colors text-left"
                                        >
                                            <span className="truncate pr-2">
                                                {isAllSelected
                                                    ? "All APIs (Complete Credit Risk Suite)"
                                                    : selectedApis.length === 0
                                                        ? "Select APIs..."
                                                        : selectedApis.length === 1
                                                            ? selectedApis[0]
                                                            : `${selectedApis.length} APIs selected`}
                                            </span>
                                            <ChevronDown
                                                className={`w-4 h-4 text-white/70 shrink-0 transition-transform ${dropdownOpen ? "rotate-180" : ""
                                                    }`}
                                            />
                                        </button>

                                        {/* Dropdown popup with Single / Multi / All selector */}
                                        {dropdownOpen && (
                                            <div className="absolute top-[calc(100%+6px)] left-0 right-0 z-50 bg-[#12192d] border border-blue-400/30 rounded-[18px] p-3 shadow-2xl space-y-1 backdrop-blur-xl">
                                                {/* Select All Toggle */}
                                                <div
                                                    onClick={toggleSelectAll}
                                                    className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-white/10 cursor-pointer border-b border-white/10 pb-2 text-[13.5px] font-semibold text-[#76bbf8]"
                                                >
                                                    <div
                                                        className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${isAllSelected
                                                            ? "bg-[#76bbf8] border-[#76bbf8]"
                                                            : "border-white/40"
                                                            }`}
                                                    >
                                                        {isAllSelected && <Check className="w-3 h-3 text-[#0a1e36] stroke-[3]" />}
                                                    </div>
                                                    <span>Select All Options</span>
                                                </div>

                                                {/* Options List */}
                                                <div className="max-h-56 overflow-y-auto space-y-1 pt-1">
                                                    {apiOptions.map((opt) => {
                                                        const selected = selectedApis.includes(opt);
                                                        return (
                                                            <div
                                                                key={opt}
                                                                onClick={() => toggleOption(opt)}
                                                                className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-white/10 cursor-pointer text-[13.5px] text-white/90"
                                                            >
                                                                <div
                                                                    className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selected
                                                                        ? "bg-[#76bbf8] border-[#76bbf8]"
                                                                        : "border-white/30"
                                                                        }`}
                                                                >
                                                                    {selected && <Check className="w-3 h-3 text-[#0a1e36] stroke-[3]" />}
                                                                </div>
                                                                <span>{opt}</span>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <ContactPersonFields name={name} phone={phone} onNameChange={setName} onPhoneChange={setPhone} />

                                    {/* Work Email */}
                                    <div>
                                        <label className="block text-white/90 text-[13.5px] font-medium mb-1.5">
                                            Work Email
                                        </label>
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="name@company.com"
                                            className="bg-[#151c30] text-white placeholder-white/40 text-[14px] sm:text-[15px] rounded-[16px] px-4 py-3 border border-white/15 outline-none focus:border-blue-400 w-full transition-colors"
                                        />
                                    </div>

                                    {/* Company Name */}
                                    <div>
                                        <label className="block text-white/90 text-[13.5px] font-medium mb-1.5">
                                            Company Name
                                        </label>
                                        <input
                                            type="text"
                                            value={company}
                                            onChange={(e) => setCompany(e.target.value)}
                                            placeholder="Your organization"
                                            className="bg-[#151c30] text-white placeholder-white/40 text-[14px] sm:text-[15px] rounded-[16px] px-4 py-3 border border-white/15 outline-none focus:border-blue-400 w-full transition-colors"
                                        />
                                    </div>

                                    <InquiryStatus sending={sending} error={error} className="text-red-300" />

                                    {/* CTAs */}
                                    <div className="pt-2 grid sm:grid-cols-2 gap-3.5">
                                        <button
                                            type="button"
                                            onClick={() => handleSubmit("demo")}
                                            disabled={sending}
                                            className="disabled:opacity-60 bg-[#B0DAFF] hover:bg-[#76bbf8] text-[#0a1e36] font-bold text-[14px] sm:text-[15px] py-3.5 px-5 rounded-[16px] shadow-lg transition-all flex flex-col items-center justify-center text-center cursor-pointer"
                                        >
                                            <span>Demo</span>
                                            <span className="text-[11px] font-normal text-[#0a1e36]/80 mt-0.5">
                                                Fit into your workflow
                                            </span>
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleSubmit("meeting")}
                                            disabled={sending}
                                            className="disabled:opacity-60 bg-white/10 hover:bg-white/20 text-white font-bold text-[14px] sm:text-[15px] py-3.5 px-5 rounded-[16px] border border-white/20 transition-all flex flex-col items-center justify-center text-center cursor-pointer"
                                        >
                                            <span>Book a Meeting</span>
                                            <span className="text-[11px] font-normal text-white/70 mt-0.5">
                                                Discuss integration
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column: High-tech Experian Credit Bureau API Console Simulator */}
                    <div className="lg:col-span-6 bg-gradient-to-br from-[#0c1428] via-[#091024] to-[#040817] p-7 sm:p-10 lg:p-12 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-center">
                        <div className="rounded-[20px] bg-[#020510] border border-blue-500/25 p-5 sm:p-6 shadow-2xl relative overflow-hidden font-mono text-[12.5px] sm:text-[13.5px]">
                            {/* Terminal top header */}
                            <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-white/10 font-sans">
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                                    <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                                    <span className="text-white/60 text-xs ml-2 font-mono">POST /v1/bureau/experian-pull</span>
                                </div>
                                <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold">
                                    200 OK â€¢ 185ms
                                </span>
                            </div>

                            {/* Payload simulator */}
                            <div className="space-y-1.5 text-blue-200">
                                <p className="text-white/50">{"// Official Experian Credit Bureau Query Response"}</p>
                                <p><span className="text-[#ff7b72]">&quot;status&quot;</span>: <span className="text-[#a5d6ff]">&quot;COMPLETED&quot;</span>,</p>
                                <p><span className="text-[#ff7b72]">&quot;inquiryRefId&quot;</span>: <span className="text-[#a5d6ff]">&quot;EXP-90827361&quot;</span>,</p>
                                <p><span className="text-[#ff7b72]">&quot;timestamp&quot;</span>: <span className="text-[#a5d6ff]">&quot;2026-10-24T13:40:12Z&quot;</span>,</p>
                                <p><span className="text-[#ff7b72]">&quot;borrower&quot;</span>: &#123;</p>
                                <div className="pl-4 space-y-1 text-slate-300">
                                    <p><span className="text-[#ff7b72]">&quot;borrowerName&quot;</span>: <span className="text-[#a5d6ff]">&quot;ROHIT VERMA&quot;</span>,</p>
                                    <p><span className="text-[#ff7b72]">&quot;panNumber&quot;</span>: <span className="text-[#a5d6ff]">&quot;ABCDE1234F&quot;</span>,</p>
                                    <p><span className="text-[#ff7b72]">&quot;experianScore&quot;</span>: <span className="text-emerald-400 font-bold">782</span>,</p>
                                    <p><span className="text-[#ff7b72]">&quot;scoreBand&quot;</span>: <span className="text-[#a5d6ff]">&quot;PRIME / EXCELLENT&quot;</span>,</p>
                                    <p><span className="text-[#ff7b72]">&quot;cmrRank&quot;</span>: <span className="text-[#a5d6ff]">&quot;CMR-2 (LOW RISK)&quot;</span>,</p>
                                    <p><span className="text-[#ff7b72]">&quot;activeAccounts&quot;</span>: <span className="text-amber-300">4</span>,</p>
                                    <p><span className="text-[#ff7b72]">&quot;totalOutstandingBalance&quot;</span>: <span className="text-emerald-300">345000</span>,</p>
                                    <p><span className="text-[#ff7b72]">&quot;creditUtilizationRatio&quot;</span>: <span className="text-[#a5d6ff]">&quot;18.4%&quot;</span>,</p>
                                    <p><span className="text-[#ff7b72]">&quot;dpdSummary&quot;</span>: &#123; <span className="text-[#ff7b72]">&quot;30PlusDPD&quot;</span>: 0, <span className="text-[#ff7b72]">&quot;60PlusDPD&quot;</span>: 0, <span className="text-[#ff7b72]">&quot;90PlusDPD&quot;</span>: 0 &#125;,</p>
                                    <p><span className="text-[#ff7b72]">&quot;overdueFlag&quot;</span>: <span className="text-emerald-400">false</span>,</p>
                                    <p><span className="text-[#ff7b72]">&quot;suitFiledRecord&quot;</span>: <span className="text-emerald-400">false</span></p>
                                </div>
                                <p>&#125;,</p>
                                <p><span className="text-[#ff7b72]">&quot;underwritingDecision&quot;</span>: <span className="text-emerald-400">&quot;ELIGIBLE_PRE_APPROVED&quot;</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* â”€â”€ MAIN COMPONENT EXPORT â”€â”€ */
export default function ExperianCreditBureauPage() {
    return (
        <div className="min-h-screen bg-black text-white selection:bg-[#B0DAFF] selection:text-[#081a2e]">
            <HeroSection />
            <WhatCanYouDoSection />
            <VerificationCardsSection />
            <ConnectAPISection />
            <HowItWorksSection />
            <WhyAPISection />
            <KeyBenefitsSection />
            <FAQSection />
            <CTASection />
        </div>
    );
}
