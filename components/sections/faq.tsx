import { ChevronDown } from "lucide-react"

const questions = [
  ["What is Browntrail?", "Browntrail is a travel technology concept focused on helping people make clearer decisions about experiences, where to stay, hotel fit, and price."],
  ["What can I use Browntrail for?", "The product direction brings together interest-based experiences, neighbourhood suggestions, hotel preferences, and a clearer view of rates, offers, taxes, and fees."],
  ["Are recommendations, prices, or bookings live?", "No. The examples on this website are illustrative, not live recommendations, pricing, availability, or bookings. Multi-city planning is part of the product direction."],
  ["How does Browntrail support travel professionals?", "The proposed agent workflow includes client preferences, agency DMC and net rates, markups, day-by-day proposals, change requests, and agent review."],
  ["How can a business explore working with Browntrail?", "We welcome inquiries from travel agencies, booking platforms, inventory and activity providers, DMCs, and tourism organizations. A conversation does not imply a partnership or integration."],
]

export function Faq() {
  return (
    <section className="faq section-pad" id="faq" data-reveal>
      <div className="faq-intro"><div className="section-kicker"><span>GOOD QUESTIONS</span></div><h2>A little more<br/>clarity<span className="yellow-period">.</span></h2></div>
      <div className="faq-list">{questions.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<ChevronDown aria-hidden="true"/></summary><p>{answer}</p></details>)}</div>
    </section>
  )
}
