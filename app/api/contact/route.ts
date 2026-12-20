import { createContactPostHandler } from "@/lib/contact-submission"

export const runtime = "nodejs"

export const POST = createContactPostHandler()
