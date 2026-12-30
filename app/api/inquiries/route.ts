import { NextRequest, NextResponse } from "next/server"
import { API_ENDPOINTS } from "@/lib/api/config"
import { fetchFromFrontApi } from "@/lib/api/server"
import { InquiryData } from "@/lib/types/front-api"

export const dynamic = "force-dynamic"

const MAX_BYTES = 20_000
const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 6
const recentRequests = new Map<string, number[]>()

/** The API sees one address for all visitors of this site, so each visitor is limited here. */
function isLimited(address: string) {
  const now = Date.now()
  const recent = (recentRequests.get(address) ?? []).filter((time) => now - time < WINDOW_MS)
  recent.push(now)
  recentRequests.set(address, recent)
  if (recentRequests.size > 5000) {
    for (const [key, times] of recentRequests) {
      if (now - times[times.length - 1] > WINDOW_MS) recentRequests.delete(key)
    }
  }
  return recent.length > MAX_PER_WINDOW
}

function refuse(message: string, status: number) {
  return NextResponse.json({ status: false, message, data: null }, { status })
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin")
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== req.headers.get("host"))) {
    return refuse("This request came from another site.", 403)
  }
  if (isLimited(req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local")) {
    return refuse("Too many attempts. Please wait a minute and try again.", 429)
  }

  const raw = await req.text()
  if (Buffer.byteLength(raw) > MAX_BYTES) return refuse("The message is too long.", 413)
  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    body = null
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return refuse("The form could not be read.", 400)

  try {
    const { status, data } = await fetchFromFrontApi<InquiryData>(API_ENDPOINTS.INQUIRIES, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
    // 401 and 5xx describe this server's own setup, not something the visitor did.
    if (status === 401 || status === 403 || status >= 500) {
      console.error("The front API refused an inquiry with status", status)
      return refuse("We could not send your inquiry right now. Please try again later.", 502)
    }
    return NextResponse.json(data, { status })
  } catch (error) {
    console.error("The front API could not be reached:", error instanceof Error ? error.name : "unknown error")
    return refuse("We could not send your inquiry right now. Please try again later.", 502)
  }
}
