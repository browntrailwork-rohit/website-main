import type { ContactSubmission } from "./contact-validation"

const brown = "#79543D"
const ivory = "#F8F6F1"

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function emailDetails(submission: ContactSubmission, createdTime: string, recordId: string) {
  const submittedAt = new Date(createdTime)
  if (Number.isNaN(submittedAt.getTime())) throw new Error("Invalid Airtable created time")

  const timestamp = `${new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(submittedAt)} UTC`

  const rows: Array<[string, string]> = [
    ["Full name", submission.name],
    ["Email", submission.email],
    ["Company", submission.company || "Not provided"],
    ["Inquiry type", submission.inquiry],
    ["Message", submission.message],
    ["Consent", "Yes — agreed to be contacted"],
    ["Submitted at", timestamp],
    ["Airtable record", recordId],
  ]

  return { timestamp, rows }
}

export function createContactEmail(
  submission: ContactSubmission,
  createdTime: string,
  recordId: string,
): { html: string; text: string } {
  const { rows } = emailDetails(submission, createdTime, recordId)
  const htmlRows = rows.map(([label, value]) => `
    <tr>
      <th align="left" valign="top" style="width:150px;padding:13px 16px;border-bottom:1px solid #eee8df;color:#756e66;font-size:13px;font-weight:500">${escapeHtml(label)}</th>
      <td valign="top" style="padding:13px 16px;border-bottom:1px solid #eee8df;color:#26211d;font-size:14px;line-height:1.65;white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(value)}</td>
    </tr>`).join("")

  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n\n")

  return {
    html: `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
  <body style="margin:0;padding:32px 12px;background:${ivory};font-family:Arial,Helvetica,sans-serif;color:#26211d">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;margin:0 auto">
      <tr><td style="padding:24px 30px;background:${brown};border-radius:20px 20px 0 0;color:#fff">
        <p style="margin:0;font-size:12px;letter-spacing:2px;text-transform:uppercase;opacity:.82">Browntrail</p>
        <h1 style="margin:13px 0 0;font-size:25px;line-height:1.25;font-weight:500">A new website enquiry</h1>
      </td></tr>
      <tr><td style="padding:20px 30px 28px;background:#fffdf9;border:1px solid #e9e3da;border-top:0;border-radius:0 0 20px 20px">
        <p style="margin:0 0 18px;color:#756e66;font-size:14px;line-height:1.6">A visitor has sent a message through the Browntrail website.</p>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse">${htmlRows}</table>
        <p style="margin:22px 0 0;color:#8a8177;font-size:11px;line-height:1.6">This is an automated notification. Reply directly to this email to respond to the visitor.</p>
      </td></tr>
    </table>
  </body>
</html>`,
    text,
  }
}
