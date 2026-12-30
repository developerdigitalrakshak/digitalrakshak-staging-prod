import { useId } from "react"

/** Tells the visitor that a form is being sent, or why it was not sent. */
export function InquiryStatus({
  sending,
  error,
  className = "text-red-600",
}: {
  sending: boolean
  error: string | null
  className?: string
}) {
  if (sending) return <p role="status" className="text-sm opacity-80">Sending...</p>
  return error ? <p role="alert" className={`text-sm font-medium ${className}`}>{error}</p> : null
}

/** Name and phone number for the dark "Let's Talk" forms of the service pages. */
export function ContactPersonFields({
  name,
  phone,
  onNameChange,
  onPhoneChange,
}: {
  name: string
  phone: string
  onNameChange: (value: string) => void
  onPhoneChange: (value: string) => void
}) {
  const id = useId()
  const label = "block text-white/90 text-[13.5px] font-medium mb-1.5"
  const input =
    "bg-[#151c30] text-white placeholder-white/40 text-[14px] sm:text-[15px] rounded-[16px] px-4 py-3 border border-white/15 outline-none focus:border-blue-400 w-full transition-colors"
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div>
        <label htmlFor={`${id}-name`} className={label}>Your Name</label>
        <input id={`${id}-name`} type="text" autoComplete="name" maxLength={255} value={name} onChange={(e) => onNameChange(e.target.value)} placeholder="Full name" className={input} />
      </div>
      <div>
        <label htmlFor={`${id}-phone`} className={label}>Phone Number</label>
        <input id={`${id}-phone`} type="tel" autoComplete="tel" maxLength={50} value={phone} onChange={(e) => onPhoneChange(e.target.value)} placeholder="+91 mobile number" className={input} />
      </div>
    </div>
  )
}
