import { createContactRetryHandler } from "@/lib/contact-retry"

export const runtime = "nodejs"

export const POST = createContactRetryHandler()
