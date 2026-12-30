"use client"

import { useRef, useState } from "react"
import { submitInquiry, submitNewsletter, type FormAnswer } from "@/lib/api/submit-form"
import { buildInquiry, checkInquiry, CONTACT_EMAIL, type InquiryFields } from "@/lib/inquiry"

function describe(answer: FormAnswer<unknown>) {
  const fieldErrors = Object.values(answer.errors ?? {}).flat().join(" ")
  return fieldErrors || `${answer.message} You can also write to ${CONTACT_EMAIL}.`
}

/** Runs one submission at a time, so a double click never sends a form twice. */
function useSubmission() {
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const busy = useRef(false)

  const run = async (problem: string | null, submit: () => Promise<FormAnswer<unknown>>) => {
    if (busy.current) return false
    setError(problem)
    if (problem) return false
    busy.current = true
    setSending(true)
    try {
      const answer = await submit()
      if (!answer.success) setError(describe(answer))
      return answer.success
    } finally {
      busy.current = false
      setSending(false)
    }
  }
  return { sending, error, run }
}

/**
 * Sends a contact, demo or meeting form as an inquiry.
 * "send" answers true only when the inquiry was stored. Otherwise "error" says why, and the form must keep its text.
 */
export function useInquiryForm() {
  const { sending, error, run } = useSubmission()
  const send = (fields: InquiryFields) =>
    run(checkInquiry(fields), () => submitInquiry(buildInquiry(fields, window.location.pathname)))
  return { sending, error, send }
}

/** Saves an email address for the newsletter. */
export function useNewsletterForm() {
  const { sending, error, run } = useSubmission()
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)
  const subscribe = async (event: React.FormEvent) => {
    event.preventDefault()
    const saved = await run(null, () =>
      submitNewsletter({ email: email.trim(), source: `website:${window.location.pathname}`.slice(0, 80) })
    )
    if (!saved) return
    setSubscribed(true)
    setEmail("")
  }
  return { email, setEmail, subscribed, sending, error, subscribe }
}
