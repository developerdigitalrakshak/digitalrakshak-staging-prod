"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Sparkles,
  UserCheck,
  Building2,
  FileCheck,
  Code,
  Landmark,
  BookOpen,
  Lightbulb,
  Cpu,
  ListChecks,
  TrendingUp,
  Search,
  ArrowUpRight,
} from "lucide-react";

interface TopicItem {
  id: number;
  badge: string;
  category: string;
  title: string;
  description: string;
  image: string;
  href: string;
  IconComponent: React.ElementType;
}

interface ArticleItem {
  id: number;
  category: string;
  title: string;
  summary: string;
  image: string;
  href: string;
}

const topics: TopicItem[] = [
  {
    id: 1,
    badge: "IDENTITY & e-KYC",
    category: "Identity Verification & e-KYC",
    title: "Identity Verification & e-KYC",
    description:
      "Learn about digital identity verification, KYC processes, document authentication, biometric verification and secure customer onboarding.",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80",
    href: "/identity-ekyc",
    IconComponent: UserCheck,
  },
  {
    id: 2,
    badge: "BUSINESS & KYB",
    category: "Business Verification & KYB",
    title: "Business Verification & KYB",
    description:
      "Understand business verification, company registration checks, GSTIN validation, MSME verification and the importance of due diligence before onboarding business partners.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    href: "/gst-verification-api",
    IconComponent: Building2,
  },
  {
    id: 3,
    badge: "BACKGROUND CHECKS",
    category: "Background Verification",
    title: "Background Verification",
    description:
      "Explore employee background verification processes, employment checks, education verification, address checks and responsible hiring practices.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    href: "/employee-background-verification",
    IconComponent: FileCheck,
  },
  {
    id: 4,
    badge: "APIs & TECHNOLOGY",
    category: "Verification APIs & Technology",
    title: "Verification APIs & Technology",
    description:
      "Understand how verification APIs work, how businesses can integrate them and how automation can support digital verification workflows.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
    href: "/services",
    IconComponent: Code,
  },
  {
    id: 5,
    badge: "FINANCIAL & DOCUMENT",
    category: "Financial & Document Verification",
    title: "Financial & Document Verification",
    description:
      "Learn about bank account verification, PAN validation, ITR verification, document checks and other financial verification processes.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
    href: "/bank-account-verification",
    IconComponent: Landmark,
  },
];

const latestArticles: ArticleItem[] = [
  {
    id: 1,
    category: "Background Verification",
    title: "Why Every Company Needs Employee Background Verification Before Hiring",
    summary:
      "Hiring the right employees involves more than reviewing resumes and conducting interviews. Employee background verification helps organisations validate important candidate information and make more informed recruitment decisions.",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80",
    href: "/employee-background-verification",
  },
  {
    id: 2,
    category: "Background Verification",
    title: "Employee Background Verification Process in India: Step-by-Step Guide",
    summary:
      "Understand how employee background verification works in India, including identity checks, employment history, education verification, address checks and the information employers may need during the process.",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
    href: "/employee-background-verification",
  },
];

const whyReadItems = [
  {
    title: "Practical explanations",
    desc: "Understand verification concepts without unnecessary technical complexity.",
    icon: BookOpen,
  },
  {
    title: "Business-focused insights",
    desc: "Learn how verification processes support onboarding, hiring and business decisions.",
    icon: Lightbulb,
  },
  {
    title: "Technology guidance",
    desc: "Explore APIs, automation and digital verification workflows.",
    icon: Cpu,
  },
  {
    title: "Process-oriented information",
    desc: "Understand the steps, requirements and considerations involved in different verification checks.",
    icon: ListChecks,
  },
  {
    title: "Industry-relevant topics",
    desc: "Stay informed about developments in identity, business and background verification.",
    icon: TrendingUp,
  },
];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("All");

  const topicFilters = ["All", ...topics.map((t) => t.title)];

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return topics.filter((item) => {
      const matchesTopic = selectedTopic === "All" || item.title === selectedTopic;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesTopic && matchesQuery;
    });
  }, [searchQuery, selectedTopic]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return latestArticles.filter((article) => {
      const matchesTopic =
        selectedTopic === "All" || article.category === selectedTopic;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesTopic && matchesQuery;
    });
  }, [searchQuery, selectedTopic]);

  return (
    <div className="relative min-h-screen bg-[#02050f] text-white pt-24 sm:pt-28 pb-16 overflow-hidden">
      {/* ── AMBIENT BACKGROUND GLOWS ── */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none -z-10">
        <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px]" />
        <div className="absolute top-32 right-1/4 w-[450px] h-[450px] bg-indigo-600/10 rounded-full blur-[130px]" />
      </div>

      {/* ── 1. HERO BANNER ── */}
      <section className="relative px-[5%] lg:px-[6%] py-10 lg:py-14">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 font-semibold text-xs uppercase tracking-wider shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#76bbf8] animate-pulse" />
                <span>DigitalRakshak • Secure. Swift. Compliant.</span>
              </div>

              <h1 className="font-extrabold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-white leading-[1.12] tracking-tight">
                Digital Verification{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#76bbf8] via-blue-400 to-indigo-300">
                  Insights &amp; Guides
                </span>
              </h1>

              <p className="text-[#76bbf8] font-semibold text-base sm:text-lg">
                Practical Knowledge for a More Trusted Digital World
              </p>

              <div className="space-y-3 text-white/75 text-sm sm:text-base leading-relaxed max-w-2xl">
                <p>
                  Explore expert insights, practical guides and industry updates on identity verification, KYC, business verification, employee background checks and digital verification technologies.
                </p>
                <p>
                  Whether you are improving customer onboarding, strengthening business verification processes or integrating verification APIs, our resources help you understand the processes, requirements and technologies behind digital trust.
                </p>
                <p>
                  Explore our latest articles and discover practical ways to make verification simpler, more reliable and more efficient.
                </p>
              </div>

              {/* Article Search Field */}
              <div className="pt-2 max-w-xl">
                <div className="relative">
                  <Search className="w-4 h-4 text-white/45 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search topics or articles (e.g. KYC, KYB, Background Verification, APIs)..."
                    aria-label="Search articles and topics"
                    className="w-full bg-[#070e20]/90 text-white placeholder-white/45 pl-11 pr-4 py-3.5 rounded-[16px] border border-white/15 focus:outline-none focus:border-[#76bbf8] text-sm shadow-inner transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="#latest-articles"
                  className="inline-flex items-center justify-center gap-2 bg-[#B0DAFF] hover:bg-[#76bbf8] text-[#0a1e36] font-bold text-sm sm:text-base px-8 py-3.5 rounded-[16px] shadow-[0_0_25px_rgba(118,187,248,0.35)] hover:scale-[1.02] transition-all"
                >
                  <span>Latest Articles &amp; Insights</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm sm:text-base px-8 py-3.5 rounded-[16px] border border-white/15 transition-all"
                >
                  <span>Explore DigitalRakshak Solutions</span>
                </Link>
              </div>
            </div>

            {/* Right Featured Article Preview Card */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-[32px] blur-2xl pointer-events-none" />

              <div className="relative bg-[#070e20]/80 backdrop-blur-2xl rounded-[28px] border border-white/15 p-6 sm:p-8 space-y-5 shadow-2xl">
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <span className="flex items-center gap-1.5 text-xs text-[#76bbf8] font-semibold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-[#76bbf8]" />
                    Featured Article
                  </span>
                  <span className="bg-blue-500/15 border border-blue-400/30 text-blue-300 text-[10px] px-2.5 py-0.5 rounded-full font-mono font-bold tracking-wider uppercase">
                    Background Verification
                  </span>
                </div>

                <div className="space-y-3">
                  <span className="text-[11px] font-bold text-indigo-400 tracking-widest uppercase">
                    Category: Background Verification
                  </span>
                  <h3 className="text-white font-extrabold text-lg sm:text-xl leading-snug">
                    Why Every Company Needs Employee Background Verification Before Hiring
                  </h3>
                  <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                    Hiring the right employees involves more than reviewing resumes and conducting interviews. Employee background verification helps organisations validate important candidate information and make more informed recruitment decisions.
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <a
                    href="#latest-articles"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#76bbf8] hover:text-blue-300 transition-colors group"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. EXPLORE TOPICS ── */}
      <section id="topics" className="relative px-[5%] lg:px-[6%] py-10 sm:py-14">
        <div className="max-w-[1240px] mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-semibold text-blue-300 uppercase tracking-widest bg-blue-500/10 border border-blue-400/30 px-3.5 py-1.5 rounded-full shadow-sm">
              Topics
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-4 mb-3">
              Explore Topics
            </h2>
          </div>

          {/* Topic Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {topicFilters.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedTopic === topic
                    ? "bg-[#B0DAFF] text-[#0a1e36] shadow-md shadow-blue-500/20"
                    : "bg-[#070e20] text-white/70 hover:text-white border border-white/10 hover:border-white/20"
                }`}
              >
                {topic}
              </button>
            ))}
          </div>

          {/* Topics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredTopics.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group relative flex flex-col rounded-[24px] bg-[#070e20]/80 hover:bg-[#0c142b] border border-white/10 hover:border-blue-400/40 shadow-xl overflow-hidden transition-all duration-300 min-h-[400px]"
              >
                {/* Image */}
                <div className="relative w-full h-[180px] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070e20] via-transparent to-transparent opacity-90" />

                  {/* Icon Badge */}
                  <div className="absolute bottom-3 left-5 z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-[#070e20] shadow-md border border-white/20 text-[#76bbf8] group-hover:scale-110 group-hover:border-blue-400 transition-all">
                    <item.IconComponent className="w-5 h-5" />
                  </div>
                </div>

                {/* Content */}
                <div className="relative flex flex-col flex-grow p-5 sm:p-6 pt-3">
                  <div className="flex items-center justify-between text-[11px] text-white/50 mb-2">
                    <span className="font-bold uppercase tracking-wider text-[#76bbf8] font-mono">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug mb-2 group-hover:text-blue-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-white/65 text-xs sm:text-sm leading-relaxed mb-4 flex-grow">
                    {item.description}
                  </p>

                  {/* Footer Row */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-semibold text-[#76bbf8] group-hover:text-blue-300">
                    <span>Explore Solution</span>
                    <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#76bbf8] group-hover:text-[#0a1e36] transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. LATEST ARTICLES & INSIGHTS ── */}
      <section id="latest-articles" className="relative px-[5%] lg:px-[6%] py-10 sm:py-14">
        <div className="max-w-[1240px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-semibold text-blue-300 uppercase tracking-widest bg-blue-500/10 border border-blue-400/30 px-3.5 py-1.5 rounded-full shadow-sm">
              Articles
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-4 mb-3">
              Latest Articles &amp; Insights
            </h2>
            <p className="text-white/70 text-base sm:text-lg">
              Stay informed with practical articles, step-by-step guides and useful information for businesses working with digital verification.
            </p>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="text-center py-12 rounded-[24px] bg-[#070e20]/60 border border-white/10">
              <p className="text-white/70 text-sm sm:text-base">
                No matching articles found for your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedTopic("All");
                }}
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B0DAFF] text-[#0a1e36] font-semibold text-xs sm:text-sm cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {filteredArticles.map((article) => (
                <div
                  key={article.id}
                  className="group relative flex flex-col rounded-[24px] bg-[#070e20]/80 hover:bg-[#0c142b] border border-white/10 hover:border-blue-400/40 shadow-xl overflow-hidden transition-all duration-300"
                >
                  <div className="relative w-full h-[210px] overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070e20] via-transparent to-transparent opacity-90" />
                  </div>

                  <div className="flex flex-col flex-grow p-6 sm:p-8">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#76bbf8] font-mono mb-2">
                      Category: {article.category}
                    </span>

                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug mb-3 group-hover:text-blue-300 transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-white/70 text-sm leading-relaxed mb-6 flex-grow">
                      {article.summary}
                    </p>

                    <div className="pt-4 border-t border-white/10">
                      <Link
                        href={article.href}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#76bbf8] hover:text-blue-300 transition-colors group/link"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── 4. WHY READ DIGITALRAKSHAK RESOURCES? ── */}
      <section className="relative px-[5%] lg:px-[6%] py-10 sm:py-14">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Narrative */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 font-medium text-xs shadow-sm uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#76bbf8] animate-pulse" />
                <span>Knowledge Hub</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight">
                Why Read DigitalRakshak{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#76bbf8] to-purple-400">
                  Resources?
                </span>
              </h2>

              <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
                {whyReadItems.map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-3 bg-[#070e20] p-4 rounded-xl border border-white/10 ${
                      idx === whyReadItems.length - 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <item.icon className="w-5 h-5 text-[#76bbf8] flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block text-sm text-white">
                        {item.title}:
                      </span>
                      <span className="text-xs text-white/65 leading-relaxed">
                        {item.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Decision Card */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-[32px] blur-2xl opacity-40 group-hover:opacity-60 transition duration-700 pointer-events-none" />

              <div className="relative bg-[#070e20]/90 rounded-[28px] p-7 sm:p-9 shadow-2xl border border-white/15 text-white flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-blue-400 font-mono tracking-wider uppercase">
                      DIGITAL TRUST
                    </span>
                    <span className="bg-blue-500/15 border border-blue-400/30 text-blue-300 text-[10px] px-2.5 py-0.5 rounded-full font-semibold uppercase tracking-wider">
                      SECURE • SWIFT • COMPLIANT
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                    Stay Informed. Make Better Verification Decisions.
                  </h3>

                  <p className="text-white/75 text-sm sm:text-base leading-relaxed">
                    The right information can help businesses build more reliable verification processes.
                  </p>

                  <p className="text-white/65 text-sm leading-relaxed">
                    Explore our articles, learn about digital verification technologies and discover how structured verification workflows can support your business requirements.
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 bg-[#B0DAFF] hover:bg-[#76bbf8] text-[#0a1e36] font-bold text-sm px-6 py-3 rounded-[14px] shadow-[0_0_20px_rgba(118,187,248,0.25)] transition-all"
                  >
                    <span>Explore DigitalRakshak Solutions</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. CLOSING CTA SECTION ── */}
      <section className="relative px-[5%] lg:px-[6%] pt-6 pb-12 sm:pt-8 sm:pb-16">
        <div className="max-w-[1240px] mx-auto rounded-[32px] bg-gradient-to-r from-[#0d1c3e] via-[#091530] to-[#120f2e] border border-blue-500/30 p-8 sm:p-12 lg:p-16 shadow-[0_0_50px_rgba(22,119,255,0.25)] text-center relative overflow-hidden">
          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-300 bg-blue-500/15 border border-blue-400/30 px-3.5 py-1.5 rounded-full inline-block">
              DigitalRakshak Verification Suite
            </span>

            <h2 className="text-white font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
              Need a Verification Solution?
            </h2>

            <p className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Talk to our team about identity verification, business validation, background screening or API integration.
            </p>

            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 bg-[#B0DAFF] hover:bg-[#76bbf8] text-[#0a1e36] font-bold px-8 py-3.5 rounded-[16px] transition-all shadow-md active:scale-95 text-sm sm:text-base"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-3.5 rounded-[16px] border border-white/15 transition-all text-sm sm:text-base"
              >
                <span>Explore DigitalRakshak Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
