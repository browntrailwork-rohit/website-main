import { Sparkles } from "lucide-react"

const steps = [
  ["Choose your destination", "Start with the place you want to discover."],
  ["Tell us how you travel", "Share your interests, dates, group, and budget."],
  ["Find your experiences", "Explore recommendations shaped around your time."],
  ["Choose where to stay", "See neighbourhoods close to what matters to you."],
  ["Match with a hotel", "Compare stays that fit your preferences."],
  ["Review your journey", "Bring the pieces together into a considered plan."],
]

export function Journey() {
  return (
    <section className="journey section-pad" id="how-it-works" data-reveal>
      <div className="section-kicker"><span>THE JOURNEY, MADE CLEAR</span><span className="kicker-line" /></div>
      <div className="section-heading-row"><h2>From inspiration<br />to itinerary<span className="yellow-period">.</span></h2><p>A considered path from the place you dream about to a trip that feels like you.</p></div>
      <div className="journey-track"><div className="journey-route" aria-hidden="true"/><div className="journey-steps">{steps.map(([title, copy], index) => <article className="journey-step" key={title}><span className="step-marker">{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div>
      <p className="journey-note"><Sparkles aria-hidden="true"/> The experience described here is a product concept, not a live booking workflow.</p>
    </section>
  )
}
