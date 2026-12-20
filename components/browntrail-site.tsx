"use client"

import { useEffect, useState, type FormEvent } from "react"
import { About } from "./sections/about"
import { Agents } from "./sections/agents"
import { Closing } from "./sections/closing"
import { Contact } from "./sections/contact"
import { Decisions } from "./sections/decisions"
import { Faq } from "./sections/faq"
import { Footer } from "./sections/footer"
import { Home } from "./sections/home"
import { Journey } from "./sections/journey"
import { Partners } from "./sections/partners"
import { Showcase } from "./sections/showcase"
import { SiteNav } from "./sections/site-nav"
import { Travellers } from "./sections/travellers"
import type { ContactFieldErrors } from "@/lib/contact-validation"

export function BrowntrailSite() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [inquiry, setInquiry] = useState("General inquiry")
  const [formMessage, setFormMessage] = useState("")
  const [formStatus, setFormStatus] = useState<"success" | "error" | "">("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({})
  const [navScrolled, setNavScrolled] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const updateNav = () => {
      setNavScrolled(window.scrollY > 60)
      if (!prefersReducedMotion) {
        document.documentElement.style.setProperty("--hero-parallax", `${Math.min(window.scrollY * 0.12, 70)}px`)
      }
    }
    updateNav()
    window.addEventListener("scroll", updateNav, { passive: true })
    document.documentElement.classList.add("motion-ready")

    const sections = document.querySelectorAll<HTMLElement>("main section[id], main header[id]")
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.2, 0.5] })
    sections.forEach((section) => observer.observe(section))
    const revealObserver = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible")
          currentObserver.unobserve(entry.target)
        }
      })
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 })
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((section) => revealObserver.observe(section))
    return () => {
      window.removeEventListener("scroll", updateNav)
      observer.disconnect()
      revealObserver.disconnect()
      document.documentElement.classList.remove("motion-ready")
    }
  }, [])

  const chooseInquiry = (value: string) => {
    setInquiry(value)
    setMenuOpen(false)
  }

  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    const form = event.currentTarget
    const data = new FormData(form)
    setIsSubmitting(true)
    setFormMessage("")
    setFormStatus("")
    setFieldErrors({})

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          inquiry: data.get("inquiry"),
          message: data.get("message"),
          consent: data.get("consent") === "on",
          website: data.get("website"),
        }),
      })
      const result = await response.json().catch(() => ({})) as {
        message?: string
        fieldErrors?: ContactFieldErrors
      }

      if (!response.ok) {
        if (result.fieldErrors) setFieldErrors(result.fieldErrors)
        setFormMessage(result.message || "We couldn’t send your message. Please try again.")
        setFormStatus("error")
        return
      }

      form.reset()
      setInquiry("General inquiry")
      setFormMessage("Thank you for reaching out. Our team will get back to you shortly.")
      setFormStatus("success")
    } catch {
      setFormMessage("We couldn’t send your message. Please check your connection and try again.")
      setFormStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const clearContactFieldError = (field: keyof ContactFieldErrors) => {
    setFieldErrors((current) => {
      if (!(field in current)) return current
      const next = { ...current }
      delete next[field]
      return next
    })
    if (formStatus) {
      setFormMessage("")
      setFormStatus("")
    }
  }

  const setContactFieldError = (field: keyof ContactFieldErrors, message: string) => {
    setFieldErrors((current) => ({ ...current, [field]: message }))
    setFormMessage("Please review the highlighted fields.")
    setFormStatus("error")
  }

  return (
    <main className="site-shell">
      <SiteNav
        menuOpen={menuOpen}
        activeSection={activeSection}
        scrolled={navScrolled}
        onToggleMenu={() => setMenuOpen(!menuOpen)}
        onCloseMenu={() => setMenuOpen(false)}
      />
      <Home />
      <About />
      <Decisions />
      <Showcase />
     
      <Journey />
      <Travellers onChooseInquiry={chooseInquiry} />
      <Agents onChooseInquiry={chooseInquiry} />
      <Partners onChooseInquiry={chooseInquiry} />
      <Faq />
      <Closing />
      <Contact
        inquiry={inquiry}
        formMessage={formMessage}
        formStatus={formStatus}
        isSubmitting={isSubmitting}
        fieldErrors={fieldErrors}
        onInquiryChange={setInquiry}
        onFieldChange={clearContactFieldError}
        onFieldError={setContactFieldError}
        onSubmit={submitContact}
      />
      <Footer />
    </main>
  )
}
