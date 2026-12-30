import type { ReactNode } from "react"

/**
 * The five statements under "Built with Trust" on the home page and in the footer.
 * They describe how the service works. Do not add a certificate, standard or law here
 * unless the company holds current evidence for it (tests/claims.test.mjs checks this).
 */
type TrustPoint = { title: string; text: string; fill: string; stroke: string; mark: string; round?: boolean; icon: ReactNode }

const line = { fill: "none", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const

const trustPoints: TrustPoint[] = [
    {
        title: "Encrypted in Transit",
        text: "HTTPS on every page and API call",
        fill: "#2563eb",
        stroke: "#93c5fd",
        mark: "#ffffff",
        round: true,
        icon: (
            <>
                <path d="M25 30v-3.5a7 7 0 0 1 14 0V30" {...line} />
                <rect x="22" y="30" width="20" height="14" rx="3" {...line} />
            </>
        ),
    },
    {
        title: "Role-Based Access",
        text: "People see only what their role needs",
        fill: "#1e3a8a",
        stroke: "#3b82f6",
        mark: "#ffffff",
        round: true,
        icon: (
            <>
                <circle cx="32" cy="25" r="6" {...line} />
                <path d="M20 44c1.5-7 6-10 12-10s10.5 3 12 10" {...line} />
            </>
        ),
    },
    {
        title: "Consent-Based Checks",
        text: "Permission is part of the process",
        fill: "rgba(250, 204, 21, 0.12)",
        stroke: "#facc15",
        mark: "#fde047",
        icon: <path d="M23 32l6 6 12-13" {...line} />,
    },
    {
        title: "Recorded Activity",
        text: "Key actions are kept in a log",
        fill: "rgba(132, 204, 22, 0.12)",
        stroke: "#84cc16",
        mark: "#a3e635",
        icon: <path d="M24 24h16M24 32h16M24 40h9" {...line} />,
    },
    {
        title: "Privacy Requests",
        text: "A named contact for your data",
        fill: "rgba(248, 113, 113, 0.12)",
        stroke: "#f87171",
        mark: "#fca5a5",
        icon: (
            <>
                <rect x="21" y="23" width="22" height="17" rx="3" {...line} />
                <path d="M22 25l10 8 10-8" {...line} />
            </>
        ),
    },
]

function TrustIcon({ point, className }: { point: TrustPoint; className: string }) {
    return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
            {point.round ? (
                <circle cx="32" cy="32" r="29" fill={point.fill} stroke={point.stroke} strokeWidth="1.5" />
            ) : (
                <path
                    d="M32 6L12 14v15c0 13.5 8.5 24.5 20 29 11.5-4.5 20-15.5 20-29V14L32 6z"
                    fill={point.fill}
                    stroke={point.stroke}
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                />
            )}
            <g stroke={point.mark}>{point.icon}</g>
        </svg>
    )
}

export function HomeTrustBadges() {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
            {trustPoints.map((point, index) => (
                <div
                    key={point.title}
                    className={`flex flex-col items-center text-center px-3 py-3 lg:py-1${index === trustPoints.length - 1 ? " col-span-2 sm:col-span-1" : ""}`}
                >
                    <div className="mb-2.5 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center">
                        <TrustIcon point={point} className="h-20 w-20 sm:h-24 sm:w-24" />
                    </div>
                    <h3 className="text-base font-bold text-white">{point.title}</h3>
                    <p className="mt-1 text-xs sm:text-[13px] leading-snug text-gray-400">{point.text}</p>
                </div>
            ))}
        </div>
    )
}

export function FooterTrustBadges() {
    return (
        <div className="flex flex-col gap-2">
            {trustPoints.map((point) => (
                <div
                    key={point.title}
                    className="flex items-center gap-3 rounded-lg bg-white/[0.06] px-3 py-2 backdrop-blur-sm"
                >
                    <TrustIcon point={point} className="h-8 w-8 shrink-0" />
                    <div className="min-w-0">
                        <p className="text-xs font-semibold leading-tight text-white">{point.title}</p>
                        <p className="mt-0.5 text-[11px] leading-tight text-slate-300">{point.text}</p>
                    </div>
                </div>
            ))}
        </div>
    )
}

export function BgvTrustBadges() {
    return (
        <div className="flex flex-wrap items-start justify-center gap-8 sm:gap-12 mt-10 sm:mt-12">
            {trustPoints.slice(0, 3).map((point) => (
                <div key={point.title} className="flex w-[200px] sm:w-[220px] flex-col items-center">
                    <TrustIcon point={point} className="h-[96px] w-[96px] sm:h-[112px] sm:w-[112px]" />
                    <p className="mt-4 text-base sm:text-lg font-bold text-white">{point.title}</p>
                    <p className="mt-1 text-sm leading-snug text-white/70">{point.text}</p>
                </div>
            ))}
        </div>
    )
}
