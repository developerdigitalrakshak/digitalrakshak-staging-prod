import type { InquiryConsent, InquiryPayload } from "@/lib/types/front-api"

export const INQUIRY_PLATFORM = "com"
export const CONTACT_EMAIL = "contact@digitalrakshak.com"

/** What a visitor fills in on any contact, demo or meeting form of this site. */
export interface InquiryFields {
  name: string
  email: string
  phone: string
  company?: string
  gstNumber?: string
  subject: string
  /** One of the inquiry options the API knows, for example "API". */
  option?: string
  interests?: string[]
  /** Extra answers of a form, for example { "Estimated budget": "Prefer to discuss" }. */
  details?: Record<string, string | undefined>
  message?: string
  type?: InquiryPayload["type"]
  consent?: InquiryConsent
}

/** The first thing the visitor still has to correct, or null. The API requires a name, an email and a phone number. */
export function checkInquiry({ name, email, phone }: Pick<InquiryFields, "name" | "email" | "phone">): string | null {
  if (!name.trim()) return "Please enter your name."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "Please enter a valid email address."
  const digits = phone.replace(/\D/g, "").length
  if (!/^[+\d\s().-]+$/.test(phone.trim()) || digits < 7 || digits > 15) return "Please enter a valid phone number."
  return null
}

export function buildInquiry(fields: InquiryFields, page: string): InquiryPayload {
  const answers = [
    ["Interested in", fields.interests?.join(", ")],
    ...Object.entries(fields.details ?? {}),
  ].filter(([, answer]) => answer?.trim())
  const message = [answers.map(([label, answer]) => `${label}: ${answer}`).join("\n"), fields.message?.trim()]
    .filter(Boolean)
    .join("\n\n")

  return {
    platform: INQUIRY_PLATFORM,
    type: fields.type ?? "business",
    name: fields.name.trim(),
    business_email: fields.email.trim(),
    company_name: fields.company?.trim() || undefined,
    gst_number: fields.gstNumber?.trim() || undefined,
    mobile_number: fields.phone.trim(),
    option: fields.option,
    subject: fields.subject,
    message: message || undefined,
    source: "website_form",
    source_page: page.slice(0, 255),
    consent: fields.consent,
  }
}
