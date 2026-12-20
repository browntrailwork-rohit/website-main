import type { ContactSubmission } from "./contact-validation.ts"

const airtableTimeoutMs = 10_000

type AirtableRecord = {
  id: string
  createdTime: string
  fields: Record<string, unknown>
}

export class AirtableError extends Error {
  readonly status?: number

  constructor(status?: number) {
    super("Airtable request failed")
    this.name = "AirtableError"
    this.status = status
  }
}

function airtableConfig() {
  const token = process.env.AIRTABLE_API_TOKEN?.trim()
  const baseId = process.env.AIRTABLE_BASE_ID?.trim()
  const tableId = process.env.AIRTABLE_TABLE_ID?.trim()

  if (!token || !baseId || !tableId) throw new AirtableError()

  return {
    token,
    url: `https://api.airtable.com/v0/${encodeURIComponent(baseId)}/${encodeURIComponent(tableId)}`,
  }
}

async function airtableRequest<T>(url: string, init: RequestInit): Promise<T> {
  const { token } = airtableConfig()
  let response: Response

  try {
    response = await fetch(url, {
      ...init,
      signal: AbortSignal.timeout(airtableTimeoutMs),
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        "Content-Type": "application/json",
        ...init.headers,
      },
    })
  } catch {
    throw new AirtableError()
  }

  if (!response.ok) throw new AirtableError(response.status)

  try {
    return await response.json() as T
  } catch {
    throw new AirtableError(response.status)
  }
}

export async function createAirtableEnquiry(submission: ContactSubmission): Promise<AirtableRecord> {
  const { url } = airtableConfig()
  const record = await airtableRequest<AirtableRecord>(url, {
    method: "POST",
    body: JSON.stringify({
      fields: {
        "Full Name": submission.name,
        Email: submission.email,
        ...(submission.company ? { Company: submission.company } : {}),
        "Inquiry Type": submission.inquiry,
        Message: submission.message,
        Consent: submission.consent,
        Status: "New",
        "Email Status": "Pending",
        Source: "Browntrail Website",
      },
    }),
  })

  if (!record.id || !record.createdTime) throw new AirtableError()
  return record
}

export async function updateAirtableNotification(
  recordId: string,
  status: "Pending" | "Sent" | "Failed",
  messageId?: string,
): Promise<void> {
  const { url } = airtableConfig()
  await airtableRequest(`${url}/${encodeURIComponent(recordId)}`, {
    method: "PATCH",
    body: JSON.stringify({
      fields: {
        "Email Status": status,
        ...(messageId ? { "Brevo Message ID": messageId } : {}),
      },
    }),
  })
}

export async function getAirtableEnquiry(recordId: string): Promise<AirtableRecord> {
  const { url } = airtableConfig()
  return airtableRequest<AirtableRecord>(`${url}/${encodeURIComponent(recordId)}`, { method: "GET" })
}
