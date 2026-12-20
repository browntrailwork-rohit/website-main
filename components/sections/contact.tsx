import type { FormEvent } from "react"
import { ArrowRight } from "lucide-react"
import { photo } from "./photo"

const inquiryOptions = ["General inquiry", "Traveller inquiry", "Travel agent demo", "Business partnership", "Investor inquiry"]

type ContactProps = {
  inquiry: string
  formMessage: string
  onInquiryChange: (value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function Contact({ inquiry, formMessage, onInquiryChange, onSubmit }: ContactProps) {
  return (
    <section className="contact section-pad" id="contact" data-reveal>
      <div className="contact-intro"><div className="section-kicker"><span>LET&apos;S TALK</span></div><h2>Let&apos;s start<br/>a conversation<span className="yellow-period">.</span></h2><p>Whether you&apos;re a traveller, travel professional, potential partner, or investor, we&apos;d love to hear from you.</p><div className="contact-photo"><img src={photo("photo-1464822759023-fed622ff2c3b")} alt="A mountain range rising above a winding alpine path" loading="lazy"/><span>Every great journey starts somewhere.</span></div></div>
      <form className="contact-form" onSubmit={onSubmit}>
        <div className="form-pair"><label>Full name<input name="name" autoComplete="name" required placeholder="Your name"/></label><label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label></div>
        <label>Company <span className="optional">OPTIONAL</span><input name="company" autoComplete="organization" placeholder="Your company"/></label>
        <label>What would you like to talk about?<select name="inquiry" value={inquiry} onChange={(event) => onInquiryChange(event.target.value)}>{inquiryOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
        <label>Your message<textarea name="message" required minLength={10} rows={4} placeholder="Tell us a little about it…"/></label>
        <label className="consent"><input type="checkbox" name="consent" required/><span>I agree to be contacted about this inquiry.</span></label>
        <button className="button button-dark submit-button" type="submit">Send message <ArrowRight aria-hidden="true"/></button>
        <p className="form-note" role="status" aria-live="polite">{formMessage || "The contact form is not connected to a submission service yet."}</p>
      </form>
    </section>
  )
}
