import test from "node:test"
import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { buildInquiry, checkInquiry } from "../lib/inquiry.ts"

const root = new URL("../", import.meta.url)
const pages = ["app", "components"].flatMap((folder) =>
    readdirSync(new URL(folder, root), { recursive: true })
        .map((name) => `${folder}/${String(name).replaceAll("\\", "/")}`)
        .filter((name) => name.endsWith(".tsx") && !name.endsWith(".old.tsx"))
        .map((name) => [name, readFileSync(new URL(name, root), "utf8")])
)
/** Account forms, which are not inquiries. */
const accountForms = /^app\/(login|forgot-password)\//

test("every form that asks for an email address really sends it", () => {
    const forms = pages.filter(([name, text]) => /type="email"/.test(text) && !accountForms.test(name))
    assert.ok(forms.length > 0)
    const silent = forms.filter(([, text]) => !/\bsend\(\{|\bsubmitInquiry\(|useNewsletterForm\(\)/.test(text))
    assert.deepEqual(silent.map(([name]) => name), [])
})

test("no form pretends to send, and none writes personal details to the browser log", () => {
    const pretending = pages.filter(([, text]) => /["'`]\/api\/contact|simulate (form|api)|setTimeout\(resolve/i.test(text))
    assert.deepEqual(pretending.map(([name]) => name), [])
    // "response.data" is part of the sample code that the API pages show.
    const logging = pages.filter(([, text]) => /console\.log\((?!response\.data)[^)]*(data|email|phone)/i.test(text))
    assert.deepEqual(logging.map(([name]) => name), [])
})

test("no placeholder phone number is offered to visitors", () => {
    const found = pages.filter(([, text]) => /tel:\+?1(234567890|5551234567)|\(123\) 456-7890/.test(text))
    assert.deepEqual(found.map(([name]) => name), [])
})

const visitor = { name: " Asha Rao ", email: " asha@example.com ", phone: "+91 98765 43210", subject: "Demo request" }

test("a form is checked before it is sent", () => {
    assert.equal(checkInquiry(visitor), null)
    assert.match(checkInquiry({ ...visitor, name: "  " }), /name/)
    for (const email of ["", "asha", "asha@example", "a b@example.com"]) assert.match(checkInquiry({ ...visitor, email }), /email/, email)
    for (const phone of ["", "12345", "call me", "1234567890123456"]) assert.match(checkInquiry({ ...visitor, phone }), /phone/, phone)
})

test("everything the visitor filled in is part of the inquiry", () => {
    const inquiry = buildInquiry(
        { ...visitor, company: "Example Ltd", interests: ["GST", "PAN"], details: { Budget: "To discuss", Empty: undefined }, message: "Call after 5" },
        "/geo-fencing"
    )
    assert.equal(inquiry.type, "business")
    assert.equal(inquiry.name, "Asha Rao")
    assert.equal(inquiry.business_email, "asha@example.com")
    assert.equal(inquiry.mobile_number, "+91 98765 43210")
    assert.equal(inquiry.company_name, "Example Ltd")
    assert.equal(inquiry.subject, "Demo request")
    assert.equal(inquiry.source_page, "/geo-fencing")
    assert.equal(inquiry.message, "Interested in: GST, PAN\nBudget: To discuss\n\nCall after 5")
    assert.equal(buildInquiry({ ...visitor, interests: [""] }, "/").message, undefined)
})
