import "server-only"
import type { ApiResponse } from "@/lib/types/front-api"

/**
 * Calls to the DigitalRakshak front API. Server only: the token must never be part of the browser code.
 * NEXT_PUBLIC_API_TOKEN and NEXT_PUBLIC_API_BASE_URL are still read so existing deployments keep working,
 * but new deployments should use DIGITALRAKSHAK_API_TOKEN and DIGITALRAKSHAK_API_BASE_URL.
 */
const baseUrl = () =>
  (
    process.env.DIGITALRAKSHAK_API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    "https://api.digitalrakshak.com"
  ).replace(/\/+$/, "")

const apiToken = () => process.env.DIGITALRAKSHAK_API_TOKEN || process.env.NEXT_PUBLIC_API_TOKEN || ""

export async function fetchFromFrontApi<T>(
  endpoint: string,
  { revalidate, ...init }: RequestInit & { revalidate?: number } = {}
): Promise<{ status: number; data: ApiResponse<T> }> {
  const headers = new Headers(init.headers)
  headers.set("Accept", "application/json")
  const token = apiToken()
  if (token) headers.set("X-API-TOKEN", token)
  else console.warn("DIGITALRAKSHAK_API_TOKEN is not configured, so the front API will refuse requests.")

  const response = await fetch(`${baseUrl()}${endpoint}`, {
    ...init,
    headers,
    signal: AbortSignal.timeout(15_000),
    ...(revalidate ? { next: { revalidate } } : { cache: "no-store" as const }),
  })

  const data = await response.json().catch(() => ({
    status: false,
    message: "The service returned an answer that could not be read.",
    data: null,
  }))

  return { status: response.status, data }
}
