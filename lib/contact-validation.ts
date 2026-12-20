export const inquiryOptions = [
  "General inquiry",
  "Traveller inquiry",
  "Travel agent demo",
  "Business partnership",
  "Investor inquiry",
] as const

export type ContactSubmission = {
  name: string
  email: string
  company: string
  inquiry: (typeof inquiryOptions)[number]
  message: string
  consent: true
}

export type ContactFieldErrors = Partial<Record<keyof ContactSubmission, string>>

const fieldLimits = {
  name: 120,
  email: 254,
  company: 160,
  message: 5000,
} as const

function cleanText(value: unknown, multiline = false): string {
  if (typeof value !== "string") return ""
  const formatted = multiline
    ? value.replace(/\r\n?/g, "\n").replace(/\t/g, " ")
    : value.replace(/[\r\n\t]+/g, " ")
  return formatted.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim()
}

export function validateContactSubmission(value: unknown):
  | { success: true; data: ContactSubmission }
  | { success: false; errors: ContactFieldErrors } {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { success: false, errors: { name: "Please check your details and try again." } }
  }

  const input = value as Record<string, unknown>
  const name = cleanText(input.name)
  const email = cleanText(input.email)
  const company = cleanText(input.company)
  const inquiry = cleanText(input.inquiry)
  const message = cleanText(input.message, true)
  const errors: ContactFieldErrors = {}

  if (!name) errors.name = "Please enter your name."
  else if (name.length > fieldLimits.name) errors.name = "Please keep your name under 120 characters."

  if (!email) errors.email = "Please enter your email address."
  else if (
    email.length > fieldLimits.email ||
    !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)
  ) {
    errors.email = "Please enter a valid email address."
  }

  if (input.company !== undefined && typeof input.company !== "string") {
    errors.company = "Please enter a valid company name."
  } else if (company.length > fieldLimits.company) {
    errors.company = "Please keep your company name under 160 characters."
  }

  if (!inquiryOptions.some((option) => option === inquiry)) {
    errors.inquiry = "Please select an inquiry type."
  }

  if (message.length < 10) errors.message = "Please add a little more detail (at least 10 characters)."
  else if (message.length > fieldLimits.message) errors.message = "Please keep your message under 5,000 characters."

  if (input.consent !== true) errors.consent = "Please agree to be contacted about your inquiry."

  if (Object.keys(errors).length > 0) return { success: false, errors }

  return {
    success: true,
    data: {
      name,
      email,
      company,
      inquiry: inquiry as ContactSubmission["inquiry"],
      message,
      consent: true,
    },
  }
}

export function isHoneypotFilled(value: unknown): boolean {
  return typeof value === "string" && value.trim().length > 0
}
