import { ArrowDown, ArrowDownRight, ArrowRight, Sparkles } from "lucide-react"

export function Home() {
  return (
    <header className="hero" id="home">
      <img className="hero-image" src="/browntrail-hero.png" alt="Longtail boats drift across turquoise water beneath Thailand's limestone cliffs" fetchPriority="high" />
      <div className="hero-wash" />
      <div className="hero-content">
        <p className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> A smarter way to travel</p>
        <h1 className="font-serif">See the best.<br />Stay in the right place.<br /><span>Pay the right price.</span></h1>
        <p className="hero-copy">Discover what&apos;s worth seeing, find the right place to stay, and choose hotels that match your preferences and budget.</p>
        <div className="hero-actions"><a className="button button-yellow" href="#about">Discover Browntrail <ArrowRight aria-hidden="true" /></a><a className="button button-glass" href="#how-it-works">How it works <ArrowDownRight aria-hidden="true" /></a></div>
      </div>
      <div className="hero-note"><span className="hero-note-icon"><Sparkles aria-hidden="true" /></span><span><strong>Better decisions.</strong><br />Better journeys.</span></div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to learn about Browntrail"><span>Scroll to explore</span><ArrowDown aria-hidden="true" /></a>
      <div className="hero-index font-mono">01 <span /> INDIA · EVERYWHERE</div>
    </header>
  )
}
