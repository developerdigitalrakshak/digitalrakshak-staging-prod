import test from "node:test"
import assert from "node:assert/strict"
import { existsSync, readdirSync, readFileSync } from "node:fs"

/**
 * The site may only say what the company can show evidence for.
 * Pages that explain a standard, or offer help with it, are listed under "explains" with the exact wording allowed.
 */
const root = new URL("../", import.meta.url)
const sources = ["app", "components", "lib"].flatMap((folder) =>
    readdirSync(new URL(folder, root), { recursive: true })
        .map((name) => `${folder}/${String(name).replaceAll("\\", "/")}`)
        .filter((name) => /\.(tsx?|json)$/.test(name))
)
const read = (file) => readFileSync(new URL(file, root), "utf8")

const claims = [
    ["an ISO certificate", /ISO[ /-]*(IEC)?[ :/-]*(27001|27018|9001)|ISO[ -]?(certified|compliant)/i],
    ["a SOC 2 report", /SOC[ -]*2|AICPA/i],
    ["a RBI, UIDAI, SEBI or CERT-In approval", /(RBI|UIDAI|SEBI|IRDAI|NPCI|CERT-In)[ -]+(licen[sc]ed|approved|certified|empanel|compliant|regulatory guidelines)/i],
    ["a law or sector standard as a badge", /(GDPR|CCPA|HIPAA|PCI[ -]DSS|FCRA|DPDPA?)[ -]+(compliant|certified|aligned)|iBeta/i],
    ["a fixed uptime or accuracy figure", /\b9\d\.\d+ ?%/],
    ["a guaranteed uptime", /100% (verification )?uptime|guaranteed? (enterprise )?(uptime|SLA)|uptime (SLA|guarantee)/i],
    ["bank-grade or military-grade security", /(bank|military)[ -]grade/i],
    ["perfect security", /zero data leak|100% secure|zero false/i],
    ["invented track record figures", /(client|customer) (satisfaction|retention)\b|client success\b|\bsuccess rate\b|our track record|unblemished|\d+\+? years (exp\.?|experience)['"<]/i],
    ["encryption strength the company has not shown", /(128|256)-bit|bank-level|fully compliant/i],
    ["an absolute result", /(?<![-\d])100% (?!Paperless)([A-Z]?[a-z]+|[A-Z]{2,})(?=[ -][A-Za-z])/],
    ["a promised outcome", /metrics?: *"(Zero|\d)|stat: *"\d+%"|(Detection|False Positive) Rate<|Active Readers|\d,000\+ (Readers|developers)|>\d+(\.\d+)?x( Faster)?<|>(100|9\d)(\.\d+)?%<\/div>/],
    ["a team member who is not confirmed", /Sarah Johnson|Michael Chen|Emily Rodriguez/],
    ["customers that are not confirmed", /trusted by (leading|top|industry|\d)|\d+\+ (clients|customers|organi[sz]ations)/i],
]

/** Wording that explains a standard or offers help with it, without saying the company holds it. */
const explains = {
    "app/services/page.tsx": [/ISO 27001, ISO 27018, and other information security standards implementation/, /<span>ISO 27001 - Information Security Management<\/span>/, /<span>SOC 2 Type II compliance<\/span>/, /<span>ISO 27018[^<]*<\/span>/, /<span>ISO 9001 - Quality Management Systems<\/span>/],
    "app/services/page.old.tsx": [/ISO 27001, ISO 27018, and other information security standards implementation/, /<span>ISO 27001 - Information Security Management<\/span>/, /<span>SOC 2 Type II compliance<\/span>/, /<span>ISO 27018[^<]*<\/span>/, /<span>ISO 9001 - Quality Management Systems<\/span>/],
    "app/terms-and-conditions/page.tsx": [/any other RBI approved digital mode of payment/],
    "components/image-slider.tsx": [/"ISO 27001, GDPR & More"/, /help you achieve and maintain ISO 27001, GDPR, SOC 2, and other critical certifications/],
    "components/home/LegacyHomePage.tsx": [/Navigate ISO 27001, SOC 2 and other international certification pathways/],
    "components/navbar.tsx": [/\{ name: 'ISO 9001', description: 'Quality management' \}/, /\{ name: 'ISO 27001', description: 'Information security' \}/, /\{ name: 'SOC - 1 & 2'[^}]*\}/],
}
/** Questions and answers written by visitors, not statements about the company. */
const visitorPages = /^app\/community\//

for (const [name, pattern] of claims) {
    test(`the site does not claim ${name}`, () => {
        const found = []
        for (const file of sources) {
            if (visitorPages.test(file)) continue
            read(file).split("\n").forEach((line, index) => {
                const text = (explains[file] ?? []).reduce((rest, allowed) => rest.replace(allowed, ""), line)
                if (pattern.test(text)) found.push(`${file}:${index + 1} ${text.trim().slice(0, 140)}`)
            })
        }
        assert.deepEqual(found, [])
    })
}

test("every allowed wording is still in use, so the list cannot grow stale", () => {
    for (const [file, patterns] of Object.entries(explains)) {
        for (const pattern of patterns) assert.match(read(file), pattern, file)
    }
})

test("certificate artwork is not shipped", () => {
    const pictures = readdirSync(new URL("public", root), { recursive: true }).map(String)
    assert.deepEqual(pictures.filter((name) => /iso-?27001|soc-?2|aicpa|iso-cert/i.test(name)), [])
})

test("service pages do not name companies as customers", () => {
    for (const file of sources.filter((name) => /^app\/services\/.*page\.tsx$/.test(name))) {
        assert.doesNotMatch(read(file), /"(Airtel|Paytm|PayU|Flipkart|OLA|Zomato|Google|Microsoft|Harvard|Infosys|Wipro|Deloitte|PwC)"|CUSTOMER STORIES/, file)
    }
})

test("background check pages show figures only with a named source", () => {
    assert.match(read("components/bgv/bgv-service-page.tsx"), /!data\.stats\.source \? null/)
})

test("the claims list catches the sentences it was written for", () => {
    const old = [
        "ISO 27001 Certified & Bank-Grade Security", "SOC-2 Type II", "Certified compliance with RBI regulatory guidelines",
        "99.99% Uptime SLA", "Full HIPAA compliant hosting", "Trusted by leading organizations", "Trusted by 500+ organizations worldwide",
    ]
    for (const sentence of old) assert.ok(claims.some(([, pattern]) => pattern.test(sentence)), sentence)
    assert.ok(existsSync(new URL("components/trust-badges.tsx", root)))
})
