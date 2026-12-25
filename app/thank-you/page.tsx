"use client"

import { Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { CheckCircle, ArrowRight, RotateCcw, Home, Mail, ShieldCheck, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

function ThankYouContent() {
    const searchParams = useSearchParams()
    const inquiryId = searchParams.get("id")
    const status = searchParams.get("status") || "pending"
    const email = searchParams.get("email")
    const country = searchParams.get("country")
    const option = searchParams.get("option")
    const isDemo = searchParams.get("intent") === "demo"

    return (
        <div className="relative w-full max-w-[620px] bg-gradient-to-b from-[#0f1426] via-[#090c17] to-[#060810] border border-white/15 rounded-3xl shadow-[0_25px_70px_-15px_rgba(0,0,0,0.95),0_0_80px_rgba(34,197,94,0.12)] overflow-hidden">
            {/* Glowing top line */}
            <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-[#38bdf8] to-indigo-500" />

            <div className="p-7 sm:p-10 text-center space-y-6">
                <div className="w-20 h-20 bg-emerald-500/10 border-2 border-emerald-500/30 rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(34,197,94,0.25)]">
                    {isDemo ? (
                        <Calendar className="h-10 w-10 text-emerald-400" />
                    ) : (
                        <CheckCircle className="h-10 w-10 text-emerald-400" />
                    )}
                </div>

                <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        {isDemo ? (
                            <>
                                <Calendar className="h-3.5 w-3.5" /> Demo Request Confirmed
                            </>
                        ) : (
                            <>
                                <ShieldCheck className="h-3.5 w-3.5" /> Request Confirmed
                            </>
                        )}
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                        {isDemo
                            ? "Thank You! Demo Booked Successfully"
                            : "Thank You! Inquiry Submitted Successfully"}
                    </h1>
                    <p className="text-slate-300 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                        {isDemo
                            ? "Thank you for choosing DigitalRakshak. Your personalized demo request has been scheduled with our solutions team, and we will reach out shortly to confirm your slot."
                            : "Thank you for choosing DigitalRakshak. Your inquiry has been recorded and our team will reach out shortly with next steps."}
                    </p>
                </div>

                {/* Reference Details Card */}
                <div className="bg-[#060810]/90 border border-white/10 rounded-2xl p-4 sm:p-5 max-w-md mx-auto shadow-sm space-y-3 text-left">
                    {inquiryId && (
                        <div className="flex items-center justify-between text-xs sm:text-sm py-1.5 border-b border-white/10">
                            <span className="text-gray-400 font-medium">
                                {isDemo ? "Demo Reference ID:" : "Inquiry Reference ID:"}
                            </span>
                            <span className="font-mono font-bold text-sky-400 bg-white/5 px-2.5 py-0.5 rounded border border-white/10">
                                #{inquiryId}
                            </span>
                        </div>
                    )}

                    <div className="flex items-center justify-between text-xs sm:text-sm py-1.5 border-b border-white/10">
                        <span className="text-gray-400 font-medium">
                            {isDemo ? "Booking Status:" : "Inquiry Status:"}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                            {status}
                        </span>
                    </div>

                    {email && (
                        <div className="flex items-center justify-between gap-3 text-xs sm:text-sm py-1.5 border-b border-white/10 last:border-b-0">
                            <span className="text-gray-400 font-medium shrink-0">Notification Sent To:</span>
                            <span className="font-mono text-xs sm:text-sm text-gray-200 font-semibold truncate">
                                {email}
                            </span>
                        </div>
                    )}

                    {option && (
                        <div className="flex items-center justify-between gap-3 text-xs sm:text-sm py-1.5 border-b border-white/10 last:border-b-0">
                            <span className="text-gray-400 font-medium shrink-0">
                                {isDemo ? "Demo Topic:" : "Inquiry Option:"}
                            </span>
                            <span className="text-xs sm:text-sm text-gray-200 font-medium text-right">
                                {option}
                            </span>
                        </div>
                    )}

                    {country && (
                        <div className="flex items-center justify-between gap-3 text-xs sm:text-sm py-1.5">
                            <span className="text-gray-400 font-medium shrink-0">Country:</span>
                            <span className="text-xs sm:text-sm text-gray-200 font-medium text-right">
                                {country}
                            </span>
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-slate-400 max-w-md mx-auto">
                    <Mail className="h-4 w-4 text-[#76bbf8] shrink-0" />
                    <span>
                        {isDemo
                            ? "Please check your inbox for an email confirmation with your demo schedule and meeting link details."
                            : "Please check your inbox for an email confirmation with your onboarding details."}
                    </span>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                    <Link href="/register" className="flex-1">
                        <Button
                            type="button"
                            className="w-full rounded-xl py-2.5 text-xs sm:text-sm font-semibold bg-white/5 hover:bg-white/15 border border-white/15 text-white transition-all cursor-pointer flex items-center justify-center gap-2"
                        >
                            <RotateCcw className="h-4 w-4" />
                            {isDemo ? "Book Another Demo" : "New Inquiry"}
                        </Button>
                    </Link>

                    <Link href="/" className="flex-1">
                        <Button
                            type="button"
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl py-2.5 text-xs sm:text-sm font-semibold shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                        >
                            <Home className="h-4 w-4" />
                            Back to Home
                            <ArrowRight className="h-4 w-4" />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default function ThankYouPage() {
    return (
        <div className="relative min-h-screen overflow-hidden bg-[#02050f] text-white pt-28 pb-16 sm:pt-32 sm:pb-24 flex items-center justify-center px-4 sm:px-6">
            {/* Ambient background glows */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/3 h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-[130px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-1/4 h-[420px] w-[420px] rounded-full bg-blue-600/15 blur-[130px]"
            />

            <div className="relative z-10 w-full flex justify-center">
                <Suspense
                    fallback={
                        <div className="w-full max-w-[620px] rounded-3xl border border-white/15 bg-[#090c17] p-10 text-center">
                            <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
                        </div>
                    }
                >
                    <ThankYouContent />
                </Suspense>
            </div>
        </div>
    )
}
