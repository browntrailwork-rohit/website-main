import { createAirtableEnquiry, updateAirtableNotification } from "./contact-airtable.ts"
import { sendBrevoNotification } from "./contact-brevo.ts"
import { isHoneypotFilled, validateContactSubmission } from "./contact-validation.ts"

const maximumBodyBytes = 16 * 1024
const successMessage = "Thank you for reaching out. Our team will get back to you shortly."

export async function readJsonRequest(request: Request, maximumBytes = maximumBodyBytes):
  Promise<{ success: true; value: unknown } | { success: false; response: Response }> {
  const contentLength = Number(request.headers.get("content-length"))
  if (Number.isFinite(contentLength) && contentLength > maximumBytes) {
    return { success: false, response: Response.json({ message: "Request is too large." }, { status: 413 }) }
  }

  if (!request.body) {
    return { success: false, response: Response.json({ message: "Please check your submission." }, { status: 400 }) }
  }

  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let totalBytes = 0

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      totalBytes += value.byteLength
      if (totalBytes > maximumBytes) {
        await reader.cancel()
        return { success: false, response: Response.json({ message: "Request is too large." }, { status: 413 }) }
      }
      chunks.push(value)
    }

    const body = new Uint8Array(totalBytes)
    let offset = 0
    for (const chunk of chunks) {
      body.set(chunk, offset)
      offset += chunk.byteLength
    }
    return { success: true, value: JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(body)) }
  } catch {
    return { success: false, response: Response.json({ message: "Please check your submission." }, { status: 400 }) }
  } finally {
    reader.releaseLock()
  }
}

type ContactDependencies = {
  createRecord: typeof createAirtableEnquiry
  notify: typeof sendBrevoNotification
  updateNotification: typeof updateAirtableNotification
}

export function createContactPostHandler(dependencies: ContactDependencies = {
  createRecord: createAirtableEnquiry,
  notify: sendBrevoNotification,
  updateNotification: updateAirtableNotification,
}) {
  return async function POST(request: Request): Promise<Response> {
    const parsedBody = await readJsonRequest(request)
    if (!parsedBody.success) return parsedBody.response

    const body = parsedBody.value
    if (
      body &&
      typeof body === "object" &&
      !Array.isArray(body) &&
      isHoneypotFilled((body as Record<string, unknown>).website)
    ) {
      return Response.json({ success: true, message: successMessage })
    }

    const validation = validateContactSubmission(body)
    if (!validation.success) {
      return Response.json(
        { message: "Please review the highlighted fields.", fieldErrors: validation.errors },
        { status: 400 },
      )
    }

    let record
    try {
      record = await dependencies.createRecord(validation.data)
    } catch {
      console.error("[contact] Airtable record creation failed")
      return Response.json(
        { message: "We couldn’t save your message. Please try again in a moment." },
        { status: 502 },
      )
    }

    let delivery: Awaited<ReturnType<typeof sendBrevoNotification>> = { status: "Pending" }
    try {
      delivery = await dependencies.notify(validation.data, record.createdTime, record.id)
    } catch {
      delivery = { status: "Failed" }
      console.error("[contact] Brevo notification could not be sent")
    }

    if (delivery.status === "Sent" || delivery.status === "Failed") {
      try {
        const messageId = delivery.status === "Sent" ? delivery.messageId : undefined
        await dependencies.updateNotification(record.id, delivery.status, messageId)
      } catch {
        console.error("[contact] Airtable notification status update failed")
      }
    }

    return Response.json({
      success: true,
      message: successMessage,
      notificationStatus: delivery.status.toLowerCase(),
    })
  }
}
