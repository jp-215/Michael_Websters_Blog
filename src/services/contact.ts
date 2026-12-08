// Contact form delivery via EmailJS. Keys live in .env.local; the message is
// sent from the page, so the visitor never leaves the site for an email app.

import emailjs from "emailjs-com"

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

export type ContactMessage = {
  firstName: string
  lastName: string
  email: string
  phone: string
  service: string
  message: string
}

export function isContactConfigured() {
  return Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)
}

/** Send a contact-form message. Throws when EmailJS is unreachable. */
export async function sendContactMessage(payload: ContactMessage) {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    throw new Error("EmailJS is not configured")
  }

  await emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      from_name: `${payload.firstName} ${payload.lastName}`.trim(),
      reply_to: payload.email,
      phone: payload.phone || "Not provided",
      service: payload.service,
      message: payload.message,
    },
    PUBLIC_KEY,
  )
}
