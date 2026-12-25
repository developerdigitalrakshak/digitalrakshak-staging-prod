"use client"

import Link from "next/link"
import { ArrowLeft, CheckCircle2, ShieldCheck, Sparkles, Zap, HeadphonesIcon } from "lucide-react"
import InquiryForm from "@/components/inquiry-form"

const highlights = [
    {
        icon: Zap,
        title: "Instant Sandbox & API Access",
        description: "Test our KYC, KYB, and verification APIs immediately with guided onboarding.",
    },
    {
        icon: ShieldCheck,
        title: "Enterprise-Grade Compliance",
        description: "ISO 27001, SOC 2 Type II, GDPR, and CCPA aligned infrastructure built for scale.",
    },
    {
        icon: HeadphonesIcon,
        title: "Dedicated Solutions Team",
        description: "Get tailored pricing, live product walkthroughs, and integration support.",
    },
]

export default function RegisterPage() {
    return (
        <div className="relative min-h-screen overflow-hidden bg-[#02050f] text-white pt-28 pb-16 sm:pt-32 sm:pb-24">
            {/* Ambient background glows */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 left-1/4 h-[480px] w-[480px] rounded-full bg-blue-600/15 blur-[130px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-1/5 h-[420px] w-[420px] rounded-full bg-purple-600/15 blur-[130px]"
            />

            <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-8 lg:px-12">
                {/* Back link */}
                <div className="mb-6">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Home
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    {/* Left Info Column */}
                    <div className="lg:col-span-5 space-y-7 pt-2">
                        <div>
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-blue-500/15 text-[#76bbf8] border border-blue-400/30 mb-4">
                                <Sparkles className="h-3.5 w-3.5" />
                                DigitalRakshak Onboarding
                            </span>
                            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight text-white">
                                Start Your{" "}
                                <span className="bg-gradient-to-r from-[#76bbf8] via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                    Verification Journey
                                </span>
                            </h1>
                            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                                Submit your inquiry to schedule a personalized demo or unlock trial access to our identity, background, and compliance verification suite.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {highlights.map((item) => {
                                const Icon = item.icon
                                return (
                                    <div
                                        key={item.title}
                                        className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm"
                                    >
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-400/25 text-[#76bbf8]">
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-white">{item.title}</h3>
                                            <p className="mt-1 text-xs sm:text-[13px] text-slate-300 leading-snug">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-slate-400">
                            <span className="inline-flex items-center gap-1.5">
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                                No credit card required
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                                Fast response within 24 hours
                            </span>
                        </div>
                    </div>

                    {/* Right Form Column */}
                    <div className="lg:col-span-7">
                        <InquiryForm />
                    </div>
                </div>
            </div>
        </div>
    )
}
