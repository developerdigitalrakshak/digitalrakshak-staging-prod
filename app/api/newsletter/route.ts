import { NextRequest } from "next/server"
import { API_ENDPOINTS } from "@/lib/api/config"
import { forwardForm } from "@/lib/api/forward-form"

export const dynamic = "force-dynamic"

export async function POST(req: NextRequest) {
  return forwardForm(req, API_ENDPOINTS.NEWSLETTER, "We could not save your email address right now. Please try again later.")
}
