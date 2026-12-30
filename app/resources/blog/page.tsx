"use client";

import { InquiryStatus } from "@/components/inquiry-status";
import { useNewsletterForm } from "@/hooks/use-inquiry-form";
import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  UserCheck,
  Building2,
  FileCheck,
  Code,
  Search,
  Sparkles,
  Calendar,
  User,
  Mail,
  CheckCircle2,
} from "lucide-react";
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  SERVICE_TABS_DATA,
} from "./articles";

const SERVICE_FEATURE_CARDS = [
  {
    title: "Identity & KYC",
    description:
      "Explore identity verification, e-KYC, PAN checks, DigiLocker, face match, liveness and KYC OCR topics.",
    cta: "Explore Identity Guides →",
    href: "/identity-ekyc",
    icon: UserCheck,
  },
  {
    title: "API Services",
    description:
      "Read about verification APIs, integration workflows, request handling and available API use cases.",
    cta: "Explore API Guides →",
    href: "/services",
    icon: Code,
  },
  {
    title: "Background Verification",
    description:
      "Learn about employee screening, employment checks, education verification and responsible hiring.",
    cta: "Explore BGV Guides →",
    href: "/employee-background-verification",
    icon: FileCheck,
  },
  {
    title: "Business Verification",
    description:
      "Explore business validation, GSTIN, MSME Udyam, Shop & Establishment and due diligence topics.",
    cta: "Explore Business Guides →",
    href: "/gst-verification-api",
    icon: Building2,
  },
];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeServiceTab, setActiveServiceTab] = useState<"api" | "bgv" | "identity">("api");
  const [selectedServiceChip, setSelectedServiceChip] = useState<string>("All APIs");
  const [visibleCount, setVisibleCount] = useState<number>(6);

  // Newsletter state
  const {
    email: newsletterEmail,
    setEmail: setNewsletterEmail,
    subscribed: newsletterSuccess,
    sending,
    error,
    subscribe,
  } = useNewsletterForm();
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  const latestBlog = useMemo(
    () => BLOG_ARTICLES.find((a) => a.isLatest) ?? BLOG_ARTICLES[0],
    []
  );

  const popularBlogs = useMemo(
    () => BLOG_ARTICLES.filter((a) => a.isPopular).slice(0, 4),
    []
  );

  const activeTabConfig = useMemo(
    () => SERVICE_TABS_DATA.find((t) => t.id === activeServiceTab) ?? SERVICE_TABS_DATA[0],
    [activeServiceTab]
  );

  const activeCategoryMeta = useMemo(
    () => BLOG_CATEGORIES.find((c) => c.id === selectedCategory) ?? BLOG_CATEGORIES[0],
    [selectedCategory]
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.displayCategory.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const serviceTabArticles = useMemo(() => {
    return BLOG_ARTICLES.filter((article) => {
      if (article.serviceTab !== activeServiceTab) return false;
      if (selectedServiceChip === "All APIs" || selectedServiceChip === "All Topics") {
        return true;
      }
      return article.serviceTags.includes(selectedServiceChip);
    });
  }, [activeServiceTab, selectedServiceChip]);

  const handleServiceTabChange = (tabId: "api" | "bgv" | "identity") => {
    setActiveServiceTab(tabId);
    const nextTab = SERVICE_TABS_DATA.find((t) => t.id === tabId);
    setSelectedServiceChip(nextTab?.chips[0] ?? "All Topics");
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterError("");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(newsletterEmail.trim())) {
      setNewsletterError("Please enter a valid business email address.");
      return;
    }
    if (!newsletterConsent) {
      setNewsletterError("Please agree to receive email updates from DigitalRakshak.");
      return;
    }
    void subscribe(e);
  };

  return (
    <div className="relative min-h-screen bg-[#02050f] text-white pt-24 sm:pt-28 pb-16 overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none -z-10">
        <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px]" />
        <div className="absolute top-32 right-1/4 w-[450px] h-[450px] bg-indigo-600/10 rounded-full blur-[130px]" />
      </div>

      {/* ── 1. TOP HERO SECTION ── */}
      <section className="relative px-[5%] lg:px-[6%] py-8 sm:py-10">
        <div className="max-w-[1240px] mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 font-semibold text-xs uppercase tracking-wider shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#76bbf8] animate-pulse" />
            <span>DigitalRakshak • Secure. Swift. Compliant.</span>
          </div>

          <h1 className="font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white leading-[1.12] tracking-tight">
            Our Blogs
          </h1>

          <p className="text-[#76bbf8] font-semibold text-base sm:text-xl max-w-3xl mx-auto">
            Explore insights on digital identity, verification and business trust.
          </p>

          <p className="text-white/75 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
            Read practical guides, industry perspectives and useful updates on identity verification, KYC, business validation, employee background screening and verification technology. Our articles are created to help businesses understand verification processes and make informed decisions.
          </p>

          {/* Search Bar */}
          <div className="pt-2 max-w-xl mx-auto">
            <div className="relative">
              <Search className="w-4 h-4 text-white/45 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles and topics (e.g. KYC, KYB, Background Verification, APIs)..."
                aria-label="Search articles and topics"
                className="w-full bg-[#070e20]/90 text-white placeholder-white/45 pl-11 pr-4 py-3.5 rounded-[16px] border border-white/15 focus:outline-none focus:border-[#76bbf8] text-sm shadow-inner transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. THE LATEST BLOG & MOST POPULAR BLOGS ── */}
      <section className="relative px-[5%] lg:px-[6%] py-8 sm:py-12">
        <div className="max-w-[1240px] mx-auto grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: The Latest Blog */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-[#76bbf8]" />
              <h2 className="text-lg sm:text-xl font-bold text-white uppercase tracking-wide">
                The Latest Blog
              </h2>
            </div>

            <Link
              href={`/resources/blog/${latestBlog.slug}`}
              className="group flex-1 flex flex-col rounded-[24px] bg-[#070e20]/85 hover:bg-[#0c142b] border border-white/15 hover:border-blue-400/50 overflow-hidden shadow-2xl transition-all duration-300"
            >
              <div className="relative w-full aspect-[16/9] overflow-hidden">
                <Image
                  src={latestBlog.image}
                  alt={latestBlog.imageAlt}
                  fill
                  className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070e20] via-transparent to-transparent" />
                <span className="absolute top-4 left-4 bg-blue-500/20 backdrop-blur-md border border-blue-400/40 text-blue-200 text-xs font-semibold px-3 py-1 rounded-full">
                  Category: {latestBlog.displayCategory}
                </span>
              </div>

              <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between space-y-4">
                <div className="space-y-3">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-blue-300 transition-colors leading-snug">
                    {latestBlog.title}
                  </h3>
                  <p className="text-white/75 text-sm sm:text-base leading-relaxed">
                    {latestBlog.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-white/50">
                    {latestBlog.author} • {latestBlog.publishedDate}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#76bbf8] group-hover:text-blue-300">
                    Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* Right: Most Popular Blogs */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <h2 className="text-lg sm:text-xl font-bold text-white uppercase tracking-wide">
                Most Popular Blogs
              </h2>
            </div>

            <div className="flex-1 flex flex-col gap-3.5">
              {popularBlogs.map((post) => (
                <Link
                  key={post.slug}
                  href={`/resources/blog/${post.slug}`}
                  className="group flex flex-col justify-between p-4 sm:p-5 rounded-[18px] bg-[#070e20]/80 hover:bg-[#0c142b] border border-white/10 hover:border-blue-400/40 transition-all"
                >
                  <div className="space-y-1.5">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#76bbf8] font-mono">
                      [{post.displayCategory}]
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-blue-300 transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs text-white/65 leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. SERVICE / RESOURCE FEATURE CARDS (4 COMPACT CARDS) ── */}
      <section className="relative px-[5%] lg:px-[6%] py-8 sm:py-10">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICE_FEATURE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                href={card.href}
                className="group flex flex-col justify-between p-5 sm:p-6 rounded-[20px] bg-[#070e20]/80 hover:bg-[#0c142b] border border-white/10 hover:border-blue-400/45 transition-all duration-300"
              >
                <div>
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-400/30 text-[#76bbf8] group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 text-xs font-semibold text-[#76bbf8] group-hover:text-blue-300">
                  {card.cta}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── 4. TOPIC CATEGORIES – "WHAT WE WRITE ABOUT" ── */}
      <section id="topics" className="relative px-[5%] lg:px-[6%] py-8 sm:py-12">
        <div className="max-w-[1240px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-xs font-semibold text-blue-300 uppercase tracking-widest bg-blue-500/10 border border-blue-400/30 px-3.5 py-1.5 rounded-full">
              Topic Categories
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-4 mb-3">
              What We Write About
            </h2>
            <p className="text-white/70 text-sm sm:text-base">
              Explore practical information, verification explainers and business-focused guidance across the areas that shape digital trust.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-5">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setVisibleCount(6);
                }}
                title={cat.description}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#B0DAFF] text-[#0a1e36] shadow-md shadow-blue-500/20"
                    : "bg-[#070e20] text-white/75 hover:text-white border border-white/10 hover:border-white/25"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <p className="text-center text-xs sm:text-sm text-[#76bbf8]/90 mb-8 max-w-2xl mx-auto">
            {activeCategoryMeta.description}
          </p>

          {/* ── 5. BLOG LISTING / ARTICLE CARDS ── */}
          {filteredArticles.length === 0 ? (
            <div className="text-center py-12 rounded-[24px] bg-[#070e20]/60 border border-white/10">
              <p className="text-white/70 text-sm sm:text-base">
                No published articles matched your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B0DAFF] text-[#0a1e36] font-semibold text-xs sm:text-sm cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.slice(0, visibleCount).map((article) => (
                  <Link
                    key={article.slug}
                    href={`/resources/blog/${article.slug}`}
                    className="group flex flex-col rounded-[22px] bg-[#070e20]/80 hover:bg-[#0c142b] border border-white/10 hover:border-blue-400/45 shadow-xl overflow-hidden transition-all duration-300"
                  >
                    <div className="relative w-full aspect-[16/10] overflow-hidden">
                      <Image
                        src={article.image}
                        alt={article.imageAlt}
                        fill
                        className="object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070e20] via-transparent to-transparent opacity-85" />
                    </div>

                    <div className="flex flex-col flex-grow p-5 sm:p-6">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#76bbf8] font-mono mb-2">
                        {article.displayCategory}
                      </span>

                      <h3 className="text-lg font-bold text-white leading-snug mb-2 group-hover:text-blue-300 transition-colors">
                        {article.title}
                      </h3>

                      <p className="text-white/65 text-xs sm:text-sm leading-relaxed mb-4 flex-grow line-clamp-3">
                        {article.excerpt}
                      </p>

                      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/55">
                        <span className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-[#76bbf8]" />
                          {article.author}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#76bbf8]" />
                          {article.publishedDate}
                        </span>
                      </div>

                      <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#76bbf8] group-hover:text-blue-300">
                        <span>Read More</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {visibleCount < filteredArticles.length && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 6)}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-[16px] bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-all cursor-pointer"
                  >
                    Load More Articles
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ── 6. SERVICE TABS / FILTER SECTIONS ── */}
      <section className="relative px-[5%] lg:px-[6%] py-8 sm:py-12">
        <div className="max-w-[1240px] mx-auto rounded-[28px] bg-[#070e20]/80 border border-white/10 p-6 sm:p-10 space-y-6">
          {/* 3 Main Service Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
            {SERVICE_TABS_DATA.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleServiceTabChange(tab.id)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeServiceTab === tab.id
                    ? "bg-[#B0DAFF] text-[#0a1e36] shadow-md"
                    : "bg-white/5 text-white/70 hover:text-white hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {activeTabConfig.title}
            </h2>
            <p className="text-sm sm:text-base text-white/70 max-w-3xl">
              {activeTabConfig.description}
            </p>
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {activeTabConfig.chips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setSelectedServiceChip(chip)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  selectedServiceChip === chip
                    ? "bg-blue-500/25 text-blue-200 border border-blue-400/50"
                    : "bg-[#02050f]/60 text-white/65 border border-white/10 hover:text-white"
                }`}
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Matching Articles inside Service Tab */}
          {serviceTabArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
              {serviceTabArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/resources/blog/${article.slug}`}
                  className="group p-5 rounded-2xl bg-[#0b1329] hover:bg-[#101c3b] border border-white/10 hover:border-blue-400/40 transition-all flex flex-col justify-between gap-3"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#76bbf8] font-mono">
                      {article.displayCategory}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-blue-300 mt-1 leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-xs text-white/65 mt-1.5 line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#76bbf8]">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-5 rounded-2xl bg-[#0b1329] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-white/75">
                Explore dedicated DigitalRakshak solutions and documentation for{" "}
                <strong className="text-white">{selectedServiceChip}</strong>.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#76bbf8] hover:text-blue-300 shrink-0"
              >
                Explore All Solutions <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ── 7. NEWSLETTER SUBSCRIPTION SECTION ── */}
      <section className="relative px-[5%] lg:px-[6%] pt-6 pb-8">
        <div className="max-w-[1240px] mx-auto rounded-[28px] bg-gradient-to-r from-[#0d1c3e] via-[#091530] to-[#120f2e] border border-blue-500/30 p-8 sm:p-12 shadow-[0_0_40px_rgba(22,119,255,0.2)]">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-semibold uppercase tracking-wider">
              <Mail className="w-3.5 h-3.5" />
              <span>Newsletter</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              Subscribe to Our Newsletter
            </h2>

            <p className="text-white/75 text-sm sm:text-base">
              Get useful verification insights, practical guides and DigitalRakshak updates delivered to your inbox.
            </p>

            {newsletterSuccess ? (
              <div className="mt-6 p-5 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 flex items-center justify-center gap-2.5 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>
                  Thank you. Your email address is saved for our newsletter.
                </span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="mt-6 space-y-4 text-left">
                <label
                  htmlFor="blog-newsletter-email"
                  className="block text-xs sm:text-sm font-medium text-white/85"
                >
                  Enter your email address to subscribe
                </label>

                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="blog-newsletter-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your business email address"
                    className="flex-1 h-12 rounded-[14px] bg-[#02050f]/80 border border-white/20 px-4 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#76bbf8]"
                  />
                  <button
                    type="submit"
                    disabled={sending}
                    className="h-12 px-8 rounded-[14px] bg-[#B0DAFF] hover:bg-[#76bbf8] text-[#0a1e36] font-bold text-sm transition-all cursor-pointer shrink-0 disabled:opacity-60"
                  >
                    Subscribe
                  </button>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-white/70 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newsletterConsent}
                    onChange={(e) => setNewsletterConsent(e.target.checked)}
                    className="mt-0.5 rounded border-white/30 bg-transparent accent-[#76bbf8]"
                  />
                  <span>
                    By subscribing, you agree to receive email updates from DigitalRakshak. You can unsubscribe at any time.{" "}
                    <Link
                      href="/privacy-policy"
                      className="text-[#76bbf8] underline hover:text-blue-300"
                    >
                      Privacy Policy
                    </Link>
                  </span>
                </label>

                <InquiryStatus sending={sending} error={newsletterError || error} className="text-red-400" />
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
