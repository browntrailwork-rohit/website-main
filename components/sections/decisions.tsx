import { Check, MapPin, Sparkles } from "lucide-react"
import { photo } from "./photo"

export function Decisions() {
  return (
    <section className="decisions section-pad" id="features" data-reveal>
      <div className="section-kicker"><span>FROM FIRST IDEA TO FINAL DETAIL</span><span className="kicker-line" /></div>
      <div className="section-heading-row"><h2>Good travel,<br />thoughtfully figured out<span className="yellow-period">.</span></h2><p>Experiences, places, stays and price — each considered in turn.</p></div>
      <div className="decision-grid">
        <article className="decision-card see-card">
          <div className="decision-copy">
            <div className="decision-text">
              <span className="decision-number">01 — DISCOVER</span>
              <h3>See what&apos;s<br />worth seeing.</h3>
              <p>Experiences shaped around your interests, your people, and the time you have.</p>
            </div>
            <div className="interest-row">
              <span className="interest-label">Your interests</span>
              <div className="interest-chips">
                <span className="interest-chip">Nature</span>
                <span className="interest-chip">Slow travel</span>
                <span className="interest-chip">Local food</span>
              </div>
            </div>
          </div>
          <div className="attraction-stack">
            <div className="attraction-photo">
              <img src={photo("photo-1518509562904-e7ef99cdcc86")} alt="A quiet tropical bay seen from above" loading="lazy" />
              <span className="photo-label">A PLACE TO PAUSE</span>
            </div>
            <div className="recommendation-float">
              <span className="float-icon"><Sparkles aria-hidden="true" /></span>
              <div><small>MADE FOR YOUR KIND OF DAY</small><strong>Island-hopping, at your pace</strong></div>
              <span className="duration">4h</span>
            </div>
          </div>
        </article>
        <article className="decision-card stay-card"><div className="decision-text"><span className="decision-number">02 — FIND YOUR PLACE</span><h3>Stay closer<br />to what matters.</h3><p>The right neighbourhood makes the whole trip feel a little more yours.</p></div><div className="stay-map" role="img" aria-label="Illustrative map showing a recommended area near points of interest"><div className="map-grid"/><div className="map-road map-road-one"/><div className="map-road map-road-two"/><div className="map-ring"/><span className="map-pin pin-one"><MapPin aria-hidden="true" /></span><span className="map-pin pin-two"><MapPin aria-hidden="true" /></span><span className="map-pin pin-three"><MapPin aria-hidden="true" /></span><span className="stay-pulse"/><div className="map-label"><small>YOUR RECOMMENDED AREA</small><strong>Old Town</strong><span>Close to what you love</span></div><span className="map-caption">Illustrative map</span></div></article>
        <article className="decision-card hotel-card"><div className="hotel-photo"><img src={photo("photo-1571896349842-33c89424de2d")} alt="A peaceful boutique resort pool framed by tropical greenery" loading="lazy" /><span className="hotel-tag">A STAY THAT FITS</span><div className="match-card"><span className="match-glyph"><Check aria-hidden="true" /></span><div><small>YOUR SHORTLIST</small><strong>Feels like your kind of stay</strong></div><span className="match-score">A good fit</span></div></div><div className="hotel-copy"><span className="decision-number">03 — FIND YOUR STAY</span><h3>Find your kind<br />of stay.</h3><p>Look beyond the stars. Find the comfort, location, and little details you care about.</p></div></article>
        <article className="decision-card price-card"><div className="decision-text"><span className="decision-number">04 — SEE THE FULL PICTURE</span><h3>Know what<br />you&apos;ll really pay.</h3><p>A clearer view of the rate, eligible offers, and the details that make a difference.</p></div><div className="price-visual"><div className="price-line"><span>Example nightly rate</span><strong>₹ 8,400</strong></div><div className="price-line price-muted"><span>Eligible offer · illustrative</span><strong>− ₹ 700</strong></div><div className="price-line price-muted"><span>Taxes &amp; fees</span><strong>+ ₹ 1,120</strong></div><div className="price-total"><span><small>ILLUSTRATIVE ONLY</small><strong>Effective total</strong></span><b>₹ 8,820</b></div><div className="price-footnote">Example only. Not live pricing or an available offer.</div></div></article>
      </div>
    </section>
  )
}
