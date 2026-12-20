import { timingSafeEqual } from "node:crypto"
import { getAirtableEnquiry, updateAirtableNotification } from "./contact-airtable.ts"
import { sendBrevoNotification } from "./contact-brevo.ts"
import { validateContactSubmission } from "./contact-validation.ts"
import { readJsonRequest } from "./contact-submission.ts"

const retrySecretMinimumLength = 32

type RetryDependencies = {
  getRecord: typeof getAirtableEnquiry
  notify: typeof sendBrevoNotification
  updateNotification: typeof updateAirtableNotification
}

function isAuthorized(request: Request, secret: string): boolean {
  const authorization = request.headers.get("authorization")
  if (!authorization) return false

  const expected = Buffer.from(`Bearer ${secret}`)
  const provided = Buffer.from(authorization)
  return expected.length === provided.length && timingSafeEqual(expected, provided)
}

export function createContactRetryHandler(dependencies: RetryDependencies = {
  getRecord: getAirtableEnquiry,
  notify: sendBrevoNotification,
  updateNotification: updateAirtableNotification,
}) {
  return async function POST(request: Request): Promise<Response> {
    const secret = process.env.CONTACT_RETRY_SECRET
    if (!secret || secret.length < retrySecretMinimumLength) {
      return Response.json({ message: "Manual notification retries are not configured." }, { status: 503 })
    }

    if (!isAuthorized(request, secret)) {
      return Response.json({ message: "Unauthorized." }, { status: 401 })
    }

    const parsedBody = await readJsonRequest(request, 1024)
    if (!parsedBody.success) return parsedBody.response
    const recordId = parsedBody.value && typeof parsedBody.value === "object" && !Array.isArray(parsedBody.value)
      ? (parsedBody.value as Record<string, unknown>).recordId
      : undefined

    if (typeof recordId !== "string" || !/^rec[A-Za-z0-9]{10,40}$/.test(recordId)) {
      return Response.json({ message: "A valid Airtable record ID is required." }, { status: 400 })
    }

    let record
    try {
      record = await dependencies.getRecord(recordId)
    } catch {
      console.error("[contact-retry] Airtable record lookup failed")
      return Response.json({ message: "The enquiry could not be loaded." }, { status: 502 })
    }

    if (record.fields["Email Status"] !== "Failed") {
      return Response.json(
        { message: "Only enquiries with a failed email notification can be retried." },
        { status: 409 },
      )
    }

    const validation = validateContactSubmission({
      name: record.fields["Full Name"],
      email: record.fields.Email,
      company: record.fields.Company,
      inquiry: record.fields["Inquiry Type"],
      message: record.fields.Message,
      consent: record.fields.Consent,
    })
    if (!validation.success || !record.createdTime) {
      return Response.json({ message: "The enquiry record is incomplete and cannot be retried." }, { status: 422 })
    }

    try {
      await dependencies.updateNotification(record.id, "Pending")
    } catch {
      console.error("[contact-retry] Airtable retry status update failed")
      return Response.json({ message: "The retry could not be started." }, { status: 502 })
    }

    let delivery: Awaited<ReturnType<typeof sendBrevoNotification>>
    try {
      delivery = await dependencies.notify(validation.data, record.createdTime, record.id)
    } catch {
      delivery = { status: "Failed" }
      console.error("[contact-retry] Brevo notification could not be sent")
    }

    if (delivery.status === "Sent" || delivery.status === "Failed") {
      try {
        const messageId = delivery.status === "Sent" ? delivery.messageId : undefined
        await dependencies.updateNotification(record.id, delivery.status, messageId)
      } catch {
        console.error("[contact-retry] Airtable notification result update failed")
      }
    }

    return Response.json({ success: true, notificationStatus: delivery.status.toLowerCase() })
  }
}
