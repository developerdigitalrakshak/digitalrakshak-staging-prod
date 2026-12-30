import { NextRequest } from "next/server"
import { API_ENDPOINTS } from "@/lib/api/config"
import { forwardForm } from "@/lib/api/forward-form"

export const dynamic = "force-dynamic"

export async function POST(req: NextRequest) {
  return forwardForm(req, API_ENDPOINTS.INQUIRIES, "We could not send your inquiry right now. Please try again later.")
}
