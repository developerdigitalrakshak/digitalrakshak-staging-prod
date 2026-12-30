// Response headers for every page and file. Used by next.config.mjs and checked by tests/security.test.mjs.

/** Hosts the pages load pictures and fonts from. Add a host here before using it in a page. */
export const imageHosts = ["https://images.unsplash.com", "https://cdn.pixabay.com"]

export function contentSecurityPolicy({ development = false } = {}) {
    return [
        "default-src 'self'",
        // Pages are prerendered, so Next.js inline scripts cannot carry a per-request nonce.
        `script-src 'self' 'unsafe-inline'${development ? " 'unsafe-eval'" : ""}`,
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' data: https://fonts.gstatic.com",
        `img-src 'self' data: blob: ${imageHosts.join(" ")}`,
        "media-src 'self'",
        `connect-src 'self'${development ? " ws:" : ""}`,
        "frame-src 'none'",
        "frame-ancestors 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "object-src 'none'",
    ].join("; ")
}

export function securityHeaders({ development = false, indexable = false } = {}) {
    return [
        { key: "Content-Security-Policy", value: contentSecurityPolicy({ development }) },
        { key: "Strict-Transport-Security", value: "max-age=31536000" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ...(indexable ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
    ]
}
