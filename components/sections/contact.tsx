import type { FormEvent } from "react"
import { ArrowRight, LoaderCircle } from "lucide-react"
import { photo } from "./photo"
import { inquiryOptions, type ContactFieldErrors } from "@/lib/contact-validation"

type ContactProps = {
  inquiry: string
  formMessage: string
  formStatus: "success" | "error" | ""
  isSubmitting: boolean
  fieldErrors: ContactFieldErrors
  onInquiryChange: (value: string) => void
  onFieldChange: (field: keyof ContactFieldErrors) => void
  onFieldError: (field: keyof ContactFieldErrors, message: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function Contact({
  inquiry,
  formMessage,
  formStatus,
  isSubmitting,
  fieldErrors,
  onInquiryChange,
  onFieldChange,
  onFieldError,
  onSubmit,
}: ContactProps) {
  return (
    <section className="contact section-pad" id="contact" data-reveal>
      <div className="contact-intro"><div className="section-kicker"><span>LET&apos;S TALK</span></div><h2>Let&apos;s start<br/>a conversation<span className="yellow-period">.</span></h2><p>Whether you&apos;re a traveller, travel professional, potential partner, or investor, we&apos;d love to hear from you.</p><div className="contact-photo"><img src={photo("photo-1464822759023-fed622ff2c3b")} alt="A mountain range rising above a winding alpine path" loading="lazy"/><span>Every great journey starts somewhere.</span></div></div>
      <form className="contact-form" onSubmit={onSubmit}>
        <label className="contact-honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label>
        <div className="form-pair">
          <label htmlFor="contact-name">Full name<input id="contact-name" name="name" autoComplete="name" required maxLength={120} placeholder="Your name" aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? "contact-name-error" : undefined} onInvalid={() => onFieldError("name", "Please enter your name.")} onChange={() => onFieldChange("name")}/>{fieldErrors.name && <span className="field-error" id="contact-name-error">{fieldErrors.name}</span>}</label>
          <label htmlFor="contact-email">Email address<input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? "contact-email-error" : undefined} onInvalid={(event) => onFieldError("email", event.currentTarget.validity.valueMissing ? "Please enter your email address." : "Please enter a valid email address.")} onChange={() => onFieldChange("email")}/>{fieldErrors.email && <span className="field-error" id="contact-email-error">{fieldErrors.email}</span>}</label>
        </div>
        <label htmlFor="contact-company">Company <input id="contact-company" name="company" autoComplete="organization" maxLength={160} placeholder="Your company" aria-invalid={Boolean(fieldErrors.company)} aria-describedby={fieldErrors.company ? "contact-company-error" : undefined} onChange={() => onFieldChange("company")}/>{fieldErrors.company && <span className="field-error" id="contact-company-error">{fieldErrors.company}</span>}</label>
        <label htmlFor="contact-inquiry">What would you like to talk about?<select id="contact-inquiry" name="inquiry" required value={inquiry} aria-invalid={Boolean(fieldErrors.inquiry)} aria-describedby={fieldErrors.inquiry ? "contact-inquiry-error" : undefined} onInvalid={() => onFieldError("inquiry", "Please select an inquiry type.")} onChange={(event) => { onInquiryChange(event.target.value); onFieldChange("inquiry") }}>{inquiryOptions.map((option) => <option key={option}>{option}</option>)}</select>{fieldErrors.inquiry && <span className="field-error" id="contact-inquiry-error">{fieldErrors.inquiry}</span>}</label>
        <label htmlFor="contact-message">Your message<textarea id="contact-message" name="message" required minLength={10} maxLength={5000} rows={4} placeholder="Tell us a little about it…" aria-invalid={Boolean(fieldErrors.message)} aria-describedby={fieldErrors.message ? "contact-message-error" : undefined} onInvalid={(event) => onFieldError("message", event.currentTarget.validity.valueMissing ? "Please enter your message." : "Please add a little more detail (at least 10 characters).")} onChange={() => onFieldChange("message")}/>{fieldErrors.message && <span className="field-error" id="contact-message-error">{fieldErrors.message}</span>}</label>
        <label className="consent"><input type="checkbox" name="consent" required aria-invalid={Boolean(fieldErrors.consent)} aria-describedby={fieldErrors.consent ? "contact-consent-error" : undefined} onInvalid={() => onFieldError("consent", "Please agree to be contacted about your inquiry.")} onChange={() => onFieldChange("consent")}/><span>I agree to be contacted about this inquiry.</span>{fieldErrors.consent && <span className="field-error" id="contact-consent-error">{fieldErrors.consent}</span>}</label>
        <button className="button button-dark submit-button" type="submit" disabled={isSubmitting}>{isSubmitting ? <><LoaderCircle className="submit-spinner" aria-hidden="true"/> Sending...</> : <>Send message <ArrowRight aria-hidden="true"/></>}</button>
        <p className="form-note" data-status={formStatus} role="status" aria-live="polite">{formMessage}</p>
      </form>
    </section>
  )
}
