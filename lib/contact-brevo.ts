import { createContactEmail } from "./contact-email.ts"
import type { ContactSubmission } from "./contact-validation.ts"

const brevoTimeoutMs = 10_000

export type NotificationResult =
  | { status: "Sent"; messageId?: string }
  | { status: "Failed" }
  | { status: "Pending" }

function requiredEnv(name: string): string {
  const value = process.env[name]?.trim()
  if (!value) throw new Error(`Missing ${name}`)
  return value
}

function validEmail(value: string): boolean {
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value)
}

export async function sendBrevoNotification(
  submission: ContactSubmission,
  createdTime: string,
  recordId: string,
): Promise<NotificationResult> {
  const apiKey = requiredEnv("BREVO_API_KEY")
  const senderEmail = requiredEnv("BREVO_SENDER_EMAIL")
  const senderName = requiredEnv("BREVO_SENDER_NAME")
  const recipients = [...new Set([requiredEnv("CEO_EMAIL"), requiredEnv("CTO_EMAIL")])]

  if (!validEmail(senderEmail) || recipients.some((email) => !validEmail(email))) {
    throw new Error("Invalid Brevo email configuration")
  }

  const email = createContactEmail(submission, createdTime, recordId)
  let response: Response

  try {
    response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      signal: AbortSignal.timeout(brevoTimeoutMs),
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: recipients.map((recipient) => ({ email: recipient })),
        replyTo: { email: submission.email, name: submission.name },
        subject: "New Website Enquiry | Browntrail",
        htmlContent: email.html,
        textContent: email.text,
      }),
    })
  } catch {
    return { status: "Pending" }
  }

  if (!response.ok) {
    return response.status >= 400 && response.status < 500
      ? { status: "Failed" }
      : { status: "Pending" }
  }

  let messageId: string | undefined
  try {
    const body = await response.json() as { messageId?: unknown }
    if (typeof body.messageId === "string" && body.messageId.length <= 500) messageId = body.messageId
  } catch {
    // The successful HTTP response is sufficient to avoid retrying an accepted email.
  }

  return { status: "Sent", ...(messageId ? { messageId } : {}) }
}
