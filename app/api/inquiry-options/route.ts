import { NextRequest, NextResponse } from "next/server"
import { API_ENDPOINTS, FALLBACK_INQUIRY_OPTIONS } from "@/lib/api/config"
import { fetchFromFrontApi } from "@/lib/api/server"
import { InquiryOption } from "@/lib/types/front-api"

export const dynamic = "force-dynamic"

export async function GET(req: NextRequest) {
  try {
    const platform = req.nextUrl.searchParams.get("platform") || "com"
    const type = req.nextUrl.searchParams.get("type")
    const query = new URLSearchParams({ platform })
    if (type) query.set("type", type)

    const { status, data } = await fetchFromFrontApi<InquiryOption[]>(
      `${API_ENDPOINTS.INQUIRY_OPTIONS}?${query.toString()}`,
      { revalidate: 3600 }
    )

    if (status === 200 && data.status && Array.isArray(data.data) && data.data.length > 0) {
      return NextResponse.json(data, { status: 200 })
    }

    // If 401 or no active data returned from API, provide fallback with info
    return NextResponse.json(
      {
        status: true,
        message: "Inquiry options retrieved (fallback list).",
        data: FALLBACK_INQUIRY_OPTIONS,
        isFallback: true,
        upstreamStatus: status,
      },
      { status: 200 }
    )
  } catch (error) {
    console.error("Error fetching inquiry options:", error instanceof Error ? error.name : "unknown error")
    return NextResponse.json(
      {
        status: true,
        message: "Inquiry options retrieved (fallback list).",
        data: FALLBACK_INQUIRY_OPTIONS,
        isFallback: true,
      },
      { status: 200 }
    )
  }
}
