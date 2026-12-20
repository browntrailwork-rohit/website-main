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

export function BrowntrailSite() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [inquiry, setInquiry] = useState("General inquiry")
  const [formMessage, setFormMessage] = useState("")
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

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormMessage("This form is not connected to a submission service yet. Your message has not been sent.")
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
        onInquiryChange={setInquiry}
        onSubmit={submitContact}
      />
      <Footer />
    </main>
  )
}
