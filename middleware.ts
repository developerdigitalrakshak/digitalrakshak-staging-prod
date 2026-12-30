import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

/**
 * Optional password for the staging site.
 * It is off until STAGING_BASIC_AUTH_USER and STAGING_BASIC_AUTH_PASSWORD are both set.
 * If only one of them is set the site stays closed, so a typing mistake never opens it.
 */
async function sameText(a: string, b: string) {
    const encoder = new TextEncoder()
    const [x, y] = await Promise.all([a, b].map((v) => crypto.subtle.digest("SHA-256", encoder.encode(v))))
    const left = new Uint8Array(x)
    const right = new Uint8Array(y)
    let difference = 0
    for (let i = 0; i < left.length; i++) difference |= left[i] ^ right[i]
    return difference === 0
}

function readCredentials(header: string | null) {
    const [scheme, encoded] = (header ?? "").split(" ")
    if (scheme?.toLowerCase() !== "basic" || !encoded) return null
    try {
        const text = new TextDecoder().decode(Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0)))
        const split = text.indexOf(":")
        return split < 0 ? null : { user: text.slice(0, split), password: text.slice(split + 1) }
    } catch {
        return null
    }
}

export async function middleware(request: NextRequest) {
    const user = process.env.STAGING_BASIC_AUTH_USER || ""
    const password = process.env.STAGING_BASIC_AUTH_PASSWORD || ""
    if (!user && !password) return NextResponse.next()

    if (user && password) {
        const given = readCredentials(request.headers.get("authorization"))
        if (given) {
            const [userOk, passwordOk] = await Promise.all([
                sameText(given.user, user),
                sameText(given.password, password),
            ])
            if (userOk && passwordOk) return NextResponse.next()
        }
    }

    return new NextResponse("Sign in to view this site.", {
        status: 401,
        headers: { "WWW-Authenticate": 'Basic realm="Staging", charset="UTF-8"', "Cache-Control": "no-store" },
    })
}

export const config = {
    // The security contact stays reachable without a password.
    matcher: ["/((?!\\.well-known/security\\.txt$).*)"],
}
