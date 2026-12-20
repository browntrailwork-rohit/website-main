const steps = [
  ["Set the scene", "Choose a destination, dates, and who is travelling."],
  ["Make it yours", "Shape the trip around your interests and budget."],
  ["Find the right fit", "Explore experiences, neighbourhoods, and stays."],
  ["See the full picture", "Bring the choices together in a considered plan."],
]

export function Journey() {
  return (
    <section className="journey section-pad" id="how-it-works" data-reveal>
      <div className="section-kicker"><span>THE JOURNEY, MADE CLEAR</span><span className="kicker-line" /></div>
      <div className="section-heading-row"><h2>A clearer way<br />through<span className="yellow-period">.</span></h2><p>A trip takes shape one decision at a time.</p></div>
      <div className="journey-track"><div className="journey-route" aria-hidden="true"/><div className="journey-steps">{steps.map(([title, copy], index) => <article className="journey-step" key={title}><span className="step-marker">{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div>
    </section>
  )
}
