import { ChevronDown } from "lucide-react"

const questions = [
  ["What is Browntrail?", "Browntrail is a decision-first travel planning platform designed to help travellers discover what to see, choose where to stay, compare hotel options, and understand the price they may pay."],
  ["How is Browntrail different from booking websites?", "Rather than starting with a list of rooms, Browntrail is designed to help you make the decisions around your trip first — from experiences and neighbourhoods to hotel fit and price clarity."],
  ["How does Browntrail recommend attractions?", "Recommendations are intended to reflect your interests, travel dates, group type, and the time you have available."],
  ["How does hotel matching work?", "Hotel suggestions are designed around your preferences, including location, amenities, comfort, food preferences, and budget. Availability depends on future integrations."],
  ["How are effective hotel prices compared?", "The concept considers the listed rate alongside eligible offers, memberships, taxes, and fees. Actual prices and offer eligibility must be confirmed with the booking provider."],
  ["Does Browntrail support multi-city travel?", "Multi-city planning is part of the product direction. Availability and functionality will be confirmed when the platform launches."],
  ["How does Browntrail help travel agents?", "Browntrail is designed to help travel professionals turn client requirements into personalized itineraries, with agency-owned DMC rates, markups, and client approval workflows."],
  ["How can businesses partner with Browntrail?", "We welcome conversations with booking platforms, inventory and activity providers, DMCs, travel agencies, and tourism organizations. Use the partnership inquiry form below to get in touch."],
]

export function Faq() {
  return (
    <section className="faq section-pad" id="faq" data-reveal>
      <div className="faq-intro"><div className="section-kicker"><span>GOOD QUESTIONS</span></div><h2>A little more<br/>clarity<span className="yellow-period">.</span></h2><p>The details matter. Here are a few things worth knowing.</p></div>
      <div className="faq-list">{questions.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<ChevronDown aria-hidden="true"/></summary><p>{answer}</p></details>)}</div>
    </section>
  )
}
