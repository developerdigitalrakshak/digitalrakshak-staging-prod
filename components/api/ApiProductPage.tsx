"use client";

import { useState } from "react";
import { openGlobalRegisterModal } from "@/components/register-modal-provider";
import {
  ArrowRight,
  CheckCircle2,
  Check,
  ChevronDown,
  ShieldCheck,
  Zap,
  Database,
  AlertTriangle,
  FileText,
  BarChart3,
  Building2,
  Users,
  Landmark,
  Clock,
  Globe,
  Layers,
  BadgeCheck,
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

export interface ApiProductContent {
  slug: string;
  seo: {
    name: string;
    description: string;
    keywords: string[];
  };
  hero: {
    eyebrow: string;
    h1: string;
    subheading: string;
    paragraph: string;
    highlights: string[];
    dashboardAlt: string;
  };
  whatCanYouDo: {
    heading: string;
    subheading: string;
    cards: { title: string; desc: string }[];
  };
  capabilities: {
    heading: string;
    subheading: string;
    leftTitle: string;
    leftSubtitle: string;
    leftItems: string[];
    rightTitle: string;
    rightSubtitle: string;
    rightItems: string[];
    requestInfo?: { label: string; value: string }[];
    note?: string;
  };
  connect: {
    heading: string;
    blueBoxText: string;
    integrateHeading?: string;
    integrationOptions: string[];
    bottomNote?: string;
    workflowsHeading: string;
    workflows: { title: string; desc: string }[];
  };
  howItWorks: {
    heading: string;
    steps: {
      id: number;
      title: string;
      desc: string;
      bullets?: string[];
    }[];
  };
  whyMatters: {
    heading: string;
    paragraphs: string[];
    bullets: string[];
    bottomTag: string;
    bottomTitle: string;
    bottomParagraphs: string[];
    comparisonTitle: string;
    comparisonItems: string[];
  };
  keyBenefits: {
    heading: string;
    benefits: { title: string; desc: string }[];
  };
  faqs: {
    subtitle: string;
    items: { q: string; a: string }[];
  };
  cta: {
    badge: string;
    heading: string;
    description: string;
    apiOptions: string[];
    endpointLabel: string;
    jsonComment: string;
    jsonFields: { key: string; value: string; type?: "string" | "number" | "success" }[];
    terminalTitle: string;
    footerNote: string;
  };
}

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
    <div className="relative w-full max-w-[260px] mt-6 mx-auto flex-shrink-0 flex flex-col justify-start transition-transform duration-300 hover:-translate-y-1.5 group">
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 w-12 h-12 rounded-full bg-[#0088FF]/50 border-2 border-[#38bdf8]/70 shadow-[0_0_22px_rgba(0,136,255,0.65)] backdrop-blur-md flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_28px_rgba(0,136,255,0.9)]">
        <img
          alt=""
          src={icon}
          className="w-6 h-6 object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
        />
      </div>

      <div className="w-full min-h-[210px] rounded-[18px] bg-[#5173C2]/45 border border-[#6b8cd8]/35 backdrop-blur-md px-4 pt-9 pb-5 text-center sm:text-left flex flex-col justify-start h-full shadow-[0_10px_25px_rgba(0,0,0,0.35)]">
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

function BenefitCardGlow({ idSuffix }: { idSuffix: string }) {
  const linId = `cardGlowLinear-${idSuffix}`;
  const leftId = `cardGlowLeft-${idSuffix}`;
  const rightId = `cardGlowRight-${idSuffix}`;
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none rounded-[16px]"
      viewBox="0 0 406 446"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={linId} x1="0" y1="446" x2="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffdfff" stopOpacity="0.95" />
          <stop offset="12%" stopColor="#fdd7ff" stopOpacity="0.9" />
          <stop offset="28%" stopColor="#e9b3fa" stopOpacity="0.75" />
          <stop offset="45%" stopColor="#a860cb" stopOpacity="0.45" />
          <stop offset="62%" stopColor="#542579" stopOpacity="0.15" />
          <stop offset="80%" stopColor="#13151a" stopOpacity="0" />
        </linearGradient>

        <radialGradient id={leftId} cx="0%" cy="100%" r="65%" fx="0%" fy="100%">
          <stop offset="0%" stopColor="#b884d5" stopOpacity="1" />
          <stop offset="20%" stopColor="#9d50bf" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#732e94" stopOpacity="0.7" />
          <stop offset="70%" stopColor="#3d1856" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#13151a" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={rightId} cx="95%" cy="100%" r="85%" fx="95%" fy="100%">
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
      <rect width="100%" height="100%" fill={`url(#${linId})`} />
      <rect width="100%" height="100%" fill={`url(#${leftId})`} />
      <rect width="100%" height="100%" fill={`url(#${rightId})`} />
    </svg>
  );
}

const BENEFIT_ICONS = [
  ShieldCheck,
  Database,
  Building2,
  FileText,
  Globe,
  Zap,
  AlertTriangle,
  BarChart3,
  Layers,
];

const HIGHLIGHT_ICONS = [BadgeCheck, Database, ShieldCheck, Globe, Layers, Zap];

export default function ApiProductPage({ content }: { content: ApiProductContent }) {
  const [activeStep, setActiveStep] = useState<number | null>(1);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [selectedApis, setSelectedApis] = useState<string[]>([
    content.cta.apiOptions[0] || content.seo.name,
  ]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isAllSelected = selectedApis.length === content.cta.apiOptions.length;

  const toggleSelectAll = () => {
    setSelectedApis(isAllSelected ? [] : [...content.cta.apiOptions]);
  };

  const toggleOption = (opt: string) => {
    setSelectedApis((prev) =>
      prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt]
    );
  };

  const handleSubmit = () => {
    if (!email.trim()) {
      openGlobalRegisterModal();
      return;
    }
    setSubmitted(true);
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: content.seo.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "All",
    provider: {
      "@type": "Organization",
      name: "DigitalRakshak",
      url: "https://digitalrakshak.com",
    },
    description: content.seo.description,
    keywords: content.seo.keywords,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const cardGridCols =
    content.whatCanYouDo.cards.length === 6
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5";

  return (
    <div className="align-center bg-black min-h-screen w-full font-[Inter] overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ── 1. HERO SECTION ── */}
      <section className="relative min-h-0 lg:min-h-[100dvh] overflow-hidden px-[5%] lg:px-[6%] flex flex-col justify-between pt-24 sm:pt-28 lg:pt-24 pb-12 sm:pb-16">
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

        <div className="relative z-10 flex-1 flex items-center py-4 lg:py-8">
          <div className="w-full max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-8 xl:gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col justify-between text-left">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-3">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-300" />
                  {content.hero.eyebrow}
                </span>
                <h1 className="text-white text-[clamp(28px,5vw,52px)] font-black leading-[1.12] tracking-tight">
                  {content.hero.h1}
                </h1>
                <p className="text-white text-[15px] sm:text-[18px] lg:text-[21px] font-medium mt-3 sm:mt-4">
                  {content.hero.subheading}
                </p>
              </div>

              <div className="mt-5 sm:mt-8 lg:mt-10">
                <p className="text-white/90 text-[14px] sm:text-[16px] lg:text-[18px] font-normal leading-relaxed max-w-[540px]">
                  {content.hero.paragraph}
                </p>
                <div className="flex gap-3 sm:gap-4 mt-5 sm:mt-6 items-center flex-wrap">
                  <button
                    type="button"
                    onClick={() => openGlobalRegisterModal()}
                    className="bg-[#B0DAFF] hover:bg-[#76bbf8] text-[#0a1e36] font-semibold text-[14px] sm:text-[15px] px-6 sm:px-8 py-2.5 sm:py-3 rounded-[18px] shadow-[2px_2px_11.4px_0px_#00000040,_5px_-2px_8.7px_0px_#0084FF6B_inset] transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span>Get API Access</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openGlobalRegisterModal()}
                    className="bg-white hover:bg-gray-100 text-[#0a1e36] font-semibold text-[14px] sm:text-[15px] px-6 sm:px-8 py-2.5 sm:py-3 rounded-[18px] shadow-[2px_2px_11.4px_0px_#00000040,_5px_-2px_8.7px_0px_#0084FF6B_inset] transition-all cursor-pointer"
                  >
                    Book a Meeting
                  </button>
                </div>

                {content.hero.highlights.length > 0 && (
                  <div className="flex items-center gap-3 sm:gap-4 mt-6 sm:mt-8 pt-4 border-t border-white/10 flex-wrap text-white/80 text-[12.5px] sm:text-[13.5px]">
                    {content.hero.highlights.map((hl, idx) => {
                      const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                      return (
                        <span key={hl} className="flex items-center gap-1.5">
                          <Icon className="w-4 h-4 text-[#76bbf8]" /> {hl}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 relative flex justify-center lg:justify-end items-center w-full mt-4 lg:mt-0">
              <div className="flex items-center gap-3 sm:gap-6 md:gap-8 w-full max-w-[650px] lg:max-w-none mx-auto">
                <div className="flex-[326] rounded-[16px] sm:rounded-[22px] lg:rounded-[26px] overflow-hidden shadow-2xl border border-white/10 aspect-[326/354] bg-[#f2f4f7]">
                  <img
                    alt={content.hero.dashboardAlt}
                    className="w-full h-full object-cover object-center"
                    src={imgFrame19}
                  />
                </div>

                <div className="flex-[175] flex flex-col justify-between self-stretch gap-2.5 sm:gap-4">
                  <div className="rounded-[12px] sm:rounded-[18px] lg:rounded-[22px] overflow-hidden shadow-2xl border border-white/10 aspect-square">
                    <img
                      alt="API feature preview"
                      className="w-full h-full object-cover"
                      src={imgRectangle6}
                    />
                  </div>
                  <div className="rounded-[12px] sm:rounded-[18px] lg:rounded-[22px] overflow-hidden shadow-2xl border border-white/10 aspect-square">
                    <img
                      alt="API verification analytics"
                      className="w-full h-full object-cover"
                      src={imgRectangle7}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. WHAT CAN YOU DO SECTION ── */}
      <section id="api-product" className="relative pt-10 sm:pt-14 pb-8 sm:pb-12 px-[5%] lg:px-[6%]">
        <div className="absolute left-[-10%] top-[-10%] w-full max-w-[848px] pointer-events-none select-none opacity-70 mix-blend-screen">
          <img alt="" className="w-full h-full object-contain" src={imgEllipse19} />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto">
          <h2 className="text-white text-[clamp(24px,4vw,42px)] font-bold text-center tracking-tight mb-3">
            {content.whatCanYouDo.heading}
          </h2>
          <p className="text-white/70 text-[15px] sm:text-[17px] text-center max-w-[780px] mx-auto mb-14 sm:mb-20">
            {content.whatCanYouDo.subheading}
          </p>

          <div className={`grid ${cardGridCols} gap-x-6 gap-y-10 sm:gap-y-14 justify-items-center`}>
            {content.whatCanYouDo.cards.map((c, i) => (
              <FeatureCard
                key={i}
                icon={imgSvgRepoIconCarrier}
                title={c.title}
                desc={c.desc}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. CAPABILITIES & OUTPUT PARAMETERS (Blue Border Box) ── */}
      <section className="relative py-8 sm:py-12 px-[5%] lg:px-[6%]">
        <div className="relative z-10 max-w-[1240px] mx-auto">
          <h2 className="text-white text-[24px] sm:text-[32px] lg:text-[36px] font-bold text-center tracking-tight mb-3">
            {content.capabilities.heading}
          </h2>
          <p className="text-white/70 text-[14px] sm:text-[16px] text-center max-w-[760px] mx-auto mb-10 sm:mb-14">
            {content.capabilities.subheading}
          </p>

          <div className="relative bg-[#040d24]/70 border-2 border-[#1677ff] rounded-[22px] p-6 sm:p-9 lg:p-12 shadow-[0_0_35px_rgba(22,119,255,0.35)] backdrop-blur-md">
            <div className="grid md:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 divide-y md:divide-y-0 md:divide-x divide-white/15">
              <div className="md:pr-8 lg:pr-12 pb-6 md:pb-0">
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative flex items-center justify-center size-7 flex-shrink-0">
                    <img alt="" className="w-[200%] h-[200%] max-w-none" src={imgEllipse22} />
                    <div className="absolute top-[1px] left-[-1px] z-10 overflow-hidden size-5">
                      <img alt="" className="w-full h-full" src={imgSvgRepoIconCarrier6} />
                    </div>
                  </div>
                  <h3 className="text-white text-[20px] sm:text-[23px] font-semibold leading-tight">
                    {content.capabilities.leftTitle}
                  </h3>
                </div>
                <p className="text-white/70 text-[13.5px] font-normal leading-relaxed mb-4 sm:mb-5">
                  {content.capabilities.leftSubtitle}
                </p>
                <ol className="text-white/90 text-[14px] sm:text-[15px] font-medium leading-[26px] list-decimal list-inside space-y-1.5 pl-1">
                  {content.capabilities.leftItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </div>

              <div className="pt-6 md:pt-0 md:pl-8 lg:pl-12">
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative flex items-center justify-center size-7 flex-shrink-0">
                    <img alt="" className="w-[200%] h-[200%] max-w-none" src={imgEllipse22} />
                    <div className="absolute top-[1px] left-[-1px] z-10 overflow-hidden size-5">
                      <img alt="" className="w-full h-full" src={imgSvgRepoIconCarrier6} />
                    </div>
                  </div>
                  <h3 className="text-white text-[20px] sm:text-[23px] font-semibold leading-tight">
                    {content.capabilities.rightTitle}
                  </h3>
                </div>
                <p className="text-white/70 text-[13.5px] font-normal leading-relaxed mb-4 sm:mb-5">
                  {content.capabilities.rightSubtitle}
                </p>
                <ol className="text-white/90 text-[14px] sm:text-[15px] font-medium leading-[26px] list-decimal list-inside space-y-1.5 pl-1">
                  {content.capabilities.rightItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </div>
            </div>

            {content.capabilities.requestInfo && content.capabilities.requestInfo.length > 0 && (
              <div className="mt-8 pt-6 border-t border-white/15 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {content.capabilities.requestInfo.map((info) => (
                  <div
                    key={info.label}
                    className="rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3"
                  >
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#76bbf8]">
                      {info.label}
                    </span>
                    <span className="block text-sm text-white/90 font-medium mt-0.5 break-words">
                      {info.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {content.capabilities.note && (
              <p className="mt-5 text-xs sm:text-[13px] text-white/65 leading-relaxed">
                {content.capabilities.note}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ── 4. CONNECT API SECTION ── */}
      <section className="relative pt-8 sm:pt-10 lg:pt-12 pb-7 sm:pb-9 px-[5%] lg:px-[6%] overflow-hidden">
        <div className="relative z-10 max-w-[1240px] mx-auto">
          <h2 className="text-white text-[24px] sm:text-[30px] lg:text-[36px] font-bold text-center tracking-tight mb-12 sm:mb-16">
            {content.connect.heading}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 xl:gap-20 items-start justify-items-center">
            <div className="w-full max-w-[543px] flex flex-col">
              <div className="w-full min-h-[190px] h-auto bg-gradient-to-b from-[#b2daff] to-[#92c8fc] border-2 border-[#54b4ff] rounded-[20px] p-6 sm:p-8 flex items-center shadow-[0_0_35px_rgba(84,180,255,0.45),0_0_12px_rgba(84,180,255,0.3)]">
                <p className="text-[#081a2e] text-[15px] sm:text-[16px] lg:text-[17px] font-normal leading-[1.65]">
                  {content.connect.blueBoxText}
                </p>
              </div>

              <h4 className="text-white font-bold text-[18px] sm:text-[20px] mt-8 mb-4">
                {content.connect.integrateHeading || "Integrate with:"}
              </h4>

              <div className="space-y-3 text-white/90 text-[14px] sm:text-[15px] font-medium pl-1">
                {content.connect.integrationOptions.map((opt, idx) => (
                  <div key={idx}>
                    {idx + 1}. {opt}
                  </div>
                ))}
              </div>

              {content.connect.bottomNote && (
                <p className="text-white/80 text-[13.5px] sm:text-[14.5px] leading-relaxed mt-6 pl-1">
                  {content.connect.bottomNote}
                </p>
              )}
            </div>

            <div className="w-full max-w-[543px] flex flex-col">
              <h3 className="text-white font-bold text-[22px] sm:text-[24px] mb-6">
                {content.connect.workflowsHeading}
              </h3>

              <div className="space-y-5 sm:space-y-6">
                {content.connect.workflows.map((wf) => (
                  <div
                    key={wf.title}
                    className="bg-gradient-to-r from-[#ebd6ff] via-[#e2c4ff] to-[#d8b0ff] border-2 border-[#d896ff] rounded-[20px] p-6 sm:px-8 sm:py-6 shadow-[0_0_30px_rgba(216,145,255,0.45),0_0_10px_rgba(216,145,255,0.3)] transition-transform duration-200 hover:scale-[1.01]"
                  >
                    <h4 className="text-[#090e24] font-bold text-[18px] sm:text-[19px] mb-2">
                      {wf.title}
                    </h4>
                    <p className="text-[#1a2038] text-[13px] sm:text-[14px] leading-relaxed font-normal">
                      {wf.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => openGlobalRegisterModal()}
              className="inline-flex items-center justify-center bg-[#b0daff] hover:bg-[#8ec7fc] text-[#081a2e] font-semibold text-[15px] sm:text-[16px] py-3.5 px-12 rounded-[18px] shadow-[0_4px_20px_rgba(0,0,0,0.35)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              Book a Demo
            </button>
          </div>
        </div>
      </section>

      {/* ── 5. HOW IT WORKS ── */}
      <section className="relative py-5 sm:py-7 px-[5%] lg:px-[6%] overflow-hidden bg-black">
        <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-[#1e3a8a]/20 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative z-10 max-w-[1240px] mx-auto">
          <h2 className="text-white text-[28px] sm:text-[34px] lg:text-[40px] font-bold text-center tracking-tight mb-12 sm:mb-16">
            {content.howItWorks.heading}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="w-full max-w-[420px] rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/10 relative bg-[#0b101d]">
                <img
                  src="/images/how-it-works-step.png"
                  alt="How it works illustration"
                  className="w-full h-auto object-cover block transition-all duration-500 ease-out"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col space-y-4 sm:space-y-4.5">
              {content.howItWorks.steps.map((step) => {
                const isActive = activeStep === step.id;
                return (
                  <div
                    key={step.id}
                    onClick={() => setActiveStep(isActive ? null : step.id)}
                    className={`cursor-pointer transition-all duration-300 ease-out select-none ${
                      isActive
                        ? "bg-white rounded-[22px] sm:rounded-[24px] p-6 sm:p-7 sm:px-8 border-2 border-[#5cb3ff] shadow-[0_6px_0_0_#38bdf8,0_16px_32px_rgba(56,189,248,0.28)]"
                        : "bg-white rounded-full py-4 px-6 sm:px-8 hover:bg-slate-100 shadow-[0_4px_12px_rgba(0,0,0,0.2)] hover:scale-[1.008] transition-all"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full shrink-0 transition-all duration-300 ${
                          isActive
                            ? "w-3 h-3 bg-[#38bdf8] shadow-[0_0_10px_#38bdf8]"
                            : "w-2.5 h-2.5 bg-[#cbd5e1]"
                        }`}
                      />
                      <h3 className="text-[#111827] text-[16px] sm:text-[18px] font-bold tracking-tight">
                        {step.title}
                      </h3>
                    </div>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                        isActive
                          ? "grid-rows-[1fr] opacity-100 mt-2"
                          : "grid-rows-[0fr] opacity-0 mt-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="space-y-2 text-[#4b5563] text-[13.5px] sm:text-[14.5px] leading-relaxed pt-2">
                          <p>{step.desc}</p>
                          {step.bullets && step.bullets.length > 0 && (
                            <div className="space-y-1.5 pl-3 text-[#374151]">
                              {step.bullets.map((b) => (
                                <div key={b} className="flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                                  <span>{b}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. WHY API MATTERS + USE CASES / REQUIREMENTS ── */}
      <section className="relative py-10 sm:py-14 px-[5%] lg:px-[6%]">
        <div className="absolute left-0 w-full max-w-[848px] pointer-events-none select-none opacity-65 mix-blend-screen z-50">
          <img alt="" className="w-full h-full object-contain" src={imgEllipse21} />
        </div>
        <div className="max-w-[1400px] mx-auto space-y-16 lg:space-y-20">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-white text-[clamp(24px,3vw,40px)] font-bold leading-tight mb-6">
                {content.whyMatters.heading}
              </h2>
              {content.whyMatters.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-white text-[15px] sm:text-[16px] lg:text-[18px] font-normal leading-relaxed mb-4"
                >
                  {p}
                </p>
              ))}
              {content.whyMatters.bullets.length > 0 && (
                <ul className="text-white/90 text-[14px] sm:text-[16px] font-normal leading-relaxed space-y-2 pl-1">
                  {content.whyMatters.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#76bbf8] shrink-0 mt-2.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="lg:col-span-7 flex items-center gap-4 sm:gap-5 w-full">
              <div className="flex-[581] rounded-[18px] overflow-hidden shadow-2xl border border-white/10">
                <img
                  alt={content.hero.dashboardAlt}
                  className="w-full h-auto rounded-[18px] object-cover block"
                  src={imgFrame20}
                />
              </div>

              <div className="flex-[288] flex flex-col justify-between self-stretch gap-3 sm:gap-4">
                <div className="rounded-[18px] overflow-hidden shadow-2xl border border-white/10">
                  <img
                    alt="API verification insights"
                    className="w-full h-auto rounded-[18px] object-cover block"
                    src={imgFrame22}
                  />
                </div>
                <div className="rounded-[18px] overflow-hidden shadow-2xl border border-white/10">
                  <img
                    alt="Compliance metrics"
                    className="w-full h-auto rounded-[18px] object-cover block"
                    src={imgFrame77}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="relative rounded-[24px] sm:rounded-[28px] bg-gradient-to-r from-[#0a1226]/90 via-[#0d1733]/90 to-[#120f2e]/90 border border-blue-500/20 p-8 sm:p-10 lg:p-12 shadow-[0_0_40px_rgba(22,119,255,0.15)]">
            <div className="max-w-[1100px] mx-auto grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <span className="text-[#76bbf8] text-xs font-semibold uppercase tracking-wider">
                  {content.whyMatters.bottomTag}
                </span>
                <h3 className="text-white text-[24px] sm:text-[30px] lg:text-[34px] font-bold leading-tight mt-1 mb-4">
                  {content.whyMatters.bottomTitle}
                </h3>
                {content.whyMatters.bottomParagraphs.map((bp, idx) => (
                  <p
                    key={idx}
                    className={`text-[14.5px] sm:text-[15.5px] leading-relaxed ${
                      idx === 0 ? "text-white/85 mb-4" : "text-white/70"
                    }`}
                  >
                    {bp}
                  </p>
                ))}
              </div>

              <div className="lg:col-span-7 bg-[#050b1a]/60 border border-white/10 rounded-[20px] p-6 sm:p-7">
                <p className="text-[14px] sm:text-[15px] font-semibold mb-4 text-[#B0DAFF]">
                  {content.whyMatters.comparisonTitle}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {content.whyMatters.comparisonItems.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-white/90 text-[13.5px] sm:text-[14.5px]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#76bbf8] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. KEY BENEFITS SECTION ── */}
      <section className="relative py-10 sm:py-14 px-[5%] lg:px-[6%] overflow-hidden bg-black">
        <div className="absolute right-[5%] top-[10%] w-[500px] h-[500px] bg-purple-900/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute left-[5%] bottom-[10%] w-[500px] h-[500px] bg-indigo-900/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-[1320px] mx-auto relative z-10">
          <h2 className="text-white text-[28px] sm:text-[36px] lg:text-[42px] font-bold text-center tracking-tight mb-12 sm:mb-16">
            {content.keyBenefits.heading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 justify-items-center">
            {content.keyBenefits.benefits.map((benefit, idx) => {
              const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
              return (
                <div
                  key={idx}
                  className="relative w-full max-w-[406px] min-h-[260px] sm:min-h-[280px] rounded-[18px] border-[2px] border-[#DFC6FF] p-6 sm:p-8 flex flex-col justify-start overflow-hidden group hover:scale-[1.015] hover:shadow-[0_0_35px_rgba(223,198,255,0.3)] transition-all duration-300"
                >
                  <BenefitCardGlow idSuffix={`${content.slug}-${idx}`} />

                  <div className="relative z-10 flex items-center gap-3.5 mb-5 sm:mb-6">
                    <div className="w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] rounded-full bg-[#1b2234]/90 border border-white/20 flex items-center justify-center shrink-0 shadow-inner group-hover:border-white/40 transition-colors">
                      <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white stroke-[1.8]" />
                    </div>
                    <h3 className="text-white font-bold text-[19px] sm:text-[22px] leading-[1.25] tracking-tight">
                      {benefit.title}
                    </h3>
                  </div>

                  <p className="relative z-10 text-white/85 text-[14.5px] sm:text-[16px] leading-[1.6] font-normal">
                    {benefit.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 8. FAQ SECTION ── */}
      <section id="faqs" className="relative py-12 sm:py-16 px-[5%] lg:px-[6%] bg-black">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-white text-[clamp(28px,3vw,42px)] font-bold mb-2 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-white/70 text-[15px] sm:text-[17px] mb-10">
            {content.faqs.subtitle}
          </p>

          <div className="divide-y divide-white/20">
            {content.faqs.items.map((item, i) => (
              <div key={i}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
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
                        transform: openFaqIndex === i ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                    />
                  </div>
                </button>
                {openFaqIndex === i && (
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

      {/* ── 9. CTA SECTION ── */}
      <section id="contact" className="relative py-8 sm:py-12 px-[5%] lg:px-[6%]">
        <div className="max-w-[1400px] mx-auto">
          <div className="bg-[#0e1424] border border-white/15 rounded-[28px] sm:rounded-[36px] lg:rounded-[40px] overflow-hidden grid lg:grid-cols-12 shadow-[0_0_50px_rgba(22,119,255,0.2)]">
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs font-semibold tracking-wider uppercase mb-3">
                  {content.cta.badge}
                </span>
                <h2 className="text-white text-[28px] sm:text-[34px] lg:text-[40px] font-bold leading-tight">
                  {content.cta.heading}
                </h2>
                <p className="text-white/80 text-[14px] sm:text-[16px] font-normal leading-relaxed mt-2 mb-6">
                  {content.cta.description}
                </p>

                {submitted ? (
                  <div className="bg-emerald-950/60 border border-emerald-500/30 rounded-[20px] p-6 text-center my-6">
                    <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                    <h4 className="text-white font-bold text-lg mb-1">Request Received!</h4>
                    <p className="text-white/80 text-sm">
                      Our verification API specialist will reach out to you shortly.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="relative">
                      <label className="block text-white/90 text-[13.5px] font-medium mb-1.5">
                        Select Requirement - API List:
                      </label>
                      <button
                        type="button"
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        className="w-full flex items-center justify-between bg-[#151c30] text-white text-[14px] sm:text-[15px] rounded-[16px] px-4 py-3 border border-white/15 hover:border-blue-400/50 transition-colors text-left cursor-pointer"
                      >
                        <span className="truncate pr-2">
                          {isAllSelected
                            ? "All Options Selected"
                            : selectedApis.length === 0
                              ? "Select APIs..."
                              : selectedApis.length === 1
                                ? selectedApis[0]
                                : `${selectedApis.length} options selected`}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-white/70 shrink-0 transition-transform ${
                            dropdownOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {dropdownOpen && (
                        <div className="absolute top-[calc(100%+6px)] left-0 right-0 z-50 bg-[#12192d] border border-blue-400/30 rounded-[18px] p-3 shadow-2xl space-y-1 backdrop-blur-xl">
                          <div
                            onClick={toggleSelectAll}
                            className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-white/10 cursor-pointer border-b border-white/10 pb-2 text-[13.5px] font-semibold text-[#76bbf8]"
                          >
                            <div
                              className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                                isAllSelected ? "bg-[#76bbf8] border-[#76bbf8]" : "border-white/40"
                              }`}
                            >
                              {isAllSelected && (
                                <Check className="w-3 h-3 text-[#0a1e36] stroke-[3]" />
                              )}
                            </div>
                            <span>Select All Options</span>
                          </div>

                          <div className="max-h-56 overflow-y-auto space-y-1 pt-1">
                            {content.cta.apiOptions.map((opt) => {
                              const selected = selectedApis.includes(opt);
                              return (
                                <div
                                  key={opt}
                                  onClick={() => toggleOption(opt)}
                                  className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-white/10 cursor-pointer text-[13.5px] text-white/90"
                                >
                                  <div
                                    className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                                      selected ? "bg-[#76bbf8] border-[#76bbf8]" : "border-white/30"
                                    }`}
                                  >
                                    {selected && (
                                      <Check className="w-3 h-3 text-[#0a1e36] stroke-[3]" />
                                    )}
                                  </div>
                                  <span>{opt}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>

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

                    <div className="pt-2 grid sm:grid-cols-2 gap-3.5">
                      <button
                        type="button"
                        onClick={handleSubmit}
                        className="bg-[#B0DAFF] hover:bg-[#76bbf8] text-[#0a1e36] font-bold text-[14px] sm:text-[15px] py-3.5 px-5 rounded-[16px] shadow-lg transition-all flex flex-col items-center justify-center text-center cursor-pointer"
                      >
                        <span>Get API Access</span>
                        <span className="text-[11px] font-normal text-[#0a1e36]/80 mt-0.5">
                          Fit into your workflow
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => openGlobalRegisterModal()}
                        className="bg-white/10 hover:bg-white/20 text-white font-bold text-[14px] sm:text-[15px] py-3.5 px-5 rounded-[16px] border border-white/20 transition-all flex flex-col items-center justify-center text-center cursor-pointer"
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

            <div className="lg:col-span-6 bg-gradient-to-br from-[#0c1428] via-[#091024] to-[#040817] p-7 sm:p-10 lg:p-12 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-center">
              <div className="rounded-[20px] bg-[#020510] border border-blue-500/25 p-5 sm:p-6 shadow-2xl relative overflow-hidden font-mono text-[12.5px] sm:text-[13.5px]">
                <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-white/10 font-sans">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                    <span className="text-white/60 text-xs ml-2 font-mono">
                      {content.cta.endpointLabel}
                    </span>
                  </div>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold">
                    200 OK
                  </span>
                </div>

                <div className="space-y-1.5 text-blue-200">
                  <p className="text-white/50">{`// ${content.cta.jsonComment}`}</p>
                  {content.cta.jsonFields.map((field) => (
                    <p key={field.key}>
                      <span className="text-[#ff7b72]">&quot;{field.key}&quot;</span>:{" "}
                      <span
                        className={
                          field.type === "number"
                            ? "text-[#79c0ff]"
                            : field.type === "success"
                              ? "text-[#7ee787]"
                              : "text-[#a5d6ff]"
                        }
                      >
                        {field.type === "number" ? field.value : `"${field.value}"`}
                      </span>
                    </p>
                  ))}
                </div>

                <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between font-sans text-xs text-white/60">
                  <span>{content.cta.terminalTitle}</span>
                  <span className="text-[#76bbf8] flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Structured JSON
                  </span>
                </div>
              </div>

              <p className="text-white/60 text-xs text-center mt-4">
                {content.cta.footerNote}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
