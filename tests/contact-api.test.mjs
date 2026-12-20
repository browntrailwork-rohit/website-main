import assert from "node:assert/strict"
import test from "node:test"
import { createContactPostHandler } from "../lib/contact-submission.ts"
import { createContactRetryHandler } from "../lib/contact-retry.ts"
import { createContactEmail } from "../lib/contact-email.ts"
import { createAirtableEnquiry } from "../lib/contact-airtable.ts"
import { sendBrevoNotification } from "../lib/contact-brevo.ts"

const validSubmission = {
  name: "Example Traveller",
  email: "traveller@example.com",
  company: "",
  inquiry: "General inquiry",
  message: "I would like to learn more about Browntrail.",
  consent: true,
}

function request(body, headers = {}) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
  })
}

test("saves an enquiry before sending and records the accepted Brevo message", async () => {
  const calls = []
  const post = createContactPostHandler({
    createRecord: async (submission) => {
      calls.push(["airtable", submission])
      return { id: "rec12345678901234", createdTime: "2026-12-20T05:30:00.000Z", fields: {} }
    },
    notify: async (submission, createdTime, recordId) => {
      calls.push(["brevo", submission, createdTime, recordId])
      return { status: "Sent", messageId: "<brevo-message>" }
    },
    updateNotification: async (...args) => calls.push(["update", ...args]),
  })

  const response = await post(request(validSubmission))
  assert.equal(response.status, 200)
  assert.equal((await response.json()).success, true)
  assert.deepEqual(calls.map(([name]) => name), ["airtable", "brevo", "update"])
  assert.deepEqual(calls[2], ["update", "rec12345678901234", "Sent", "<brevo-message>"])
})

test("rejects an invalid email before contacting providers", async () => {
  let created = false
  const post = createContactPostHandler({
    createRecord: async () => { created = true; throw new Error("should not run") },
    notify: async () => ({ status: "Sent" }),
    updateNotification: async () => {},
  })

  const response = await post(request({ ...validSubmission, email: "not-an-email" }))
  assert.equal(response.status, 400)
  assert.ok((await response.json()).fieldErrors.email)
  assert.equal(created, false)
})

test("rejects missing consent before contacting providers", async () => {
  let created = false
  const post = createContactPostHandler({
    createRecord: async () => { created = true; throw new Error("should not run") },
    notify: async () => ({ status: "Sent" }),
    updateNotification: async () => {},
  })

  const response = await post(request({ ...validSubmission, consent: false }))
  assert.equal(response.status, 400)
  assert.ok((await response.json()).fieldErrors.consent)
  assert.equal(created, false)
})

test("does not send email when Airtable cannot save the enquiry", async () => {
  let notified = false
  const post = createContactPostHandler({
    createRecord: async () => { throw new Error("Airtable unavailable") },
    notify: async () => { notified = true; return { status: "Sent" } },
    updateNotification: async () => {},
  })

  const response = await post(request(validSubmission))
  assert.equal(response.status, 502)
  assert.equal(notified, false)
})

test("retains the successful enquiry when Brevo definitively rejects email", async () => {
  const updates = []
  const post = createContactPostHandler({
    createRecord: async () => ({ id: "rec12345678901234", createdTime: "2026-12-20T05:30:00.000Z", fields: {} }),
    notify: async () => ({ status: "Failed" }),
    updateNotification: async (...args) => updates.push(args),
  })

  const response = await post(request(validSubmission))
  assert.equal(response.status, 200)
  assert.equal((await response.json()).notificationStatus, "failed")
  assert.deepEqual(updates, [["rec12345678901234", "Failed", undefined]])
})

test("honeypot submissions do not reach Airtable", async () => {
  let created = false
  const post = createContactPostHandler({
    createRecord: async () => { created = true; throw new Error("should not run") },
    notify: async () => ({ status: "Sent" }),
    updateNotification: async () => {},
  })

  const response = await post(request({ website: "spam" }))
  assert.equal(response.status, 200)
  assert.equal(created, false)
})

test("manual retry only sends records marked failed and persists the new result", async (t) => {
  const originalSecret = process.env.CONTACT_RETRY_SECRET
  process.env.CONTACT_RETRY_SECRET = "test-secret-with-more-than-thirty-two-characters"
  t.after(() => {
    if (originalSecret === undefined) delete process.env.CONTACT_RETRY_SECRET
    else process.env.CONTACT_RETRY_SECRET = originalSecret
  })

  const updates = []
  const retry = createContactRetryHandler({
    getRecord: async () => ({
      id: "rec12345678901234",
      createdTime: "2026-12-20T05:30:00.000Z",
      fields: {
        "Email Status": "Failed",
        "Full Name": validSubmission.name,
        Email: validSubmission.email,
        Company: "",
        "Inquiry Type": validSubmission.inquiry,
        Message: validSubmission.message,
        Consent: true,
      },
    }),
    notify: async () => ({ status: "Sent", messageId: "<retried-message>" }),
    updateNotification: async (...args) => updates.push(args),
  })

  const response = await retry(request({ recordId: "rec12345678901234" }, {
    authorization: `Bearer ${process.env.CONTACT_RETRY_SECRET}`,
  }))
  assert.equal(response.status, 200)
  assert.equal((await response.json()).notificationStatus, "sent")
  assert.deepEqual(updates, [
    ["rec12345678901234", "Pending"],
    ["rec12345678901234", "Sent", "<retried-message>"],
  ])
})

for (const status of ["Pending", "Sent"]) {
  test(`manual retry refuses ${status.toLowerCase()} notifications`, async (t) => {
    const originalSecret = process.env.CONTACT_RETRY_SECRET
    process.env.CONTACT_RETRY_SECRET = "test-secret-with-more-than-thirty-two-characters"
    t.after(() => {
      if (originalSecret === undefined) delete process.env.CONTACT_RETRY_SECRET
      else process.env.CONTACT_RETRY_SECRET = originalSecret
    })

    let notified = false
    const retry = createContactRetryHandler({
      getRecord: async () => ({
        id: "rec12345678901234",
        createdTime: "2026-12-20T05:30:00.000Z",
        fields: { "Email Status": status },
      }),
      notify: async () => { notified = true; return { status: "Sent" } },
      updateNotification: async () => {},
    })

    const response = await retry(request({ recordId: "rec12345678901234" }, {
      authorization: `Bearer ${process.env.CONTACT_RETRY_SECRET}`,
    }))
    assert.equal(response.status, 409)
    assert.equal(notified, false)
  })
}

test("escapes user-provided content in the transactional email", () => {
  const email = createContactEmail(
    { ...validSubmission, name: `<img src=x onerror="alert(1)">`, message: "Message <script>alert(1)</script>" },
    "2026-12-20T05:30:00.000Z",
    "rec12345678901234",
  )
  assert.ok(email.html.includes("&lt;img src=x onerror=&quot;alert(1)&quot;&gt;"))
  assert.ok(email.html.includes("&lt;script&gt;alert(1)&lt;/script&gt;"))
  assert.ok(!email.html.includes("<script>alert"))
})

test("maps form fields to Airtable and leaves the Created Time field automatic", async (t) => {
  const env = {
    AIRTABLE_API_TOKEN: process.env.AIRTABLE_API_TOKEN,
    AIRTABLE_BASE_ID: process.env.AIRTABLE_BASE_ID,
    AIRTABLE_TABLE_ID: process.env.AIRTABLE_TABLE_ID,
  }
  const originalFetch = globalThis.fetch
  let payload
  process.env.AIRTABLE_API_TOKEN = "test-token"
  process.env.AIRTABLE_BASE_ID = "app-test"
  process.env.AIRTABLE_TABLE_ID = "tbl-test"
  globalThis.fetch = async (_url, init) => {
    payload = JSON.parse(init.body)
    return Response.json({ id: "rec12345678901234", createdTime: "2026-12-20T05:30:00.000Z", fields: {} })
  }
  t.after(() => {
    globalThis.fetch = originalFetch
    for (const [key, value] of Object.entries(env)) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
  })

  const record = await createAirtableEnquiry(validSubmission)
  assert.equal(record.id, "rec12345678901234")
  assert.deepEqual(payload.fields, {
    "Full Name": validSubmission.name,
    Email: validSubmission.email,
    "Inquiry Type": validSubmission.inquiry,
    Message: validSubmission.message,
    Consent: true,
    Status: "New",
    "Email Status": "Pending",
    Source: "Browntrail Website",
  })
  assert.equal("Submitted At" in payload.fields, false)
})

test("Brevo receives both recipients, visitor reply-to, and the Browntrail template", async (t) => {
  const names = ["BREVO_API_KEY", "BREVO_SENDER_EMAIL", "BREVO_SENDER_NAME", "CEO_EMAIL", "CTO_EMAIL"]
  const env = Object.fromEntries(names.map((name) => [name, process.env[name]]))
  const originalFetch = globalThis.fetch
  let url
  let options
  Object.assign(process.env, {
    BREVO_API_KEY: "test-key",
    BREVO_SENDER_EMAIL: "hello@browntrail.example",
    BREVO_SENDER_NAME: "Browntrail",
    CEO_EMAIL: "ceo@browntrail.example",
    CTO_EMAIL: "cto@browntrail.example",
  })
  globalThis.fetch = async (target, init) => {
    url = target
    options = init
    return Response.json({ messageId: "<brevo-message>" }, { status: 201 })
  }
  t.after(() => {
    globalThis.fetch = originalFetch
    for (const [key, value] of Object.entries(env)) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
  })

  const result = await sendBrevoNotification(validSubmission, "2026-12-20T05:30:00.000Z", "rec12345678901234")
  const payload = JSON.parse(options.body)
  assert.equal(url, "https://api.brevo.com/v3/smtp/email")
  assert.equal(options.headers["api-key"], "test-key")
  assert.deepEqual(payload.to, [{ email: "ceo@browntrail.example" }, { email: "cto@browntrail.example" }])
  assert.deepEqual(payload.replyTo, { email: validSubmission.email, name: validSubmission.name })
  assert.equal(payload.subject, "New Website Enquiry | Browntrail")
  assert.equal(result.status, "Sent")
  assert.equal(result.messageId, "<brevo-message>")
})
