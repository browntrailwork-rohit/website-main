import { ArrowRight, Compass, MapPin, Sparkles } from "lucide-react"
import { photo } from "./photo"

export function Showcase() {
  return (
    <section className="showcase section-pad" id="showcase" data-reveal>
      <div className="showcase-copy">
        <div className="section-kicker"><span>A MORE CONSIDERED VIEW</span><span className="kicker-line" /></div>
        <h2 id="showcase-title">The details,<br />in their place<span className="yellow-period">.</span></h2>
        <p>Experiences, places to stay, and the details around them — brought together with your way of travelling in mind.</p>
        <a className="text-link" href="#how-it-works">How the journey takes shape <ArrowRight aria-hidden="true" /></a>
      </div>
      <div className="product-stage" aria-labelledby="product-preview-title">
        <img src={photo("photo-1530789253388-582c481c54b0")} alt="A traveller watching hot-air balloons lift over the Cappadocia valley" loading="lazy" />
        <div className="product-stage-shade" />
        <span className="product-stage-label">A CONCEPTUAL PREVIEW</span>
        <div className="product-preview">
          <div className="preview-top"><span><Compass aria-hidden="true" /> BROWNTRAIL NOTES</span><Sparkles aria-hidden="true" /></div>
          <span className="preview-destination">TURKEY <i /> FIVE NIGHTS</span>
          <h3 id="product-preview-title">Somewhere wonderful.</h3>
          <p>A few ideas for a slower valley escape.</p>
          <div className="preview-divider" />
          <div className="preview-item"><span>01</span><div><small>EXPERIENCE</small><strong>A morning above the valley</strong></div><ArrowRight aria-hidden="true" /></div>
          <div className="preview-item"><span>02</span><div><small>NEIGHBOURHOOD</small><strong>Close to local life</strong></div><MapPin aria-hidden="true" /></div>
          <div className="preview-item"><span>03</span><div><small>STAY</small><strong>A place to unwind</strong></div><ArrowRight aria-hidden="true" /></div>
        </div>
        <p className="product-disclaimer">Illustrative product concept. Not a live planning or booking experience.</p>
      </div>
    </section>
  )
}
