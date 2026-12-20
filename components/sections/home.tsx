import { ArrowDown, ArrowDownRight, ArrowRight } from "lucide-react"

export function Home() {
  return (
    <header className="hero" id="home">
      <img className="hero-image" src="/images/hero-bay.webp" alt="Longtail boats drift across turquoise water beneath Thailand's limestone cliffs" fetchPriority="high" />
      <div className="hero-wash" />
      <div className="hero-content">
        <p className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> A smarter way to travel</p>
        <h1>See the best.<br />Stay in the right place.<br /><span>Pay the right price.</span></h1>
        <p className="hero-copy">Discover what matters, find the right stay, and see the price with more clarity.</p>
        <div className="hero-actions"><a className="button button-yellow" href="#about">Discover Browntrail <ArrowRight aria-hidden="true" /></a><a className="button button-glass" href="#how-it-works">How it works <ArrowDownRight aria-hidden="true" /></a></div>
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to learn about Browntrail"><span>Scroll to explore</span><ArrowDown aria-hidden="true" /></a>
    </header>
  )
}
