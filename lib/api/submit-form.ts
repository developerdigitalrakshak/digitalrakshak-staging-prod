import type { InquiryData, InquiryPayload } from "@/lib/types/front-api"

export interface FormAnswer<T> {
  success: boolean
  status: number
  data?: T
  message: string
  errors?: Record<string, string[]>
}

/** Posts a form to one of this site's own routes. "success" is true only when the API confirmed it stored the form. */
async function postForm<T>(url: string, payload: unknown, notSent: string): Promise<FormAnswer<T>> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    })
    const result = await res.json().catch(() => null)
    const success = res.ok && result?.status === true
    return {
      success,
      status: res.status,
      data: success ? result.data : undefined,
      message: result?.message || notSent,
      errors: result?.errors,
    }
  } catch {
    return { success: false, status: 0, message: `${notSent} Please check your connection and try again.` }
  }
}

/** Submit an inquiry through /api/inquiries, which forwards it to the front API. */
export const submitInquiry = (payload: InquiryPayload) =>
  postForm<InquiryData>("/api/inquiries", payload, "We could not send your inquiry.")

/** Save an email address for the newsletter through /api/newsletter. */
export const submitNewsletter = (payload: { email: string; source: string }) =>
  postForm<null>("/api/newsletter", payload, "We could not save your email address.")
