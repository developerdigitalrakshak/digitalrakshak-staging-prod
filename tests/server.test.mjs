import test, { after, before } from "node:test"
import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { createServer } from "node:http"
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { contentSecurityPolicy, securityHeaders } from "../security-headers.mjs"

// Runs the built site against a local stand-in for the front API. Run "pnpm build" first.
const root = fileURLToPath(new URL("../", import.meta.url))
const next = fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url))
const TOKEN = "test-token-that-must-stay-on-the-server"
const received = []
let api, apiUrl, open, locked, half

const json = (res, status, body) => {
    res.writeHead(status, { "content-type": "application/json" })
    res.end(JSON.stringify(body))
}

async function freePort() {
    const probe = createServer().listen(0, "127.0.0.1")
    await new Promise((done) => probe.once("listening", done))
    const { port } = probe.address()
    await new Promise((done) => probe.close(done))
    return port
}

async function startSite(env) {
    const port = await freePort()
    const child = spawn(process.execPath, [next, "start", "-p", String(port), "-H", "127.0.0.1"], {
        cwd: root,
        env: {
            ...process.env, NODE_ENV: "production", NEXT_TELEMETRY_DISABLED: "1",
            NEXT_PUBLIC_API_TOKEN: "", NEXT_PUBLIC_API_BASE_URL: "", STAGING_BASIC_AUTH_USER: "", STAGING_BASIC_AUTH_PASSWORD: "",
            DIGITALRAKSHAK_API_BASE_URL: apiUrl, DIGITALRAKSHAK_API_TOKEN: TOKEN, ...env,
        },
        stdio: "ignore",
    })
    const url = `http://127.0.0.1:${port}`
    for (let i = 0; i < 120; i++) {
        try {
            await fetch(`${url}/.well-known/security.txt`)
            return { url, stop: () => child.kill() }
        } catch {
            await new Promise((done) => setTimeout(done, 250))
        }
    }
    child.kill()
    throw new Error("The site did not start")
}

before(async () => {
    assert.ok(existsSync(`${root}/.next/BUILD_ID`), 'Run "pnpm build" before the tests')
    api = createServer(async (req, res) => {
        let body = ""
        for await (const part of req) body += part
        received.push({ method: req.method, url: req.url, token: req.headers["x-api-token"], body })
        if (req.headers["x-api-token"] !== TOKEN) return json(res, 401, { status: false, message: "Invalid X-API-TOKEN" })
        if (req.url.startsWith("/api/v1/front/countries")) return json(res, 200, { status: true, message: "ok", data: [{ id: 2, name: "India from API" }] })
        if (req.url.startsWith("/api/v1/front/inquiry-options")) return json(res, 200, { status: true, message: "ok", data: [{ id: 9, name: "Option from API" }] })
        const sent = JSON.parse(body)
        if (req.url === "/api/v1/front/newsletter") {
            if (sent.email === "missing@example.com") return json(res, 404, { status: false, message: "Route detail" })
            return json(res, 201, { status: true, message: "Saved", data: null })
        }
        if (sent.name === "unstored") return json(res, 200, { status: false, message: "Not stored" })
        if (sent.name === "invalid") return json(res, 422, { status: false, message: "Validation error", errors: { mobile_number: ["Not a valid number"] } })
        if (sent.name === "broken") return json(res, 500, { status: false, message: "SQLSTATE secret detail" })
        json(res, 201, { status: true, message: "Inquiry submitted", data: { id: 77, status: "new" } })
    }).listen(0, "127.0.0.1")
    await new Promise((done) => api.once("listening", done))
    apiUrl = `http://127.0.0.1:${api.address().port}`
    open = await startSite({})
    locked = await startSite({ STAGING_BASIC_AUTH_USER: "reviewer", STAGING_BASIC_AUTH_PASSWORD: "p:ss wörd" })
    half = await startSite({ STAGING_BASIC_AUTH_USER: "reviewer" })
})

after(() => {
    for (const site of [open, locked, half]) site?.stop()
    api?.close()
})

const basic = (text) => ({ authorization: `Basic ${Buffer.from(text).toString("base64")}` })
let visitor = 0
const inquire = (body, headers = {}) =>
    fetch(`${open.url}/api/inquiries`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-forwarded-for": `10.0.0.${++visitor}`, ...headers },
        body: typeof body === "string" ? body : JSON.stringify(body),
    })

test("every kind of answer carries the security headers and noindex", async () => {
    for (const path of ["/", "/pricing", "/api/countries", "/images/logo.png", "/a-page-that-does-not-exist"]) {
        const { headers } = await fetch(open.url + path)
        assert.match(headers.get("content-security-policy") ?? "", /default-src 'self'.*frame-ancestors 'none'/, path)
        assert.equal(headers.get("strict-transport-security"), "max-age=31536000", path)
        assert.equal(headers.get("x-content-type-options"), "nosniff", path)
        assert.equal(headers.get("x-frame-options"), "DENY", path)
        assert.equal(headers.get("referrer-policy"), "strict-origin-when-cross-origin", path)
        assert.match(headers.get("permissions-policy") ?? "", /camera=\(\)/, path)
        assert.equal(headers.get("x-robots-tag"), "noindex, nofollow", path)
        assert.equal(headers.get("x-powered-by"), null, path)
    }
})

test("pages ask search engines to stay away, including pages with their own settings", async () => {
    for (const path of ["/", "/ifsc-check", "/bank-account-verification"]) {
        const html = await (await fetch(open.url + path)).text()
        assert.match(html, /<meta name="robots" content="noindex, nofollow"/, path)
        assert.doesNotMatch(html, /content="index, follow"/, path)
    }
})

test("the policy allows eval only during development, and indexing only when asked", () => {
    assert.doesNotMatch(contentSecurityPolicy(), /unsafe-eval|\*/)
    assert.match(contentSecurityPolicy({ development: true }), /unsafe-eval/)
    assert.ok(!securityHeaders({ indexable: true }).some((header) => header.key === "X-Robots-Tag"))
})

test("the password is off by default and works when it is set", async () => {
    assert.equal((await fetch(open.url)).status, 200)
    for (const path of ["/", "/pricing", "/api/countries", "/_next/static/anything.js", "/images/logo.png", "/.well-known/security.txt/x", "/.well-known/security.txt5"]) {
        const refused = await fetch(locked.url + path)
        assert.equal(refused.status, 401, path)
        assert.match(refused.headers.get("www-authenticate"), /^Basic /)
    }
    for (const wrong of ["reviewer:", "reviewer:nope", ":p:ss wörd", "someone:p:ss wörd", "no-separator"]) {
        assert.equal((await fetch(locked.url, { headers: basic(wrong) })).status, 401, wrong)
    }
    assert.equal((await fetch(locked.url, { headers: { authorization: "Basic %%%" } })).status, 401)
    assert.equal((await fetch(locked.url, { headers: { authorization: "Bearer x" } })).status, 401)
    assert.equal((await fetch(locked.url, { headers: basic("reviewer:p:ss wörd") })).status, 200)
    assert.equal((await fetch(`${locked.url}/.well-known/security.txt`)).status, 200)
})

test("the password check cannot be skipped with an internal header", async () => {
    const headers = { "x-middleware-subrequest": Array(5).fill("middleware").join(":") }
    assert.equal((await fetch(locked.url, { headers })).status, 401)
})

test("a half finished password setting keeps the site closed", async () => {
    assert.equal((await fetch(half.url)).status, 401)
    assert.equal((await fetch(half.url, { headers: basic("reviewer:") })).status, 401)
})

test("the lists and the form go through the server with the token", async () => {
    assert.equal((await (await fetch(`${open.url}/api/countries`)).json()).data[0].name, "India from API")
    assert.equal((await (await fetch(`${open.url}/api/inquiry-options?platform=com&type=business`)).json()).data[0].name, "Option from API")
    const answer = await inquire({ name: "Asha", type: "business" })
    assert.equal(answer.status, 201)
    assert.equal((await answer.json()).data.id, 77)
    assert.ok(received.length >= 3 && received.every((call) => call.token === TOKEN))
    assert.deepEqual(JSON.parse(received.at(-1).body), { name: "Asha", type: "business" })
})

test("field errors reach the form, internal errors do not", async () => {
    const invalid = await inquire({ name: "invalid" })
    assert.equal(invalid.status, 422)
    assert.deepEqual((await invalid.json()).errors.mobile_number, ["Not a valid number"])
    const broken = await inquire({ name: "broken" })
    assert.equal(broken.status, 502)
    assert.doesNotMatch(await broken.text(), /SQLSTATE/)
})

test("an answer that does not confirm the inquiry was stored counts as not sent", async () => {
    const answer = await inquire({ name: "unstored" })
    assert.equal(answer.status, 502)
    assert.equal((await answer.json()).status, false)
})

test("newsletter addresses reach the API, and an API without that route is an honest failure", async () => {
    const subscribe = (email) =>
        fetch(`${open.url}/api/newsletter`, {
            method: "POST",
            headers: { "content-type": "application/json", "x-forwarded-for": `10.0.1.${++visitor}` },
            body: JSON.stringify({ email, source: "website:/" }),
        })
    assert.equal((await subscribe("asha@example.com")).status, 201)
    assert.equal(received.at(-1).url, "/api/v1/front/newsletter")
    assert.deepEqual(JSON.parse(received.at(-1).body), { email: "asha@example.com", source: "website:/" })
    const failed = await subscribe("missing@example.com")
    assert.equal(failed.status, 502)
    assert.match((await failed.json()).message, /could not save your email address/)
})

test("the form refuses other sites, oversized and unreadable messages, and floods", async () => {
    assert.equal((await inquire({ name: "x" }, { origin: "https://evil.example" })).status, 403)
    assert.equal((await inquire({ name: "x" }, { origin: "null" })).status, 403)
    assert.equal((await inquire({ name: "x" }, { origin: open.url })).status, 201)
    assert.equal((await inquire({ name: "x".repeat(21_000) })).status, 413)
    assert.equal((await inquire("not json")).status, 400)
    assert.equal((await inquire("[]")).status, 400)
    const flood = []
    for (let i = 0; i < 8; i++) flood.push((await inquire({ name: "x" }, { "x-forwarded-for": "10.9.9.9" })).status)
    assert.deepEqual(flood, [201, 201, 201, 201, 201, 201, 429, 429])
})

test("browser code holds no token and no direct call to the front API", () => {
    const folder = `${root}/.next/static`
    for (const name of readdirSync(folder, { recursive: true }).map(String).filter((file) => file.endsWith(".js"))) {
        assert.ok(!/X-API-TOKEN|\/api\/v1\/front\//i.test(readFileSync(`${folder}/${name}`, "utf8")), name)
    }
})

test("security.txt is valid and has not expired", async () => {
    const answer = await fetch(`${open.url}/.well-known/security.txt`)
    const text = await answer.text()
    assert.equal(answer.status, 200)
    assert.match(answer.headers.get("content-type"), /text\/plain/)
    const contact = text.match(/^Contact: mailto:(\S+)$/m)?.[1]
    const published = readFileSync(new URL("../app/responsible-disclosure/page.tsx", import.meta.url), "utf8")
    assert.ok(contact && published.toLowerCase().includes(`mailto:${contact}`), "the contact must match the disclosure page")
    const expires = new Date(text.match(/^Expires: (\S+)$/m)[1])
    assert.ok(expires > new Date(), "renew the Expires line in public/.well-known/security.txt")
    assert.ok(expires - Date.now() < 366 * 864e5, "Expires must be less than a year away")
})
