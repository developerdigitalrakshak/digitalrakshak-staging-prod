import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"
import ClientLayout from "./client-layout"
import { siteRobots } from "@/lib/site"

const inter = Inter({ 
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap"
})

export const metadata: Metadata = {
    title: "DigitalRakshak - Your Digital Guardian for Cybersecurity & Compliance",
    description:
        "DigitalRakshak provides comprehensive cybersecurity services, VAPT testing, and compliance solutions. Protecting your digital assets with expert security guidance.",
    icons: {
        icon: "/images/logo.png",
    },
    generator: 'v0.app',
    robots: siteRobots,
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={inter.variable} suppressHydrationWarning>
            <body className={`${inter.className} font-sans bg-[#02050f]`} suppressHydrationWarning>
                <ClientLayout>{children}</ClientLayout>
                <Toaster />
            </body>
        </html>
    )
}
